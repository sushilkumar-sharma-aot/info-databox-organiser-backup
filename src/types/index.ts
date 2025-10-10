export interface BaseEntity {
  id?: number;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  createdBy?: string;
  updatedBy?: string;
  enabled: boolean;
  isDeleted?: boolean;
}

export interface User extends BaseEntity {
  firstName: string;
}

// types/index.ts

export type FileType = 
  | 'folder'
  | 'image'
  | 'pdf'
  | 'word'
  | 'excel'
  | 'powerpoint'
  | 'text'
  | 'json'
  | 'video'
  | 'audio'
  | 'zip'
  | 'other';

export type PermissionType = 'owner' | 'edit' | 'view';

export type ViewMode = 'grid' | 'list';

export type SortBy = 'name' | 'date' | 'size' | 'type';

export type SortOrder = 'asc' | 'desc';

export interface FileItem {
  id: string;
  name: string;
  type: FileType;
  size: string | null; // null for folders
  dateModified: string;
  dateCreated: string;
  itemsCount: number | null; // only for folders
  color: string;
  isStarred: boolean;
  isShared: boolean;
  owner: string;
  permissions: PermissionType;
  thumbnail?: string; // for images
}

export interface RecentFile {
  id: string;
  lastAccessed: string;
}

export interface StarredFile {
  id: string;
}

export interface FileData {
  files: FileItem[];
  recentFiles: RecentFile[];
  starredFiles: StarredFile[];
}

export interface FileCardProps {
  file: FileItem;
  viewMode: ViewMode;
  isSelected?: boolean;
  onSelect?: (fileId: string) => void;
  onDoubleClick?: (file: FileItem) => void;
  onStar?: (fileId: string) => void;
  onShare?: (fileId: string) => void;
  onRename?: (fileId: string, newName: string) => void;
  onDelete?: (fileId: string) => void;
  onDownload?: (fileId: string) => void;
}

export interface DashboardProps {
  initialData?: FileData;
  searchQuery?: string;
  filterType?: FileType | 'all';
  sortBy?: SortBy;
  sortOrder?: SortOrder;
  viewMode?: ViewMode;
  onFileOpen?: (file: FileItem) => void;
  onFileSelect?: (fileIds: string[]) => void;
}

export interface FilterBarProps {
  filterType: FileType | 'all';
  sortBy: SortBy;
  sortOrder: SortOrder;
  viewMode: ViewMode;
  onFilterChange: (filter: FileType | 'all') => void;
  onSortChange: (sortBy: SortBy, sortOrder: SortOrder) => void;
  onViewModeChange: (mode: ViewMode) => void;
  totalItems: number;
  selectedItems: number;
}

export interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  placeholder?: string;
}

// File type configurations
export interface FileTypeConfig {
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  extensions: string[];
  category: string;
}

export interface FileTypeConfigs {
  [key: string]: FileTypeConfig;
}

// types/pricing.ts
export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  period: string;
  isPopular?: boolean;
  buttonText: string;
  buttonVariant: 'primary' | 'secondary' | 'outline';
  features: PricingFeature[];
}

export interface PricingComponentProps {
  title?: string;
  subtitle?: string;
  plans: PricingPlan[];
  activePlan?: string;
  onPlanSelect?: (planId: string) => void;
}

// types/pricing.ts
export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  period: string;
  isPopular?: boolean;
  buttonText: string;
  buttonVariant: 'primary' | 'secondary' | 'outline';
  features: PricingFeature[];
}

export interface PricingComponentProps {
  title?: string;
  subtitle?: string;
  plans: PricingPlan[];
  onPlanSelect?: (planId: string) => void;
}

// types/checkout.ts
export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface SelectedPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  features: PlanFeature[];
}

export interface OrderSummary {
  planName: string;
  subtotal: number;
  taxes: number;
  total: number;
  period: string;
}

export interface CheckoutStep {
  id: number;
  title: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

export interface CheckoutComponentProps {
  currentStep?: number;
  totalSteps?: number;
  selectedPlan: SelectedPlan;
  onTeamSizeChange?: (size: number) => void;
  onProceedToPay?: () => void;
  onBackClick?: () => void;
}

export interface MenuItem {
  name: string;
  href: string;
  icon: string;
  children?: MenuItem[];
}

// shared Types

// types/dashboard.ts
export interface Member {
  id: string;
  name: string;
  email: string;
  role: 'Member' | 'Admin';
  storageUsed: number;
  storageLimit: number;
  isActive: boolean;
  avatar?: string;
}

export interface DashboardStats {
  activeMembers: number;
  invitedMembers: number;
  suspendedMembers: number;
  admins: number;
}

export interface LicenseUsage {
  active: number;
  invited: number;
  suspended: number;
  total: number;
  vacant: number;
}

export interface StorageUsage {
  used: number;
  total: number;
  unit: 'GB' | 'TB' | string;
}

//modals

export interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export interface EmptySpaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  onConfirm?: (data?: any) => void;
  context: any;
  memberName?: string;
  memberId?: string;
}

export interface ManageSpaceLimitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  onConfirm?: (data?: any) => void;
  defaultLimit?: string;
  context: any;
  memberName?: string;
  memberId?: string;
}

export interface StorageUpdateFailedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  onConfirm?: (data?: any) => void;
  storageUsed?: string;
  context: any;
  memberName?: string;
  memberId?: string;
}

export interface TransferEmptySpaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  onConfirm?: (data?: any) => void;
  context: any;
  memberName?: string;
  memberId?: string;
}

export interface DeleteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  onConfirm?: (data?: any) => void;
  context: any;
  memberName?: string;
  memberId?: string;
}

export interface DeleteMemberTransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  transferEmail?: string;
  onConfirm?: (data?: any) => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
}

export interface SuspendMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: (data?: any) => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  context: any;
  memberName?: string;
  memberId?: string;
  userEmail?: string;
  userName?: string;
  role?: "admin" | "editor" | "viewer" | "owner";
  storage?: string;
}


export interface SelectAdminRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  onConfirm?: (data?: any) => void;
  context: any;
  memberName?: string;
  memberId?: string;
}

export interface ResetPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  onConfirm?: (data?: any) => void;
  context: any;
  memberName?: string;
  memberId?: string;
}

export interface EditEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface ManageTeamFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  onConfirm?: (data?: any) => void;
  context: any;
  memberName?: string;
  memberId?: string;
}

export interface InviteNewMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  onConfirm?: (data?: any) => void;
  context: any;
  memberName?: string;
  memberId?: string;
}

export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

export interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  message?: string;
}

export interface FolderAccess {
  [key: string]: boolean;
}

export interface Permissions {
  [key: string]: string;
}

export interface Role {
  value: string;
  title: string;
  description: string;
}

export interface Folder {
  id: string;
  name: string;
}


//userdetails 
export interface UserInfo {
  name: string;
  email: string;
  userType: string;
  usage: string;
  memberSince: string;
  initials: string;
}

export interface FolderPermission {
  folderName: string;
  permission: string;
}
 



// Existing types me ye add karo
export interface UserContext {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer" | "owner";
  storageUsage: string;
  storageLimit?: string;
  enabled: boolean;
  isActive?: boolean;
  isSuspended?: boolean;
  canMakeAdmin?: boolean;
  canDelete?: boolean;
  canSuspend?: boolean;
  suspendReason?: string | null;
  permissions?: string[];
  joinedDate?: string;
  lastActive?: string;
}

export interface UserInfo {
  name: string;
  email: string;
  userType: string;
  usage: string;
  memberSince: string;
  initials: string;
}


export interface ActionItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  variant: "default" | "destructive";
}

// Delete flow specific context
export interface DeleteFlowContext extends UserContext {
  transferOption?: "now" | "later";
  transferEmail?: string;
}

