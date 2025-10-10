import { ActionItem, UserContext } from "@/types";
import { ActionButton } from "../action-button";
import { useState } from "react";
import { useModalFlow } from "@/hooks/useModalFlow";
import {
  deleteFlowConfig,
  adminRoleFlowConfig,
  suspendFlowConfig,
  manageStorageFlowConfig,
  DeleteFlowContext,
  resetPasswordFlowConfig,
  managePermissionFlowConfig,
} from "@/libs/modal-flow";
import { ManageTeamFolderModal } from "@/components/modals/manage-team-folder-modal";
import { ResetPasswordModal } from "@/components/modals/reset-password-modal";

interface ActionsPanelProps {
  actions: ActionItem[];
  userContext?: UserContext;
}

export const ActionsPanel: React.FC<ActionsPanelProps> = ({
  actions,
  userContext,
}) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  // Modal Flow Hooks - only initialize if userContext exists
  const deleteFlow = useModalFlow({
    config: deleteFlowConfig,
    context: userContext as DeleteFlowContext,
    onComplete: (data) => {
      console.log("Delete flow completed:", data);
      setActiveModal(null);
      // Handle API calls, refresh data, etc.
    },
  });

  const adminFlow = useModalFlow({
    config: adminRoleFlowConfig,
    context: userContext!,
    onComplete: (data) => {
      console.log("Admin role flow completed:", data);
      setActiveModal(null);
    },
  });

  const suspendFlow = useModalFlow({
    config: suspendFlowConfig,
    context: userContext!,
    onComplete: (data) => {
      console.log("Suspend flow completed:", data);
      setActiveModal(null);
    },
  });

  const storageFlow = useModalFlow({
    config: manageStorageFlowConfig,
    context: userContext!,
    onComplete: (data) => {
      console.log("Storage management completed:", data);
      setActiveModal(null);
    },
  });

  const resetPasswordFlow = useModalFlow({
    config: resetPasswordFlowConfig,
    context: userContext!,
    onComplete: (data) => {
      console.log("Password reset flow completed:", data);
      setActiveModal(null);
    },
  });

  const managePermissionFlow = useModalFlow({
    config: managePermissionFlowConfig,
    context: userContext!,
    onComplete: (data) => {
      console.log("permission updated successfully:", data);
      setActiveModal(null);
    },
  });

  const closeModal = () => {
    setActiveModal(null);
    // Close any active flows
    if (userContext) {
      deleteFlow.closeFlow();
      adminFlow.closeFlow();
      suspendFlow.closeFlow();
      storageFlow.closeFlow();
      resetPasswordFlow.closeFlow();
    }
  };

  const handleActionClick = (actionId: string) => {
    if (!userContext) {
      console.warn("No user context provided for flow actions");
      return;
    }

    // Flow-based actions
    switch (actionId) {
      case "reset-password":
        resetPasswordFlow.startFlow("reset-password");
        break;
      case "manage-permission":
        managePermissionFlow.startFlow("manage-permission");
        break;
      case "delete-member":
        deleteFlow.startFlow("transfer-data");
        break;
      case "add-admin-role":
        adminFlow.startFlow("make-admin");
        break;
      case "suspend-member":
        suspendFlow.startFlow("suspend-member");
        break;
      case "manage-space-limit":
        storageFlow.startFlow("manage-storage");
        break;
      default:
        // Simple modal actions (non-flow)
        setActiveModal(actionId);
    }
  };

  const renderCurrentModal = () => {
    if (!userContext) return null;

    // Delete Flow Modal
    if (
      deleteFlow.currentStep &&
      deleteFlowConfig[deleteFlow.currentStep as keyof typeof deleteFlowConfig]
    ) {
      const CurrentModal =
        deleteFlowConfig[
          deleteFlow.currentStep as keyof typeof deleteFlowConfig
        ].component;
      return (
        <CurrentModal
          isOpen={deleteFlow.isOpen}
          onClose={deleteFlow.closeFlow}
          onNext={deleteFlow.handleNext}
          onBack={deleteFlow.handleBack}
          onConfirm={deleteFlow.handleNext}
          context={userContext as DeleteFlowContext}
          memberName={userContext.name}
          memberId={userContext.id}
        />
      );
    }

    // Admin Flow Modal
    if (
      adminFlow.currentStep &&
      adminRoleFlowConfig[
        adminFlow.currentStep as keyof typeof adminRoleFlowConfig
      ]
    ) {
      const CurrentModal =
        adminRoleFlowConfig[
          adminFlow.currentStep as keyof typeof adminRoleFlowConfig
        ].component;
      return (
        <CurrentModal
          isOpen={adminFlow.isOpen}
          onClose={adminFlow.closeFlow}
          onConfirm={adminFlow.handleNext}
          context={userContext}
          memberName={userContext.name}
          memberId={userContext.id}
        />
      );
    }

    // Suspend Flow Modal
    if (
      suspendFlow.currentStep &&
      suspendFlowConfig[
        suspendFlow.currentStep as keyof typeof suspendFlowConfig
      ]
    ) {
      const CurrentModal =
        suspendFlowConfig[
          suspendFlow.currentStep as keyof typeof suspendFlowConfig
        ].component;
      return (
        <CurrentModal
          isOpen={suspendFlow.isOpen}
          onClose={suspendFlow.closeFlow}
          onConfirm={suspendFlow.handleNext}
          context={userContext}
          memberName={userContext.name}
          memberId={userContext.id}
          userEmail={userContext.email}
          userName={userContext.name}
          role={userContext.role}
          storage={userContext.storageUsage}
        />
      );
    }

    // Storage Flow Modal
    if (
      storageFlow.currentStep &&
      manageStorageFlowConfig[
        storageFlow.currentStep as keyof typeof manageStorageFlowConfig
      ]
    ) {
      const CurrentModal =
        manageStorageFlowConfig[
          storageFlow.currentStep as keyof typeof manageStorageFlowConfig
        ].component;
      return (
        <CurrentModal
          isOpen={storageFlow.isOpen}
          onClose={storageFlow.closeFlow}
          onNext={storageFlow.handleNext}
          context={userContext}
          memberName={userContext.name}
          memberId={userContext.id}
        />
      );
    }
    if (
      resetPasswordFlow.currentStep &&
      resetPasswordFlowConfig[
        resetPasswordFlow.currentStep as keyof typeof resetPasswordFlowConfig
      ]
    ) {
      const CurrentModal =
        resetPasswordFlowConfig[
          resetPasswordFlow.currentStep as keyof typeof resetPasswordFlowConfig
        ].component;
      return (
        <CurrentModal
          isOpen={resetPasswordFlow.isOpen}
          onClose={resetPasswordFlow.closeFlow}
          onConfirm={resetPasswordFlow.handleNext}
          context={userContext}
          memberName={userContext.name}
          memberId={userContext.id}
        />
      );
    }
    if (
      managePermissionFlow.currentStep &&
      managePermissionFlowConfig[
        managePermissionFlow.currentStep as keyof typeof managePermissionFlowConfig
      ]
    ) {
      const CurrentModal =
        managePermissionFlowConfig[
          managePermissionFlow.currentStep as keyof typeof managePermissionFlowConfig
        ].component;
      return (
        <CurrentModal
          isOpen={managePermissionFlow.isOpen}
          onClose={managePermissionFlow.closeFlow}
          onNext={managePermissionFlow.handleNext}
          onConfirm={managePermissionFlow.handleNext}
          context={userContext}
          memberName={userContext.name}
          memberId={userContext.id}
        />
      );
    }

    return null;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="space-y-2">
        {actions.map((action) => (
          <ActionButton
            key={action.id}
            icon={action.icon}
            label={action.label}
            variant={action.variant}
            onClick={() => handleActionClick(action.id)}
          />
        ))}
      </div>

      {/* {activeModal === "manage-permissions" && (
        <ManageTeamFolderModal isOpen={true} onClose={closeModal} />
      )}

      {activeModal === "reset-password" && (
        <ResetPasswordModal isOpen={true} onClose={closeModal} />
      )} */}

      {/* Flow-based Modals */}
      {renderCurrentModal()}
    </div>
  );
};
