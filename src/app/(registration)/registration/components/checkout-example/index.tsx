// app/checkout/page.tsx or components/CheckoutExample.tsx
'use client';
import React from 'react';
// import { CheckoutSection } from '../CheckoutSection';
import { CheckoutSection } from '../checkout-section';
import { SelectedPlan } from '@/types';

const selectedPlan: SelectedPlan = {
  id: 'pro',
  name: 'Pro Plan',
  price: 25,
  period: 'per month',
  features: [
    { text: 'Storage: 2 GB', included: true },
    { text: 'Monthly Bandwidth: 5 GB', included: true },
    { text: 'Max File Size: 100 MB', included: true },
    { text: 'Devices Supported: 1', included: true },
    { text: 'File Sharing: Basic link sharing', included: true },
    { text: 'File Versioning: No', included: false },
    { text: 'Auto Backup: Manual only', included: true },
    { text: 'Security: Standard encryption', included: true }
  ]
};

export default function CheckoutPage() {
  const handleTeamSizeChange = (size: number) => {
    console.log('Team size changed to:', size);
  };

  const handleProceedToPay = () => {
    console.log('Proceeding to payment...');
    // Redirect to payment gateway or next step
  };

  const handleBackClick = () => {
    console.log('Going back to pricing...');
    // Navigate back to pricing page
  };

  return (
    <div className='mb-15'>
    <CheckoutSection
      currentStep={2}
      totalSteps={3}
      selectedPlan={selectedPlan}
      onTeamSizeChange={handleTeamSizeChange}
      onProceedToPay={handleProceedToPay}
      onBackClick={handleBackClick}
    />
    </div>
  );
}