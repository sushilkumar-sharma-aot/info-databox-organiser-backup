import { AddDomainModal } from "@/components/modals/add-domain-modal";
import { AddMetaTagModal } from "@/components/modals/add-metatag-modal";
import { DeleteMemberModal } from "@/components/modals/delete-member-modal";
import { DeleteMemberTransferModal } from "@/components/modals/delete-member-transfer-modal";
import { EmptySpaceModal } from "@/components/modals/empty-space-modal";
import { InviteNewMemberModal } from "@/components/modals/invite-new-member-modal";
import { ManageSpaceLimitModal } from "@/components/modals/manage-space-limit-modal";
import { ManageTeamFolderModal } from "@/components/modals/manage-team-folder-modal";
import { ResetPasswordModal } from "@/components/modals/reset-password-modal";
import { SelectAdminRoleModal } from "@/components/modals/select-admin-role-modal";
import { StorageUpdateFailedModal } from "@/components/modals/storage-update-fail-modal";
import { SuspendMemberModal } from "@/components/modals/suspend-member-modal";
import { TransferEmptySpaceModal } from "@/components/modals/transfer-empty-space-modal";
import { UploadHTMLFileModal } from "@/components/modals/upload-html-file-modal";
import { VerifyDomainSelectionModal } from "@/components/modals/verify-domain-selection-modal";
import { StepKey } from "@/hooks/useModalFlow";
import { UserContext as AppUserContext } from "@/types";

export interface DeleteFlowContext extends AppUserContext {
  transferOption?: "now" | "later";
  transferEmail?: string;
}

export interface AddDomainFlowContext extends AppUserContext {
  metaTag?: string;
  htmlFile?: string;
  domain?: string;
  status?: string;
}

export interface DomainContext {
  id: string;
  domain: string;
  status: "verified" | "unverified" | "pending";
  createdDate?: string;
  verificationMethod?: string;
}

export interface VerifyDomainFlowContext extends DomainContext {
  selectedMethod?: "html" | "meta";
  verificationCode?: string;
  htmlFileName?: string;
  metaTagContent?: string;
}

// Delete Member Flow
export const deleteFlowConfig = {
  "transfer-data": {
    component: DeleteMemberTransferModal,
    next: (context: DeleteFlowContext, data?: any): StepKey => {
      return "delete-member";
    },
    back: (): StepKey => null
  },
  "delete-member": {
    component: DeleteMemberModal,
    next: (): StepKey => null,
    back: (): StepKey => "transfer-data"
  }
};

export const adminRoleFlowConfig = {
  "make-admin": {
    component: SelectAdminRoleModal,
    next: (): StepKey => null,
    back: (): StepKey => null
  }, 
};

export const suspendFlowConfig = {
  "suspend-member": {
    component: SuspendMemberModal,
    next: (): StepKey => null,
    back: (): StepKey => null
  }
};

export const manageStorageFlowConfig = {
  "manage-storage": {
    component: ManageSpaceLimitModal,
    next: (context: any, data?: any): StepKey => {
      console.log("Config received context:", context);
      console.log("Config received data:", data);
      
      if (!data?.newLimit) {
        console.error("newLimit is missing", data);
        return "storage-update-fail";
      }
    
      const usageValue = parseFloat(context.storageUsage?.replace(/[^0-9.]/g, "") || "0");
      const limitValue = parseFloat(data.newLimit);
    
      console.log("Parsed values - Usage:", usageValue, "New Limit:", limitValue);
    
      if (isNaN(limitValue) || limitValue <= 0) {
        console.error("Invalid newLimit value:", data.newLimit);
        return "storage-update-fail";
      }
    
      if (usageValue > limitValue) {
        console.warn("New limit is less than current usage");
        return "storage-update-fail";
      }
    
      return null; // Success - end flow
    },
    back: (): StepKey => null
  },
  
  "storage-update-fail": {
    component: StorageUpdateFailedModal,
    next: (context: any, data?: any): StepKey => {
      const selectedMethod = data?.selectedMethod;
      
      if (selectedMethod === 'transfer') {
        return "transfer-data";
      } else if (selectedMethod === 'empty') {
        return "empty-storage";
      }
      return null;
    },
    back: (): StepKey => null
  },

  "transfer-data": {
    component: TransferEmptySpaceModal,
    next: (context: any, data?: any): StepKey => {
      console.log(JSON.stringify(data));
      return "empty-storage";
    },
    back: (): StepKey => null
  },
  
  "empty-storage": {
    component: EmptySpaceModal,
    next: (context: any, data?: any): StepKey => {
      console.log(JSON.stringify(data));
      return null;
    },
    back: (): StepKey => "transfer-data"
  }
};

export const addDomainFlowConfig = {
  "add-domain": {
    component: AddDomainModal,
    next: (): StepKey => null
  }
};

export const addHTMLFileFlowConfig = {
  "add-html-file": {
    component: UploadHTMLFileModal,
    next: (): StepKey => null
  }
};

export const verifyDomainFlowConfig = {
  "select-verification-method": {
    component: VerifyDomainSelectionModal,
    next: (context: VerifyDomainFlowContext, data?: any): StepKey => {
      const selectedMethod = data?.selectedMethod || context.selectedMethod;
      
      if (selectedMethod === "html") {
        return "upload-html-file";
      } else if (selectedMethod === "meta") {
        return "add-meta-tag";
      }
      
      return null;
    }
  },
  
  "upload-html-file": {
    component: UploadHTMLFileModal,
    next: (): StepKey => null,
    back: (): StepKey => "select-verification-method"
  },
  
  "add-meta-tag": {
    component: AddMetaTagModal,
    next: (): StepKey => null,
    back: (): StepKey => "select-verification-method"
  }
};

export const resetPasswordFlowConfig = {
  "reset-password": {
    component: ResetPasswordModal,
    next: (): StepKey => null
  }
};

export const managePermissionFlowConfig = {
  "manage-permission": {
    component: ManageTeamFolderModal,
    next: (context: any, data?: any): StepKey => {
      console.log(data);
      return null;
    }
  }
};

export const inviteNewMemberFlowConfig = {
  "invite-new-member": {
    component: InviteNewMemberModal,
    next: (context: any, data?: any): StepKey => "manage-permission"
  },

  "manage-permission": {
    component: ManageTeamFolderModal,
    next: (context: any, data?: any): StepKey => {
      console.log(data);
      return null;
    }
  }
};
