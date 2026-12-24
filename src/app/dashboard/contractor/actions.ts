'use server'

import { createClient } from '@/lib/supabase/server'
import { isLocalWorkNassRequestFlowEnabled } from '@/lib/worknass-feature-flags'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function respondToWorkNassInvitation(formData: FormData) {
  if (!isLocalWorkNassRequestFlowEnabled) redirect('/dashboard')

  const invitationId = formData.get('invitation_id')
  const acceptValue = formData.get('accept')

  if (
    typeof invitationId !== 'string' ||
    !invitationId.trim() ||
    (acceptValue !== 'true' && acceptValue !== 'false')
  ) {
    redirect('/dashboard?error=invitation')
  }

  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) redirect('/login')

  const { error } = await supabase.rpc('worknass_respond_to_invitation', {
    p_invitation_id: invitationId,
    p_accept: acceptValue === 'true',
  })

  if (error) {
    console.error('Unable to respond to WorkNass invitation:', error)
    redirect('/dashboard?error=invitation')
  }

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/client/history')
  redirect('/dashboard?invitation=responded')
}
