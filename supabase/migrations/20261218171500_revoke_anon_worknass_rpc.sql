REVOKE ALL ON FUNCTION public.worknass_is_request_client(uuid) FROM anon;
REVOKE ALL ON FUNCTION public.worknass_create_request(uuid, uuid, text, text) FROM anon;
REVOKE ALL ON FUNCTION public.worknass_respond_to_invitation(uuid, boolean) FROM anon;
REVOKE ALL ON FUNCTION public.worknass_approve_contact(uuid, text, boolean) FROM anon;
REVOKE ALL ON FUNCTION public.worknass_hire_contractor(uuid) FROM anon;
REVOKE ALL ON FUNCTION public.worknass_get_client_requests() FROM anon;
REVOKE ALL ON FUNCTION public.worknass_get_contractor_invitations() FROM anon;
