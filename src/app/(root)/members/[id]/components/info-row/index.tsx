"use client";
import { useState } from "react";
import { EditEmailModal } from "@/components/modals/edit-email-modal";

interface InfoRowProps {
  label: string;
  value: string;
  hasEdit?: boolean;
  onEdit?: () => void;
}

export const InfoRow: React.FC<InfoRowProps> = ({
  label,
  value,
  hasEdit = false,
  onEdit,
}) => {
  const [showEditEmailModal, setShowEditEmailModal] = useState<boolean>(false);
  return (
    <div className="flex justify-between items-center py-2">
      <span className="text-gray-600  font-medium">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-gray-900">{value}</span>
        {hasEdit && (
          <button
            onClick={() => setShowEditEmailModal(true)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Edit
          </button>
        )}
      </div>
      <EditEmailModal
        isOpen={showEditEmailModal}
        onClose={() => setShowEditEmailModal(false)}
      />
    </div>
  );
};
