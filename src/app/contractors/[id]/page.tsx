import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { toRelationArray } from '@/lib/relation-utils'

export default async function ContractorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const supabase = await createClient()
  const resolvedParams = await params
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) redirect('/login')

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  if (profileError) throw new Error('Unable to verify account role.')
  if (profile?.role !== 'client') redirect('/dashboard')

  const { data: contractor, error } = await supabase
    .from('contractors')
    .select(`
      id,
      business_name,
      bio,
      status,
      is_featured,
      contractor_categories (categories (name)),
      contractor_suburbs (suburbs (name, city))
    `)
    .eq('id', resolvedParams.id)
    .maybeSingle()

  if (error) throw new Error('Unable to load contractor profile.')
  if (!contractor || !['trial', 'active'].includes(contractor.status)) notFound()

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-blue-600 hover:underline mb-6 inline-block font-medium">
          ← Back to Directory
        </Link>
        
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{contractor.business_name}</h1>
            </div>
            {contractor.is_featured && (
              <span className="bg-yellow-100 text-yellow-800 text-sm font-bold px-3 py-1 rounded">
                ⭐ FEATURED PRO
              </span>
            )}
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-800 mb-2">About</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{contractor.bio}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">Services Offered</h2>
              <ul className="list-disc pl-5 text-gray-700">
                {contractor.contractor_categories?.flatMap((association, index) =>
                  toRelationArray(association.categories).map((category, categoryIndex) => (
                    <li key={`${index}-${categoryIndex}`}>{category.name}</li>
                  ))
                )}
              </ul>
            </div>
            
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">Areas Served</h2>
              <ul className="list-disc pl-5 text-gray-700">
                {contractor.contractor_suburbs?.flatMap((association, index) =>
                  toRelationArray(association.suburbs).map((suburb, suburbIndex) => (
                    <li key={`${index}-${suburbIndex}`}>{suburb.name} ({suburb.city})</li>
                  ))
                )}
              </ul>
            </div>
          </div>

          <div className="border-t pt-8">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Requests</h2>
            <p className="mb-4 text-sm text-gray-600">
              Direct quote requests from contractor profiles are disabled while the matched-request and contact-approval flow is being implemented.
            </p>
            <Link href="/" className="inline-block rounded-md bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700">
              Back to contractor directory
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}