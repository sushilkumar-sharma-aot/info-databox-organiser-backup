"use client";

import dynamic from "next/dynamic";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Paper,
  TableBody,
  TableCell,
  TableRow,
  TextField,
  Typography,
  Tabs,
  Tab,
  Select,
  MenuItem,
} from "@mui/material";
import moment from "moment";
// import ContextMenu from "../context-menu";
import ContextMenu from "../context-menu";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import dayjs, { Dayjs } from "dayjs";
import Image from "next/image";
import { useModalFlow } from "@/hooks/useModalFlow";
import { Snackbar } from "@/components/snackbar";
import { useSnackbar } from "@/hooks/useSnackbar";
import {
  deleteFlowConfig,
  adminRoleFlowConfig,
  suspendFlowConfig,
  manageStorageFlowConfig,
  verifyDomainFlowConfig,
  UserContext,
  DeleteFlowContext,
  DomainContext,
  VerifyDomainFlowContext,
} from "@/libs/modal-flow";

const DataTable = dynamic(() => import("@/components/data-table"));
const Enabled = dynamic(
  () => import("@/components/enable-disable-confirmation")
);

interface Props {
  resultCount: any;
  result: any;
  page?: number;
  limit?: number;
  searchParams?: Record<string, string | string[]>;
  adminResult?: any;
}

type HeadCell<T = unknown> = {
  id: string;
  label: string;
};

const headCells: HeadCell[] = [
  { id: "domains", label: "Domains" },
  { id: "status", label: "Status" },
  { id: "setting", label: "Settings" },
];

const renderTextField = (
  name: string,
  placeholder: string,
  defaultValue: string
) => (
  <TextField
    fullWidth
    size="small"
    name={name}
    placeholder={placeholder}
    defaultValue={defaultValue || ""}
    sx={{ width: 200 }}
  />
);

const userContext: UserContext = {
  id: "1",
  name: "Nishant Jadhav (Admin)",
  email: "nishant@algoocean.com",
  role: "admin" as const,
  storageUsage: "2.5GB",
  storageLimit: "10GB",
  enabled: true,
  isActive: true,
  isSuspended: false,
  canMakeAdmin: false,
  canDelete: true,
  canSuspend: true,
  suspendReason: null,
  permissions: ["read", "write", "delete", "manage_users"],
  joinedDate: "2025-05-12",
  lastActive: "2025-09-30",
};

export default function DomainList({
  resultCount,
  result,
  page = 1,
  limit = 10,
  searchParams,
  adminResult,
}: Props) {
  const [open, setOpen] = useState(false);
  const [selectedContent, setSelectedContent] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [currentMember, setCurrentMember] = useState<UserContext | null>(null);
  const [currentDomain, setCurrentDomain] = useState<DomainContext | null>(
    null
  );
  const router = useRouter();
  const [tabValue, setTabValue] = useState("");
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const { snackbar, showSnackbar, hideSnackbar } = useSnackbar();

  // Modal Flow Hooks for User Management
  const deleteFlow = useModalFlow({
    config: deleteFlowConfig,
    context: currentMember as DeleteFlowContext,
    onComplete: (data) => {
      console.log("Delete flow completed:", data);
      setActiveModal(null);
    },
  });

  const adminFlow = useModalFlow({
    config: adminRoleFlowConfig,
    context: currentMember!,
    onComplete: (data) => {
      console.log("Admin role flow completed:", data);
      setActiveModal(null);
    },
  });

  const suspendFlow = useModalFlow({
    config: suspendFlowConfig,
    context: currentMember!,
    onComplete: (data) => {
      console.log("Suspend flow completed:", data);
      setActiveModal(null);
    },
  });

  const storageFlow = useModalFlow({
    config: manageStorageFlowConfig,
    context: currentMember!,
    onComplete: (data) => {
      console.log("Storage management completed:", data);
      setActiveModal(null);
    },
  });

  // Modal Flow Hook for Domain Verification
  const verifyDomainFlow = useModalFlow({
    config: verifyDomainFlowConfig,
    context: currentDomain as VerifyDomainFlowContext,
    onComplete: (data) => {
      console.log("Domain verification flow completed:", data);
      setActiveModal(null);
      showSnackbar("Domain verified successfully!", "success");
      // Handle domain verification completion - API call, refresh data, etc.
    },
  });

  const handleStartFlow = (
    flowType: string,
    startStep: string,
    memberData?: UserContext,
    domainData?: DomainContext
  ) => {
    if (memberData) {
      setCurrentMember(memberData);
    }
    if (domainData) {
      setCurrentDomain(domainData);
    }
    setOpenMenuId(null);

    // Start appropriate flow based on type
    switch (flowType) {
      case "delete":
        deleteFlow.startFlow(startStep);
        break;
      case "admin":
        adminFlow.startFlow(startStep);
        break;
      case "suspend":
        suspendFlow.startFlow(startStep);
        break;
      case "storage":
        storageFlow.startFlow(startStep);
        break;
      case "verify-domain":
        verifyDomainFlow.startFlow(startStep);
        break;
    }
  };

  const handleDomainVerify = (domainData: DomainContext) => {
    handleStartFlow(
      "verify-domain",
      "select-verification-method",
      undefined,
      domainData
    );
  };

  const renderCurrentModal = () => {
    // User Management Modals
    if (currentMember) {
      // Delete Flow Modal
      if (deleteFlow.currentStep && deleteFlowConfig[deleteFlow.currentStep]) {
        const CurrentModal = deleteFlowConfig[deleteFlow.currentStep].component;
        return (
          <CurrentModal
            isOpen={deleteFlow.isOpen}
            onClose={deleteFlow.closeFlow}
            onNext={deleteFlow.handleNext}
            onBack={deleteFlow.handleBack}
            onConfirm={deleteFlow.handleNext}
            context={currentMember as DeleteFlowContext}
            memberName={currentMember.name}
            memberId={currentMember.id}
          />
        );
      }

      // Admin Flow Modal
      if (adminFlow.currentStep && adminRoleFlowConfig[adminFlow.currentStep]) {
        const CurrentModal =
          adminRoleFlowConfig[adminFlow.currentStep].component;
        return (
          <CurrentModal
            isOpen={adminFlow.isOpen}
            onClose={adminFlow.closeFlow}
            onConfirm={adminFlow.handleNext}
            context={currentMember}
            memberName={currentMember.name}
            memberId={currentMember.id}
          />
        );
      }

      // Suspend Flow Modal
      if (
        suspendFlow.currentStep &&
        suspendFlowConfig[suspendFlow.currentStep]
      ) {
        const CurrentModal =
          suspendFlowConfig[suspendFlow.currentStep].component;
        return (
          <CurrentModal
            isOpen={suspendFlow.isOpen}
            onClose={suspendFlow.closeFlow}
            onConfirm={suspendFlow.handleNext}
            context={currentMember}
            memberName={currentMember.name}
            memberId={currentMember.id}
            userEmail={currentMember.email}
            userName={currentMember.name}
            role={currentMember.role}
            storage={currentMember.storageUsage}
          />
        );
      }

      // Storage Flow Modal
      if (
        storageFlow.currentStep &&
        manageStorageFlowConfig[storageFlow.currentStep]
      ) {
        const CurrentModal =
          manageStorageFlowConfig[storageFlow.currentStep].component;
        return (
          <CurrentModal
            isOpen={storageFlow.isOpen}
            onClose={storageFlow.closeFlow}
            onConfirm={storageFlow.handleNext}
            context={currentMember}
            memberName={currentMember.name}
            memberId={currentMember.id}
          />
        );
      }
    }

    // Domain Verification Modals
    if (currentDomain) {
      if (
        verifyDomainFlow.currentStep &&
        verifyDomainFlowConfig[verifyDomainFlow.currentStep]
      ) {
        const CurrentModal =
          verifyDomainFlowConfig[verifyDomainFlow.currentStep].component;
        return (
          <CurrentModal
            isOpen={verifyDomainFlow.isOpen}
            onClose={verifyDomainFlow.closeFlow}
            onNext={verifyDomainFlow.handleNext}
            onBack={verifyDomainFlow.handleBack}
            onConfirm={verifyDomainFlow.handleNext}
            context={currentDomain as VerifyDomainFlowContext}
            domain={currentDomain.domain}
            domainId={currentDomain.id}
          />
        );
      }
    }

    return null;
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: string) => {
    setTabValue(newValue);
  };

  const handleMenuToggle = (id: number) => {
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const handleMenuClose = () => {
    setOpenMenuId(null);
  };

  const renderFilters = () => {
    const searchParams = useSearchParams();

    return (
      <Paper
        className="p-5 grid grid-cols-12 sm:grid-cols-12 md:grid-cols-12 lg:grid-cols-12 gap-4 items-center"
        component="form"
      >
        <div className="flex gap-3 col-span-12 ">
          {renderTextField(
            "domain",
            "search domain name",
            searchParams.get("domain") || ""
          )}
          <Button variant="contained" type="submit">
            Search
          </Button>
        </div>
      </Paper>
    );
  };

  function formatTime(dateString: string) {
    return moment(dateString).format("DD/MM/YYYY hh:mm A");
  }

  const handleClose = () => {
    setOpen(false);
    setSelectedContent("");
    setModalTitle("");
  };

  const renderDataTable = () => {
    const totalCount = result?.length || 0;
    const verifiedCount =
      result?.filter((r: any) => r.status === "verified")?.length || 0;
    const unverifiedCount =
      result?.filter((r: any) => r.status === "unverified")?.length || 0;

    return (
      <Paper>
        {/* Tabs Section */}
        <Tabs value={tabValue} onChange={handleTabChange} className="border-b">
          <Tab value="" label={`ALL (${totalCount})`} />
          <Tab value="verified" label={`VERIFIED (${verifiedCount})`} />
          <Tab value="unverified" label={`UNVERIFIED (${unverifiedCount})`} />
        </Tabs>

        <DataTable
          isLoading={false}
          rows={result}
          headCells={headCells}
          rowKey="id"
          total={result.length}
          page={page - 1}
          rowsPerPage={limit}
        >
          <TableBody>
            {result.map((row: any) => {
              // Convert row to DomainContext format
              const domainData: DomainContext = {
                id: row.id.toString(),
                domain: row.domain,
                status: row.status,
                createdDate: row.createdDate,
                verificationMethod: row.verificationMethod,
              };

              // Convert row to UserContext format (if needed for user actions)
              const memberData: UserContext = {
                id: row.id.toString(),
                email: row.email || "admin@domain.com",
                name: row.domain,
                role: "admin",
                storageUsage: "0GB",
                enabled: row.status === "verified",
              };

              return (
                <TableRow key={row.id} hover>
                  <TableCell className="text-start">
                    <div className="flex items-center space-x-3">
                      <div className="font-medium text-gray-900">
                        {row.domain}
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="text-start">
                    <div
                      className="flex items-center space-x-2 cursor-pointer"
                      onClick={() =>
                        row.status === "unverified" &&
                        handleDomainVerify(domainData)
                      }
                    >
                      <div className="border border-gray-200 rounded-full px-3 py-1 bg-white flex items-center space-x-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            row.status === "verified"
                              ? "bg-green-500"
                              : row.status === "unverified"
                              ? "bg-yellow-500"
                              : row.status === "pending"
                              ? "bg-blue-500"
                              : "bg-gray-500"
                          }`}
                        />
                        <span className="text-xs font-medium text-gray-800">
                          {row.status.charAt(0).toUpperCase() +
                            row.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="text-start relative">
                    <div className="flex justify-start">
                      <ContextMenu
                        isOpen={openMenuId === row.id}
                        onClose={handleMenuClose}
                        memberName={row.domain}
                        memberId={row.id.toString()}
                        memberData={memberData}
                        rowData={row}
                        onStartFlow={(flowType, startStep, memberData) =>
                          handleStartFlow(
                            flowType,
                            startStep,
                            memberData,
                            domainData
                          )
                        }
                        onToggle={() => handleMenuToggle(row.id)}
                        isDomain={true} // Special flag for domain context
                      />
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </DataTable>

        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
          <DialogTitle>{modalTitle}</DialogTitle>
          <DialogContent dividers>
            <Typography variant="body1" sx={{ whiteSpace: "pre-line" }}>
              {selectedContent || "-"}
            </Typography>
          </DialogContent>
        </Dialog>
      </Paper>
    );
  };

  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-12">{renderFilters()}</div>
      <div className="col-span-12">{renderDataTable()}</div>

      <Snackbar
        message={snackbar.message}
        type={snackbar.type}
        isOpen={snackbar.isOpen}
        onClose={hideSnackbar}
        duration={3000}
      />

      {/* Render Current Modal */}
      {renderCurrentModal()}
    </div>
  );
}
