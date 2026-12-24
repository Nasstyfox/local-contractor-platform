import { respondToWorkNassInvitation } from './actions'

export type WorkNassContractorInvitation = {
  invitation_id: string
  request_id: string
  category_name: string
  suburb_name: string
  urgency: string
  description: string | null
  invitation_status: 'pending' | 'accepted' | 'hired'
  created_at: string
  client_decision_deadline: string | null
  contact_approved: boolean
  client_phone: string | null
  job_status: string | null
}

export default function WorkNassInvitations({
  invitations,
}: {
  invitations: WorkNassContractorInvitation[]
}) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">WorkNass invitations</h2>
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
          {invitations.filter((invitation) => invitation.invitation_status === 'pending').length} awaiting response
        </span>
      </div>

      {invitations.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-500">No WorkNass invitations right now.</p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {invitations.map((invitation) => (
            <li key={invitation.invitation_id} className="py-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-gray-900">
                    {invitation.category_name} in {invitation.suburb_name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{invitation.urgency}</p>
                </div>
                <span className="rounded bg-blue-50 px-2 py-1 text-xs font-bold uppercase text-blue-700">
                  {invitation.invitation_status}
                </span>
              </div>

              {invitation.invitation_status === 'pending' && (
                <>
                  <p className="mt-3 text-sm text-gray-600">
                    The client’s contact details and full request description stay private unless the client approves sharing.
                  </p>
                  <div className="mt-4 flex gap-3">
                    <form action={respondToWorkNassInvitation}>
                      <input type="hidden" name="invitation_id" value={invitation.invitation_id} />
                      <input type="hidden" name="accept" value="true" />
                      <button type="submit" className="rounded-md bg-green-600 px-4 py-2 text-sm font-bold text-white hover:bg-green-700">
                        Accept
                      </button>
                    </form>
                    <form action={respondToWorkNassInvitation}>
                      <input type="hidden" name="invitation_id" value={invitation.invitation_id} />
                      <input type="hidden" name="accept" value="false" />
                      <button type="submit" className="rounded-md border border-gray-300 px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50">
                        Decline
                      </button>
                    </form>
                  </div>
                </>
              )}

              {invitation.invitation_status === 'accepted' && !invitation.contact_approved && (
                <p className="mt-3 text-sm text-gray-600">Accepted. Waiting for the client to approve contact sharing.</p>
              )}

              {invitation.contact_approved && (
                <div className="mt-4 space-y-3 rounded-md bg-gray-50 p-4 text-sm text-gray-700">
                  {invitation.description && <p>{invitation.description}</p>}
                  {invitation.client_phone && (
                    <p>
                      Client phone: <a className="font-semibold text-blue-700" href={`tel:${invitation.client_phone}`}>{invitation.client_phone}</a>
                    </p>
                  )}
                  {invitation.invitation_status === 'hired' && (
                    <p className="font-semibold text-green-700">You have been hired for this request.</p>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
