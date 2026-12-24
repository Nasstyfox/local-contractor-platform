-- Additive WorkNass request workflow.

CREATE TABLE public.worknass_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  category_id uuid NOT NULL REFERENCES public.categories(id),
  suburb_id uuid NOT NULL REFERENCES public.suburbs(id),
  description text NOT NULL CHECK (length(trim(description)) BETWEEN 10 AND 2000),
  urgency text NOT NULL DEFAULT 'Flexible' CHECK (urgency IN ('Flexible', 'This Week', 'Emergency')),
  status text NOT NULL DEFAULT 'matching'
    CHECK (status IN ('matching', 'awaiting_client', 'no_match', 'assigned', 'completed', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.worknass_contractor_eligibility (
  contractor_id uuid PRIMARY KEY REFERENCES public.contractors(id) ON DELETE CASCADE,
  is_approved boolean NOT NULL DEFAULT false,
  whatsapp_verified boolean NOT NULL DEFAULT false,
  transactional_consent boolean NOT NULL DEFAULT false,
  fee_due boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.worknass_invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id uuid NOT NULL REFERENCES public.worknass_requests(id) ON DELETE CASCADE,
  contractor_id uuid NOT NULL REFERENCES public.contractors(id) ON DELETE CASCADE,
  batch_number smallint NOT NULL DEFAULT 1 CHECK (batch_number BETWEEN 1 AND 3),
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'accepted', 'declined', 'hired', 'not_selected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  responded_at timestamptz,
  client_decision_deadline timestamptz,
  UNIQUE (request_id, contractor_id)
);

CREATE TABLE public.worknass_contact_approvals (
  invitation_id uuid PRIMARY KEY REFERENCES public.worknass_invitations(id) ON DELETE CASCADE,
  client_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  client_phone text NOT NULL CHECK (length(trim(client_phone)) BETWEEN 7 AND 32),
  disclosure_version text NOT NULL,
  approved_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.worknass_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id uuid NOT NULL UNIQUE REFERENCES public.worknass_requests(id) ON DELETE CASCADE,
  invitation_id uuid NOT NULL UNIQUE REFERENCES public.worknass_invitations(id),
  client_id uuid NOT NULL REFERENCES public.profiles(id),
  contractor_id uuid NOT NULL REFERENCES public.contractors(id),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled')),
  hired_at timestamptz NOT NULL DEFAULT now(),
  closed_at timestamptz
);

CREATE UNIQUE INDEX worknass_one_active_job_per_contractor
  ON public.worknass_jobs (contractor_id)
  WHERE status = 'active';

CREATE INDEX worknass_requests_client_created_idx
  ON public.worknass_requests (client_id, created_at DESC);
CREATE INDEX worknass_invitations_contractor_status_idx
  ON public.worknass_invitations (contractor_id, status, created_at DESC);
CREATE INDEX worknass_invitations_request_status_idx
  ON public.worknass_invitations (request_id, status);

ALTER TABLE public.worknass_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.worknass_contractor_eligibility ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.worknass_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.worknass_contact_approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.worknass_jobs ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.worknass_is_request_client(p_request_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.worknass_requests r
    WHERE r.id = p_request_id
      AND r.client_id = auth.uid()
  );
$$;

REVOKE ALL ON FUNCTION public.worknass_is_request_client(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.worknass_is_request_client(uuid) TO authenticated;

CREATE POLICY worknass_requests_participants_read
  ON public.worknass_requests FOR SELECT TO authenticated
  USING (client_id = auth.uid());

CREATE POLICY worknass_invitations_participants_read
  ON public.worknass_invitations FOR SELECT TO authenticated
  USING (
    contractor_id = auth.uid()
    OR public.worknass_is_request_client(request_id)
  );

CREATE POLICY worknass_eligibility_admin_read
  ON public.worknass_contractor_eligibility FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY worknass_contact_approvals_participants_read
  ON public.worknass_contact_approvals FOR SELECT TO authenticated
  USING (
    client_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.worknass_invitations i
      WHERE i.id = invitation_id
        AND i.contractor_id = auth.uid()
        AND i.status IN ('accepted', 'hired')
    )
  );

CREATE POLICY worknass_jobs_participants_read
  ON public.worknass_jobs FOR SELECT TO authenticated
  USING (client_id = auth.uid() OR contractor_id = auth.uid());

GRANT SELECT ON
  public.worknass_requests,
  public.worknass_invitations,
  public.worknass_contact_approvals,
  public.worknass_jobs,
  public.worknass_contractor_eligibility
TO authenticated;

CREATE OR REPLACE FUNCTION public.worknass_create_request(
  p_category_id uuid,
  p_suburb_id uuid,
  p_description text,
  p_urgency text
)
RETURNS TABLE (request_id uuid, invited_count integer)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, pg_temp
AS $$
DECLARE
  v_client_id uuid := auth.uid();
  v_request_id uuid;
  v_invited_count integer;
BEGIN
  IF v_client_id IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = v_client_id AND p.role = 'client'
  ) THEN
    RAISE EXCEPTION 'A signed-in client account is required.';
  END IF;

  IF p_description IS NULL OR length(trim(p_description)) NOT BETWEEN 10 AND 2000 THEN
    RAISE EXCEPTION 'Description must be between 10 and 2000 characters.';
  END IF;

  IF p_urgency NOT IN ('Flexible', 'This Week', 'Emergency') THEN
    RAISE EXCEPTION 'Invalid urgency.';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.categories c WHERE c.id = p_category_id)
     OR NOT EXISTS (SELECT 1 FROM public.suburbs s WHERE s.id = p_suburb_id) THEN
    RAISE EXCEPTION 'Choose a valid service and suburb.';
  END IF;

  INSERT INTO public.worknass_requests (
    client_id, category_id, suburb_id, description, urgency
  )
  VALUES (
    v_client_id, p_category_id, p_suburb_id, trim(p_description), p_urgency
  )
  RETURNING id INTO v_request_id;

  WITH candidates AS (
    SELECT c.id
    FROM public.contractors c
    JOIN public.profiles p ON p.id = c.id
    JOIN public.contractor_categories cc ON cc.contractor_id = c.id
    JOIN public.contractor_suburbs cs ON cs.contractor_id = c.id
    JOIN public.worknass_contractor_eligibility e ON e.contractor_id = c.id
    WHERE c.status = 'active'
      AND p.role = 'contractor'
      AND p.phone IS NOT NULL
      AND length(trim(p.phone)) BETWEEN 7 AND 32
      AND cc.category_id = p_category_id
      AND cs.suburb_id = p_suburb_id
      AND e.is_approved
      AND e.whatsapp_verified
      AND e.transactional_consent
      AND NOT e.fee_due
      AND NOT EXISTS (
        SELECT 1 FROM public.worknass_jobs j
        WHERE j.contractor_id = c.id AND j.status = 'active'
      )
    ORDER BY COALESCE(c.is_featured, false) DESC, c.created_at ASC, c.id
    LIMIT 3
  )
  INSERT INTO public.worknass_invitations (request_id, contractor_id)
  SELECT v_request_id, candidates.id
  FROM candidates;

  GET DIAGNOSTICS v_invited_count = ROW_COUNT;

  IF v_invited_count = 0 THEN
    UPDATE public.worknass_requests SET status = 'no_match' WHERE id = v_request_id;
  END IF;

  RETURN QUERY SELECT v_request_id, v_invited_count;
END;
$$;

CREATE OR REPLACE FUNCTION public.worknass_respond_to_invitation(
  p_invitation_id uuid,
  p_accept boolean
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, pg_temp
AS $$
DECLARE
  v_request_id uuid;
  v_request_status text;
  v_status text;
BEGIN
  IF p_accept IS NULL THEN
    RAISE EXCEPTION 'Choose whether to accept or decline the invitation.';
  END IF;

  SELECT r.id, r.status
  INTO v_request_id, v_request_status
  FROM public.worknass_requests r
  JOIN public.worknass_invitations i ON i.request_id = r.id
  WHERE i.id = p_invitation_id AND i.contractor_id = auth.uid()
  FOR UPDATE OF r;

  IF NOT FOUND OR v_request_status NOT IN ('matching', 'awaiting_client') THEN
    RAISE EXCEPTION 'Invitation is unavailable or has already been answered.';
  END IF;

  SELECT i.status
  INTO v_status
  FROM public.worknass_invitations i
  WHERE i.id = p_invitation_id
  FOR UPDATE;

  IF NOT FOUND OR v_status <> 'pending' THEN
    RAISE EXCEPTION 'Invitation is unavailable or has already been answered.';
  END IF;

  IF p_accept AND NOT EXISTS (
    SELECT 1
    FROM public.contractors c
    JOIN public.profiles p ON p.id = c.id
    JOIN public.worknass_contractor_eligibility e ON e.contractor_id = c.id
    WHERE c.id = auth.uid()
      AND c.status = 'active'
      AND p.role = 'contractor'
      AND p.phone IS NOT NULL
      AND length(trim(p.phone)) BETWEEN 7 AND 32
      AND e.is_approved
      AND e.whatsapp_verified
      AND e.transactional_consent
      AND NOT e.fee_due
      AND NOT EXISTS (
        SELECT 1 FROM public.worknass_jobs j
        WHERE j.contractor_id = c.id AND j.status = 'active'
      )
  ) THEN
    RAISE EXCEPTION 'This contractor is no longer eligible to accept invitations.';
  END IF;

  UPDATE public.worknass_invitations
  SET status = CASE WHEN p_accept THEN 'accepted' ELSE 'declined' END,
      responded_at = now(),
      client_decision_deadline = CASE WHEN p_accept THEN now() + interval '24 hours' ELSE NULL END
  WHERE id = p_invitation_id;

  IF p_accept THEN
    UPDATE public.worknass_requests
    SET status = 'awaiting_client'
    WHERE id = v_request_id AND status = 'matching';
  ELSIF NOT EXISTS (
    SELECT 1 FROM public.worknass_invitations i
    WHERE i.request_id = v_request_id AND i.status IN ('pending', 'accepted')
  ) THEN
    UPDATE public.worknass_requests
    SET status = 'no_match'
    WHERE id = v_request_id AND status IN ('matching', 'awaiting_client');
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.worknass_approve_contact(
  p_invitation_id uuid,
  p_client_phone text,
  p_direct_payment_ack boolean
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, pg_temp
AS $$
DECLARE
  v_request_id uuid;
  v_client_id uuid;
  v_invitation_status text;
  v_deadline timestamptz;
  v_approval_count integer;
BEGIN
  SELECT r.id, r.client_id, i.status, i.client_decision_deadline
  INTO v_request_id, v_client_id, v_invitation_status, v_deadline
  FROM public.worknass_requests r
  JOIN public.worknass_invitations i ON i.request_id = r.id
  WHERE i.id = p_invitation_id
  FOR UPDATE OF r, i;

  IF NOT FOUND OR v_client_id <> auth.uid() OR v_invitation_status <> 'accepted' THEN
    RAISE EXCEPTION 'This accepted invitation cannot be approved by this account.';
  END IF;

  IF v_deadline IS NULL OR v_deadline < now() THEN
    RAISE EXCEPTION 'The contact approval window has expired.';
  END IF;

  IF p_direct_payment_ack IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'Confirm that job payment is made directly to the contractor.';
  END IF;

  IF p_client_phone IS NULL OR length(trim(p_client_phone)) NOT BETWEEN 7 AND 32 THEN
    RAISE EXCEPTION 'Enter a valid phone number to share with this contractor.';
  END IF;

  SELECT count(*) INTO v_approval_count
  FROM public.worknass_contact_approvals a
  JOIN public.worknass_invitations i ON i.id = a.invitation_id
  WHERE i.request_id = v_request_id;

  IF v_approval_count >= 3 THEN
    RAISE EXCEPTION 'Contact approval is limited to three contractors per request.';
  END IF;

  INSERT INTO public.worknass_contact_approvals (
    invitation_id, client_id, client_phone, disclosure_version
  )
  VALUES (
    p_invitation_id, v_client_id, trim(p_client_phone), 'worknass-direct-payment-v1'
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.worknass_hire_contractor(p_invitation_id uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, pg_temp
AS $$
DECLARE
  v_request_id uuid;
  v_client_id uuid;
  v_contractor_id uuid;
  v_status text;
  v_job_id uuid;
BEGIN
  SELECT r.id, r.client_id, i.contractor_id, i.status
  INTO v_request_id, v_client_id, v_contractor_id, v_status
  FROM public.worknass_requests r
  JOIN public.worknass_invitations i ON i.request_id = r.id
  WHERE i.id = p_invitation_id
  FOR UPDATE OF r, i;

  IF NOT FOUND OR v_client_id <> auth.uid() OR v_status <> 'accepted' THEN
    RAISE EXCEPTION 'Only the requesting client can hire an accepted contractor.';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.worknass_contact_approvals a
    WHERE a.invitation_id = p_invitation_id AND a.client_id = v_client_id
  ) THEN
    RAISE EXCEPTION 'Approve contact sharing before hiring this contractor.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.worknass_jobs j
    WHERE j.contractor_id = v_contractor_id AND j.status = 'active'
  ) THEN
    RAISE EXCEPTION 'This contractor already has an active job.';
  END IF;

  INSERT INTO public.worknass_jobs (
    request_id, invitation_id, client_id, contractor_id
  )
  VALUES (
    v_request_id, p_invitation_id, v_client_id, v_contractor_id
  )
  RETURNING id INTO v_job_id;

  UPDATE public.worknass_requests SET status = 'assigned' WHERE id = v_request_id;
  UPDATE public.worknass_invitations
  SET status = CASE WHEN id = p_invitation_id THEN 'hired' ELSE 'not_selected' END
  WHERE request_id = v_request_id AND status IN ('pending', 'accepted');

  RETURN v_job_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.worknass_get_client_requests()
RETURNS TABLE (
  request_id uuid,
  category_name text,
  suburb_name text,
  description text,
  urgency text,
  request_status text,
  request_created_at timestamptz,
  invitation_id uuid,
  contractor_id uuid,
  contractor_name text,
  invitation_status text,
  client_decision_deadline timestamptz,
  contact_approved boolean,
  contractor_phone text,
  job_status text
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, auth, pg_temp
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = auth.uid() AND p.role = 'client'
  ) THEN
    RAISE EXCEPTION 'A signed-in client account is required.';
  END IF;

  RETURN QUERY
  SELECT
    r.id,
    c.name,
    s.name,
    r.description,
    r.urgency,
    r.status,
    r.created_at,
    i.id,
    i.contractor_id,
    cp.business_name,
    i.status,
    i.client_decision_deadline,
    ca.invitation_id IS NOT NULL,
    CASE WHEN ca.invitation_id IS NOT NULL THEN profile.phone ELSE NULL END,
    j.status
  FROM public.worknass_requests r
  JOIN public.categories c ON c.id = r.category_id
  JOIN public.suburbs s ON s.id = r.suburb_id
  LEFT JOIN public.worknass_invitations i ON i.request_id = r.id
  LEFT JOIN public.contractors cp ON cp.id = i.contractor_id
  LEFT JOIN public.profiles profile ON profile.id = cp.id
  LEFT JOIN public.worknass_contact_approvals ca ON ca.invitation_id = i.id
  LEFT JOIN public.worknass_jobs j ON j.request_id = r.id
  WHERE r.client_id = auth.uid()
  ORDER BY r.created_at DESC, i.created_at;
END;
$$;

CREATE OR REPLACE FUNCTION public.worknass_get_contractor_invitations()
RETURNS TABLE (
  invitation_id uuid,
  request_id uuid,
  category_name text,
  suburb_name text,
  urgency text,
  description text,
  invitation_status text,
  created_at timestamptz,
  client_decision_deadline timestamptz,
  contact_approved boolean,
  client_phone text,
  job_status text
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, auth, pg_temp
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = auth.uid() AND p.role = 'contractor'
  ) THEN
    RAISE EXCEPTION 'A signed-in contractor account is required.';
  END IF;

  RETURN QUERY
  SELECT
    i.id,
    r.id,
    c.name,
    s.name,
    r.urgency,
    CASE WHEN ca.invitation_id IS NOT NULL THEN r.description ELSE NULL END,
    i.status,
    i.created_at,
    i.client_decision_deadline,
    ca.invitation_id IS NOT NULL,
    CASE WHEN ca.invitation_id IS NOT NULL THEN ca.client_phone ELSE NULL END,
    j.status
  FROM public.worknass_invitations i
  JOIN public.worknass_requests r ON r.id = i.request_id
  JOIN public.categories c ON c.id = r.category_id
  JOIN public.suburbs s ON s.id = r.suburb_id
  LEFT JOIN public.worknass_contact_approvals ca ON ca.invitation_id = i.id
  LEFT JOIN public.worknass_jobs j ON j.invitation_id = i.id
  WHERE i.contractor_id = auth.uid()
    AND i.status IN ('pending', 'accepted', 'hired')
  ORDER BY i.created_at DESC;
END;
$$;

REVOKE ALL ON FUNCTION public.worknass_create_request(uuid, uuid, text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.worknass_respond_to_invitation(uuid, boolean) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.worknass_approve_contact(uuid, text, boolean) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.worknass_hire_contractor(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.worknass_get_client_requests() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.worknass_get_contractor_invitations() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.worknass_create_request(uuid, uuid, text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.worknass_respond_to_invitation(uuid, boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.worknass_approve_contact(uuid, text, boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.worknass_hire_contractor(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.worknass_get_client_requests() TO authenticated;
GRANT EXECUTE ON FUNCTION public.worknass_get_contractor_invitations() TO authenticated;
