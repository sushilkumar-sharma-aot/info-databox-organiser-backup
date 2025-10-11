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
} from "@mui/material";
import ContextMenu from "../context-menu";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useModalFlow } from "@/hooks/useModalFlow";
import {
  deleteFlowConfig,
  adminRoleFlowConfig,
  suspendFlowConfig,
  manageStorageFlowConfig,
  DeleteFlowContext,
  managePermissionFlowConfig,
} from "@/libs/modal-flow";
import { Snackbar } from "@/components/snackbar";
import { useSnackbar } from "@/hooks/useSnackbar";
import { UserContext } from "@/types";
import Image from "next/image";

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

type HeadCell = {
  id: string;
  label: string;
};

const headCells: HeadCell[] = [
  { id: "id", label: "ID" },
  { id: "memberDetails", label: "Member Details" },
  { id: "role", label: "Role" },
  { id: "storageUsage", label: "Storage Usage" },
  { id: "permission", label: "Permission" },
  { id: "actions", label: "Actions" },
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

export default function MemberList({ result, page = 1, limit = 10 }: Props) {
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const [selectedContent, setSelectedContent] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [currentMember, setCurrentMember] = useState<UserContext | null>(null);
  const [tabValue, setTabValue] = useState("");
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const { snackbar, showSnackbar, hideSnackbar } = useSnackbar();

  // Modal Flow Hooks
  const deleteFlow = useModalFlow({
    config: deleteFlowConfig,
    context: currentMember as DeleteFlowContext,
    onComplete: (data) => {
      console.log("Delete flow completed:", data);
      // Handle delete completion
    },
  });

  const adminFlow = useModalFlow({
    config: adminRoleFlowConfig,
    context: currentMember!,
    onComplete: (data) => {
      console.log("Admin role flow completed:", data);
      // Handle admin role completion
    },
  });

  const suspendFlow = useModalFlow({
    config: suspendFlowConfig,
    context: currentMember!,
    onComplete: (data) => {
      console.log("Suspend flow completed:", data);
      // Handle suspend completion
    },
  });

  const storageFlow = useModalFlow({
    config: manageStorageFlowConfig,
    context: currentMember!,
    onComplete: (data) => {
      showSnackbar("Storage updated successfully!", "success");
      console.log("Storage management completed:", data);
      // Handle storage management completion
    },
  });

  const managePermissionFlow = useModalFlow({
    config: managePermissionFlowConfig,
    context: currentMember!,
    onComplete: (data) => {
      console.log("Permission updated successfully:", data);
      showSnackbar("Permissions updated successfully", "success");
    },
  });

  const handleStartFlow = (
    flowType: string,
    startStep: string,
    memberData: UserContext
  ) => {
    setCurrentMember(memberData);
    setOpenMenuId(null); // Close context menu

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
      case "manage-permission":
        managePermissionFlow.startFlow("manage-permission");
        break;
    }
  };

  const renderCurrentModal = () => {
    if (!currentMember) return null;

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
          context={currentMember as DeleteFlowContext}
          memberName={currentMember.name}
          memberId={currentMember.id}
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
          context={currentMember}
          memberName={currentMember.name}
          memberId={currentMember.id}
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
          context={currentMember}
          memberName={currentMember.name}
          memberId={currentMember.id}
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
          onConfirm={storageFlow.handleNext}
          context={currentMember}
          memberName={currentMember.name}
          memberId={currentMember.id}
          onNext={storageFlow.handleNext}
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
          context={currentMember}
          memberName={currentMember.name}
          memberId={currentMember.id}
        />
      );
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
    return (
      <Paper
        className="p-5 grid grid-cols-12 sm:grid-cols-12 md:grid-cols-12 lg:grid-cols-12 gap-4 items-center"
        component="form"
      >
        <div className="flex gap-3 col-span-6 ">
          {renderTextField(
            "name",
            "search member name",
            searchParams.get("name") || ""
          )}
          <Button variant="contained" type="submit">
            Search
          </Button>
        </div>
      </Paper>
    );
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedContent("");
    setModalTitle("");
  };

  function getInitials(fullName: string): string {
    if (!fullName) return "?";

    const parts = fullName.trim().split(/\s+/);

    if (parts.length === 1) {
      return parts[0][0].toUpperCase();
    }

    const first = parts[0][0].toUpperCase();
    const last = parts[parts.length - 1][0].toUpperCase();

    return first + last;
  }

  const managePermission = () => {
    return (
      <div className="flex cursor-pointer items-center px-2 py-1 bg-gray-200 w-fit rounded-lg ">
        <div className="mr-2">
          <Image
            src={"/images/icons/manage-permission.svg"}
            alt="manage-permission"
            width={18}
            height={18}
          />
        </div>
        <div>Manage Permission</div>
      </div>
    );
  };

  const renderDataTable = () => {
    const totalCount = 100;

    return (
      <Paper>
        {/* Tabs Section */}
        <Tabs value={tabValue} onChange={handleTabChange} className="border-b">
          <Tab value="" label={`ALL (${totalCount})`} />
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
              const memberData: UserContext = {
                id: row.id.toString(),
                email: row.email,
                name: row.name,
                role: row.role,
                storageUsage: row.storageUsage,
                enabled: row.enabled,
                storageLimit: row.storageLimit,
              };
              return (
                <TableRow key={row.id} hover>
                  <TableCell className="text-center flex flex-col items-center justify-center">
                    <div className="text-center"> {row.id} </div>
                    <div className="flex justify-center">
                      <Enabled
                        updateUrl={`/users/${row.id}`}
                        checked={row.enabled}
                      />
                    </div>
                  </TableCell>

                  <TableCell className="flex justify-start">
                    <div className="flex">
                      <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center mr-3">
                        {getInitials(row.name)}
                      </div>
                      <div>
                        <div>{row.name}</div>
                        <div className="text-sm bg-gray-200 px-1 mt-1 rounded">
                          {row.email}
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="flex justify-start">
                    <div>{row.role}</div>
                  </TableCell>

                  <TableCell className="flex justify-start">
                    <div>{row.storageUsage}</div>
                  </TableCell>
                  <TableCell>
                    <div
                      onClick={() =>
                        handleStartFlow(
                          "manage-permission",
                          "manage-permission",
                          memberData
                        )
                      }
                    >
                      {managePermission()}
                    </div>
                  </TableCell>

                  <TableCell className="text-start relative">
                    <div className="flex justify-start">
                      <ContextMenu
                        isOpen={openMenuId === row.id}
                        onClose={handleMenuClose}
                        memberData={row}
                        onStartFlow={handleStartFlow}
                        onToggle={() => handleMenuToggle(row.id)}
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
