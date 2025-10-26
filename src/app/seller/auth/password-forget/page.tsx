'use client';
import React, { useState } from 'react';
import Step0_GetToken from '@/app/seller/auth/password-forget/components/step_0_get_token'
import Step2_PasswordReset from '@/app/seller/auth/password-forget/components/step_2_password_reset'

export default function PasswordResetPageClient() {
  const [confirmableId, setConfirmableId] = useState<string | null>(null);
  const [confirmationId, setConfirmationId] = useState<string | null>(null);

  return (
    <>
      { confirmationId===null && (
        <Step0_GetToken confirmableId={ confirmableId } setConfirmableId={ setConfirmableId }
                        setConfirmationId={ setConfirmationId }/>
      ) }
      { confirmableId!==null && confirmationId!==null && <Step2_PasswordReset confirmationId={ confirmationId }/> }
    </>
  );
}
