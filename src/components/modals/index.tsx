"use client";
import { useState } from "react";
import { DeleteMemberModal } from "./delete-member-modal";
import { DeleteMemberTransferModal } from "./delete-member-transfer-modal";
import { EditEmailModal } from "./edit-email-modal";
import { EmptySpaceModal } from "./empty-space-modal";
import { InviteNewMemberModal } from "./invite-new-member-modal";
import { ManageSpaceLimitModal } from "./manage-space-limit-modal";
import { ManageTeamFolderModal } from "./manage-team-folder-modal";
import { ResetPasswordModal } from "./reset-password-modal";
import { SelectAdminRoleModal } from "./select-admin-role-modal";
import { StorageUpdateFailedModal } from "./storage-update-fail-modal";
import { SuspendMemberModal } from "./suspend-member-modal";
import { TransferEmptySpaceModal } from "./transfer-empty-space-modal";

// Example User type
type User = {
  id: number;
  name: string;
};

// Props for each modal
interface ModalProps {
  user: User;
  onNext: () => void;
  onClose: () => void;
}

// Dummy modals
function FirstModal({ user, onNext, onClose }: ModalProps) {
  return (
    <div className="modal">
      <h2>Step 1 for {user.name}</h2>
      <button onClick={onNext}>Next</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}

function SecondModal({ user, onNext, onClose }: ModalProps) {
  return (
    <div className="modal">
      <h2>Step 2 for {user.name}</h2>
      <button onClick={onNext}>Next</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}

function ThirdModal({ user, onClose }: Omit<ModalProps, "onNext">) {
  return (
    <div className="modal">
      <h2>Final Step for {user.name}</h2>
      <button onClick={onClose}>Done</button>
    </div>
  );
}

// Flow config type
type ModalFlowConfig = {
  component: React.FC<ModalProps> | React.FC<Omit<ModalProps, "onNext">>;
  hasNext: boolean;
};

interface ModalFlowProps {
  user: User | null;
  flowType: "context" | "userDetail" | null;
  onClose: () => void;
}

// Flow steps config
const flowConfig: Record<"context" | "userDetail", ModalFlowConfig[]> = {
  context: [
    { component: FirstModal, hasNext: true },
    { component: SecondModal, hasNext: true },
    { component: ThirdModal, hasNext: false },
  ],
  userDetail: [
    { component: FirstModal, hasNext: true },
    { component: SecondModal, hasNext: false },
  ],
};

export function ModalFlow({ user, flowType, onClose }: ModalFlowProps) {
  const [step, setStep] = useState(0);

  if (!user || !flowType) return null;

  const config = flowConfig[flowType];
  const current = config[step];
  if (!current) return null;

  const Component: any = current.component;

  return (
    <Component
      user={user}
      onNext={
        current.hasNext
          ? () => setStep((s) => s + 1)
          : () => {
              onClose();
              setStep(0);
            }
      }
      onClose={() => {
        onClose();
        setStep(0);
      }}
    />
  );
}
