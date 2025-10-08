// components/CheckoutSection.tsx
'use client';
import React, { useState } from 'react';
import { CheckoutComponentProps } from '@/types';
import { Dropdown } from '../dropdown';
import { PlanSelector } from '../plan-selector';
import { BackButton } from '../back-button';
import { Button } from '../button';
import TitleAndSubtitle from '../title-and-subtitle';
import { CheckIcon } from '../check-icon';

export const CheckoutSection: React.FC<CheckoutComponentProps> = ({
  
  selectedPlan,
  onTeamSizeChange,
  onProceedToPay,
  onBackClick
}) => {
  const [teamSize, setTeamSize] = useState(10);
  const [currentPlan, setCurrentPlan] = useState({
    id: 'pro',
    name: 'Pro plan',
    price: 25
  });

  const handleTeamSizeChange = (size: number) => {
    setTeamSize(size);
    onTeamSizeChange?.(size);
  };

  const handlePlanChange = (plan: { id: string; name: string; price: number }) => {
    setCurrentPlan(plan);
  };

  const handleProceedToPay = () => {
    onProceedToPay?.();
  };

  const subtotal = currentPlan.price;
  const taxes = 2;
  const total = subtotal + taxes;

  const teamSizeOptions = [1, 5, 10, 15, 20, 25, 30, 50, 100];

  return (
    <div className="min-h-screen ">
      {/* Navigation */}
     

      <div className="">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Progress Steps */}
         

          {/* Header */}
          <TitleAndSubtitle title={'Complete Your Purchase'} subtitle={'Secure your licenses and unlock seamless contact management for your organization.'} />
            
          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column - Form */}
            <div className="space-y-6">
              {/* Team Size Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Choose your team size (No of licenses to buy)*
                </label>
                <Dropdown
                  value={teamSize}
                  onChange={handleTeamSizeChange}
                  options={teamSizeOptions}
                />
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-lg p-6 shadow-sm ring-1 ring-gray-200">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
                  Your Order Summary
                </h3>
                
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="font-medium text-gray-900">
                    Business Collaborative Plan
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900">${subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Taxes</span>
                    <span className="text-gray-900">${taxes}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-medium">
                    <span className="text-gray-900">Total</span>
                    <span className="text-gray-900">${total}/pm</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Button
                    variant="primary"
                    size="md"
                    fullWidth
                    onClick={handleProceedToPay}
                    className="bg-primary hover:bg-primary focus:ring-primary"
                  >
                    Proceed to pay
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column - Plan Details */}
            <div className="space-y-6">
              {/* Plan Selector */}
              <PlanSelector
                selectedPlan={currentPlan}
                onPlanChange={handlePlanChange}
              />

              {/* Plan Details */}
              <div className="bg-white rounded-lg p-6 shadow-sm ring-1 ring-gray-200">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900">
                    ${currentPlan.price}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    per month per user
                  </div>
                </div>

                <ul className="space-y-4">
                  {selectedPlan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckIcon 
                        size={16}
                        className="mt-0.5 mr-3 text-secondary"
                      />
                      <span className="text-sm text-gray-700">
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Footer */}
         
        </div>
      </div>
    </div>
  );
};