import { SelectAdminRoleModal } from "@/components/modals/select-admin-role-modal";
import { SuspendMemberModal } from "@/components/modals/suspend-member-modal";
import { DeleteMemberTransferModal } from "@/components/modals/delete-member-transfer-modal";
import { DeleteMemberModal } from "@/components/modals/delete-member-modal";
import { ManageSpaceLimitModal } from "@/components/modals/manage-space-limit-modal";
import { AddDomainModal } from "@/components/modals/add-domain-modal";
import { VerifyDomainSelectionModal } from "@/components/modals/verify-domain-selection-modal";
import { AddMetaTagModal } from "@/components/modals/add-metatag-modal";
import { UploadHTMLFileModal } from "@/components/modals/upload-html-file-modal";
import { StorageUpdateFailedModal } from "@/components/modals/storage-update-fail-modal";
import { ResetPasswordModal } from "@/components/modals/reset-password-modal";
import { ManageTeamFolderModal } from "@/components/modals/manage-team-folder-modal";
import { UserContext as AppUserContext } from "@/types";
import { TransferEmptySpaceModal } from "@/components/modals/transfer-empty-space-modal";
import { EmptySpaceModal } from "@/components/modals/empty-space-modal";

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
  selectedMethod?: "html" | "meta"; // User ki choice
  verificationCode?: string;
  htmlFileName?: string;
  metaTagContent?: string;
}
// Delete Member Flow - 2 step process
export const deleteFlowConfig = {
  "transfer-data": {
    component: DeleteMemberTransferModal,
    next: (context: DeleteFlowContext, data: any) => {
      // Always go to final delete step within this flow
      return "delete-member";
    }
  },
  "delete-member": {
    component: DeleteMemberModal,
    next: () => null, // End flow
    back: () => "transfer-data"
  }
};

// Simple Single Modal Flows
export const adminRoleFlowConfig = {
  "make-admin": {
    component: SelectAdminRoleModal,
    next: () => null // End flow immediately
  }
};

export const suspendFlowConfig = {
  "suspend-member": {
    component: SuspendMemberModal,
    next: () => null // End flow immediately
  }
};

export const manageStorageFlowConfig = {
  "manage-storage": {
    component: ManageSpaceLimitModal,
    next: (context: any, data: any) => {
      console.log("Config received context:", context);
      console.log("Config received data:", data);
      
      // Validate data exists
      if (!data?.newLimit) {
        console.error("newLimit is missing", data);
        return "storage-update-fail";
      }
    
      // Parse storage values
      const usageValue = parseFloat(context.storageUsage?.replace(/[^0-9.]/g, "") || "0");
      const limitValue = parseFloat(data.newLimit);
    
      console.log("Parsed values - Usage:", usageValue, "New Limit:", limitValue);
    
      // Validate limit
      if (isNaN(limitValue) || limitValue <= 0) {
        console.error("Invalid newLimit value:", data.newLimit);
        return "storage-update-fail";
      }
    
      // Check if new limit is less than current usage
      if (usageValue > limitValue) {
        console.warn("New limit is less than current usage");
        return "storage-update-fail";
      }
    
  
    }
  },
  "storage-update-fail": {
  component: StorageUpdateFailedModal,
  next: (context: any, data?: any) => {
    const selectedMethod = data?.selectedMethod;
    
    if (selectedMethod === 'transfer') {
      return "transfer-data"; // Third modal (TransferEmptySpaceModal)
    } else if (selectedMethod === 'empty') {
      return "empty-storage"; // Ya ye modal
    }
  }
},

  "transfer-data" : {
      component: TransferEmptySpaceModal,
      next: (userData:any, flowData:any) => 
        {
          console.log(JSON.stringify(flowData) )
         return  "empty-storage"
        }
  },
  

  "empty-storage" : {
    component: EmptySpaceModal,
    next: (userData: any, flowData: any) => {
      console.log(JSON.stringify(flowData));
      return null;
    }
  }
};

export const addDomainFlowConfig = {
  "add-domain": {
    component: AddDomainModal,
    next: () => null
  }
};



export const addMetaTagFlowConfig = {
  "add-meta-tag": {
    component: AddMetaTagModal,
    next: () => null // End flow immediately
  }
};


export const addHTMLFileFlowConfig = {
  "add-html-file": {
    component: UploadHTMLFileModal,
    next: () => null // End flow immediately
  }
};

export const verifyDomainFlowConfig = {
  // Step 1: Select verification method
  "select-verification-method": {
    component: VerifyDomainSelectionModal,
    next: (context: VerifyDomainFlowContext, data?: any) => {
      // Frontend se jo method select kiya, uske base pe next step
      const selectedMethod = data?.selectedMethod || context.selectedMethod;
      
      if (selectedMethod === "html") {
        return "upload-html-file";
      } else if (selectedMethod === "meta") {
        return "add-meta-tag";
      }
      
      return null; // No selection made, stay on current step
    }
  },
  
  // Step 2a: HTML Upload method
  "upload-html-file": {
    component: UploadHTMLFileModal,
    next: () => null, // End flow after completion
    back: () => "select-verification-method"
  },
  
  // Step 2b: Meta Tag method  
  "add-meta-tag": {
    component: AddMetaTagModal,
    next: () => null, // End flow after completion
    back: () => "select-verification-method"
  }
};

export const resetPasswordFlowConfig = {
  "reset-password": {
    component: ResetPasswordModal,
    next: () => null // End flow immediately
  }
};
export const managePermissionFlowConfig = {
  "manage-permission": {
    component: ManageTeamFolderModal,
    next: (data:any) => {
      console.log(data);
    } // End flow immediately
  }
};