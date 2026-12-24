'use server'

import { createClient } from '@/lib/supabase/server'
import { isLocalWorkNassRequestFlowEnabled } from '@/lib/worknass-feature-flags'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

function getString(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

export async function approveWorkNassContact(formData: FormData) {
  if (!isLocalWorkNassRequestFlowEnabled) redirect('/dashboard/client/history')

  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) redirect('/login')

  const invitationId = getString(formData, 'invitation_id')
  const clientPhone = getString(formData, 'client_phone')
  const directPaymentAck = formData.get('direct_payment_ack') === 'on'

  if (!invitationId || !clientPhone || !directPaymentAck) {
    redirect('/dashboard/client/history?error=approval')
  }

  const { error } = await supabase.rpc('worknass_approve_contact', {
    p_invitation_id: invitationId,
    p_client_phone: clientPhone,
    p_direct_payment_ack: directPaymentAck,
  })

  if (error) {
    console.error('Unable to approve WorkNass contact sharing:', error)
    redirect('/dashboard/client/history?error=approval')
  }

  revalidatePath('/dashboard/client/history')
  revalidatePath('/dashboard')
  redirect('/dashboard/client/history?approved=1')
}

export async function hireWorkNassContractor(formData: FormData) {
  if (!isLocalWorkNassRequestFlowEnabled) redirect('/dashboard/client/history')

  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) redirect('/login')

  const invitationId = getString(formData, 'invitation_id')
  if (!invitationId) redirect('/dashboard/client/history?error=hire')

  const { error } = await supabase.rpc('worknass_hire_contractor', {
    p_invitation_id: invitationId,
  })

  if (error) {
    console.error('Unable to hire WorkNass contractor:', error)
    redirect('/dashboard/client/history?error=hire')
  }

  revalidatePath('/dashboard/client/history')
  revalidatePath('/dashboard')
  redirect('/dashboard/client/history?hired=1')
}
