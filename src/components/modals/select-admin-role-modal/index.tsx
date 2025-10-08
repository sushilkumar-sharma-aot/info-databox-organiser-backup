"use client";
import { useState } from "react";
import { BaseModal } from "../base-modal";
import { SelectAdminRoleModalProps, Role } from "@/types";

export const SelectAdminRoleModal: React.FC<SelectAdminRoleModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedRole, setSelectedRole] = useState<string>("admin");

  const handleSave = (): void => {
    console.log("Selected role:", selectedRole);
    onClose();
  };

  const roles: Role[] = [
    {
      value: "admin",
      title: "Admin",
      description: "Manage everything and access all permissions",
    },
    {
      value: "member",
      title: "Member management",
      description: "Add, remove or manage member accounts",
    },
    {
      value: "billing",
      title: "Billing",
      description: "Make payment or buy licenses",
    },
  ];

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Select admin role">
      <div className="space-y-4 mb-6">
        {roles.map((role: Role) => (
          <label
            key={role.value}
            className="flex items-start space-x-3 cursor-pointer"
          >
            <input
              type="radio"
              name="adminRole"
              value={role.value}
              checked={selectedRole === role.value}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSelectedRole(e.target.value)
              }
              className="mt-1"
            />
            <div>
              <p className="font-medium text-gray-900">{role.title}</p>
              <p className="text-sm text-gray-600">{role.description}</p>
            </div>
          </label>
        ))}
      </div>

      <button
        onClick={handleSave}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Save
      </button>
    </BaseModal>
  );
};
