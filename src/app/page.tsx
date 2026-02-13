'use client';
import { useState } from 'react';
import ValentineHero from '@/components/ValentineHero';
import SuccessSection from '@/components/SuccessSection';
import RejectionSection from '@/components/RejectionSection';

export default function Page() {
  const [status, setStatus] = useState<'hero' | 'success' | 'rejection'>('hero');

  if (status === 'success') {
    return <SuccessSection />;
  }

  if (status === 'rejection') {
    return (
      <RejectionSection
        onRetry={() => setStatus('hero')}
      />
    );
  }
  
  return (
    <ValentineHero
      onYes={() => setStatus('success')}
      onNo={() => setStatus('rejection')}
    />
  );
}
