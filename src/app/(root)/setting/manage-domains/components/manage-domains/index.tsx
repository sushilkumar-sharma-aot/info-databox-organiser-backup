"use client"
import React, { useState } from 'react';
import { AddDomainModal } from '@/components/modals/add-domain-modal';

interface ManageDomainsProps {
  className?: string;
}

const ManageDomains: React.FC<ManageDomainsProps> = ({ className = '' }) => {
  const [showAddDomainModal, setShowAddDomainModal] = useState(false);

  const handleAddDomains = () => {
    setShowAddDomainModal(true);
  };

  const handleCloseModal = () => {
    setShowAddDomainModal(false);
  };

  const handleSaveDomain = (domain: string) => {
    console.log("Domain saved:", domain);
    // yahan tum apne backend ko call kar sakte ho domain save/verify ke liye
  };

  return (
    <div className={`w-full bg-white rounded-lg border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-sm font-semibold text-gray-900 tracking-wide uppercase">
          Manage Domains
        </h2>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          {/* Left side - Title and Description */}
          <div className="flex-1">
            <h3 className="text-base font-semibold text-gray-900 mb-2">
              Domains
            </h3>
            <p className="text-sm text-gray-600">
              Add email domains your team owns and manage verified domains. You can use invite enforcement for verified domains
            </p>
          </div>

          {/* Right side - Add domains button */}
          <button
            onClick={handleAddDomains}
            className="inline-flex items-center justify-center px-5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all whitespace-nowrap"
          >
            Add domains
          </button>
        </div>
      </div>

      {/* Add Domain Modal */}
      <AddDomainModal
        isOpen={showAddDomainModal}
        onClose={handleCloseModal}
        onSave={handleSaveDomain}
      />
    </div>
  );
};

export default ManageDomains;
