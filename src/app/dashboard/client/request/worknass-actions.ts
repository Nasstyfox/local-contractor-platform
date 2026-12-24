'use server'

import { createClient } from '@/lib/supabase/server'
import { isLocalWorkNassRequestFlowEnabled } from '@/lib/worknass-feature-flags'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

function getString(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

export async function createWorkNassRequest(formData: FormData) {
  if (!isLocalWorkNassRequestFlowEnabled) {
    redirect('/dashboard/client/request')
  }

  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) redirect('/login')

  const categoryId = getString(formData, 'category')
  const suburbId = getString(formData, 'suburb')
  const description = getString(formData, 'description')
  const urgency = getString(formData, 'urgency')

  if (!categoryId || !suburbId || description.length < 10 || description.length > 2000) {
    redirect('/dashboard/client/request?error=selection')
  }

  const { data, error } = await supabase.rpc('worknass_create_request', {
    p_category_id: categoryId,
    p_suburb_id: suburbId,
    p_description: description,
    p_urgency: urgency,
  })

  if (error) {
    console.error('Unable to create WorkNass request:', error)
    redirect('/dashboard/client/request?error=submit')
  }

  const result = Array.isArray(data) ? data[0] : data
  if (!result?.request_id) {
    throw new Error('WorkNass request creation returned no request identifier.')
  }
  const invitedCount = Number(result.invited_count)
  if (!Number.isInteger(invitedCount) || invitedCount < 0 || invitedCount > 3) {
    throw new Error('WorkNass request creation returned an invalid invitation count.')
  }

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/client/history')
  redirect(`/dashboard/client/history?created=1&invited=${invitedCount}`)
}
