import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { approveWorkNassContact, hireWorkNassContractor } from './actions'
import { isLocalWorkNassRequestFlowEnabled } from '@/lib/worknass-feature-flags'

type WorkNassClientRequestRow = {
  request_id: string
  category_name: string
  suburb_name: string
  description: string
  urgency: string
  request_status: string
  request_created_at: string
  invitation_id: string | null
  contractor_id: string | null
  contractor_name: string | null
  invitation_status: string | null
  client_decision_deadline: string | null
  contact_approved: boolean
  contractor_phone: string | null
  job_status: string | null
}

export default async function ClientHistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; created?: string; invited?: string; approved?: string; hired?: string }>
}) {
  const params = await searchParams
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  if (isLocalWorkNassRequestFlowEnabled) {
    const { data, error } = await supabase.rpc('worknass_get_client_requests')

    if (error) throw new Error('Unable to load WorkNass request history.')

    const requestRows: WorkNassClientRequestRow[] = data ?? []
    const groupedRequests = new Map<string, {
      request: WorkNassClientRequestRow
      invitations: WorkNassClientRequestRow[]
    }>()

    for (const request of requestRows) {
      const group = groupedRequests.get(request.request_id) ?? { request, invitations: [] }
      if (request.invitation_id) group.invitations.push(request)
      groupedRequests.set(request.request_id, group)
    }

    return (
      <div className="max-w-4xl mx-auto p-6 md:p-8 min-h-screen">
        <div className="mb-8">
          <Link href="/dashboard" className="text-blue-600 hover:underline mb-4 inline-block font-medium">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My WorkNass Requests</h1>
          <p className="text-gray-500 mt-1">Review contractor responses, approve contact sharing, and hire one contractor.</p>
        </div>

        {params.created && (
          <p role="status" className="mb-6 rounded-md border border-green-300 bg-green-50 px-3 py-2 text-sm text-green-800">
            {params.invited === '0'
              ? 'Your request was created, but no eligible contractors matched this exact suburb and service.'
              : `Your request was created and ${params.invited || 'up to three'} contractor${params.invited === '1' ? '' : 's'} were invited.`}
          </p>
        )}
        {params.approved && (
          <p role="status" className="mb-6 rounded-md border border-green-300 bg-green-50 px-3 py-2 text-sm text-green-800">
            Contact sharing is approved for that contractor.
          </p>
        )}
        {params.hired && (
          <p role="status" className="mb-6 rounded-md border border-green-300 bg-green-50 px-3 py-2 text-sm text-green-800">
            The contractor has been hired.
          </p>
        )}
        {params.error && (
          <p role="alert" className="mb-6 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
            We could not complete that action. Refresh and try again.
          </p>
        )}

        {groupedRequests.size === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200 shadow-sm">
            <p className="text-gray-500 text-lg mb-4">You have not submitted any WorkNass requests yet.</p>
            <Link href="/dashboard/client/request" className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-700 transition-colors">
              Submit your first request
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {Array.from(groupedRequests.values()).map(({ request, invitations }) => (
              <article key={request.request_id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <header className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-bold text-gray-900">{request.category_name} in {request.suburb_name}</h2>
                  <p className="text-sm text-gray-500">
                    Submitted {new Date(request.request_created_at).toLocaleString('en-ZA')}
                  </p>
                </header>

                <div className="p-6">
                  <p className="mb-5 text-sm text-gray-800">{request.description}</p>
                  <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-500">Contractor invitations</h3>

                  {invitations.length === 0 ? (
                    <p className="text-sm text-gray-600">
                      No eligible contractors matched this exact suburb and service. Nearby-area matching is not enabled until the location catalogue is verified.
                    </p>
                  ) : (
                    <ul className="space-y-4">
                      {invitations.map((invitation) => (
                        <li key={invitation.invitation_id} className="rounded-lg border border-gray-200 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-semibold text-gray-900">{invitation.contractor_name || 'Contractor'}</span>
                            <span className="rounded bg-blue-50 px-2 py-1 text-xs font-bold uppercase text-blue-700">
                              {invitation.invitation_status}
                            </span>
                          </div>

                          {invitation.invitation_status === 'pending' && (
                            <p className="mt-2 text-sm text-gray-600">Waiting for the contractor to respond. Your contact details remain private.</p>
                          )}

                          {invitation.invitation_status === 'declined' && (
                            <p className="mt-2 text-sm text-gray-600">This contractor declined the invitation.</p>
                          )}

                          {invitation.invitation_status === 'accepted' && !invitation.contact_approved && (
                            <form action={approveWorkNassContact} className="mt-4 space-y-3">
                              <input type="hidden" name="invitation_id" value={invitation.invitation_id || ''} />
                              {invitation.client_decision_deadline && (
                                <p className="text-sm text-gray-600">
                                  Approve by {new Date(invitation.client_decision_deadline).toLocaleString('en-ZA')}.
                                </p>
                              )}
                              <label className="block text-sm font-medium text-gray-700">
                                Your phone number to share with this contractor
                                <input name="client_phone" type="tel" required minLength={7} maxLength={32} className="mt-1 w-full rounded-md border border-gray-300 p-2" />
                              </label>
                              <label className="flex items-start gap-2 text-sm text-gray-700">
                                <input name="direct_payment_ack" type="checkbox" required className="mt-1" />
                                <span>I understand that job payment is made directly to the contractor; WorkNass does not handle job payments. Approving shares my phone number and request details with this contractor.</span>
                              </label>
                              <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">
                                Approve contact sharing
                              </button>
                            </form>
                          )}

                          {invitation.contact_approved && invitation.contractor_phone && (
                            <div className="mt-3 space-y-3 text-sm text-gray-700">
                              <p>Contractor phone: <a className="font-semibold text-blue-700" href={`tel:${invitation.contractor_phone}`}>{invitation.contractor_phone}</a></p>
                              {invitation.invitation_status === 'accepted' && (
                                <form action={hireWorkNassContractor}>
                                  <input type="hidden" name="invitation_id" value={invitation.invitation_id || ''} />
                                  <button type="submit" className="rounded-md bg-green-600 px-4 py-2 text-sm font-bold text-white hover:bg-green-700">
                                    Hire this contractor
                                  </button>
                                </form>
                              )}
                              {invitation.invitation_status === 'hired' && (
                                <p className="font-semibold text-green-700">Hired — this request is assigned.</p>
                              )}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    )
  }

  // Fetch all service requests made by this client, including the contractors who received them
  const { data: requestsData, error } = await supabase
    .from('service_requests')
    .select(`
      id,
      description,
      urgency,
      created_at,
      categories (name),
      suburbs (name),
      leads (
        id,
        status,
        contractors (
          business_name
        )
      )
    `)
    .eq('client_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error("Error fetching history:", error)
  }

  // Cast to any to bypass the Supabase TypeScript join bug
  const requests: any[] = requestsData || []

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 min-h-screen">
      <div className="mb-8">
        <Link href="/dashboard" className="text-blue-600 hover:underline mb-4 inline-block font-medium">
          ← Back to Dashboard
        </Link>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My Job History</h1>
        <p className="text-gray-500 mt-1">Review all the service requests you have submitted.</p>
      </div>

      {requests.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="text-4xl mb-4">🗂️</div>
          <p className="text-gray-500 text-lg mb-4">You haven't submitted any job requests yet.</p>
          <Link href="/dashboard/client/request" className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-700 transition-colors">
            Submit Your First Request
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {requests.map((req) => (
            <div key={req.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              {/* Receipt Header */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {req.categories?.name || 'Service'} in {req.suburbs?.name || 'Area'}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Submitted on {new Date(req.created_at).toLocaleDateString('en-ZA', { 
                      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' 
                    })}
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className={`text-xs font-bold px-3 py-1 rounded-md ${
                    req.urgency === 'Emergency' ? 'bg-red-100 text-red-800' : 
                    req.urgency === 'This Week' ? 'bg-orange-100 text-orange-800' : 
                    'bg-gray-200 text-gray-700'
                  }`}>
                    {req.urgency}
                  </span>
                </div>
              </div>

              {/* Receipt Body */}
              <div className="p-6">
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Job Description</h4>
                  <p className="text-gray-800 text-sm bg-gray-50 p-4 rounded-lg border border-gray-100 italic">
                    "{req.description}"
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Sent To</h4>
                  {req.leads && req.leads.length > 0 ? (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {req.leads.map((lead: any) => (
                        <li key={lead.id} className="flex items-center justify-between bg-white border border-gray-200 p-3 rounded-lg">
                          <span className="font-medium text-gray-800 text-sm">
                            {lead.contractors?.business_name || 'Unknown Contractor'}
                          </span>
                          
                          {/* Dynamic Badge based on status */}
                          <span className={`text-xs font-bold px-2 py-1 rounded ${
                            lead.status === 'closed' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-blue-50 text-blue-600'
                          }`}>
                            {lead.status === 'closed' ? 'Completed' : 'Notified'}
                          </span>
                          
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500 italic">No contractors matched this request at the time it was sent.</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}