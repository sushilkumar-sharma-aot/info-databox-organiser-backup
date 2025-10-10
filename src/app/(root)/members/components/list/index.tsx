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
import ContextMenu from "../context-menu";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import dayjs, { Dayjs } from "dayjs";
import Image from "next/image";
import { useModalFlow } from "@/hooks/useModalFlow";
import {
  deleteFlowConfig,
  adminRoleFlowConfig,
  suspendFlowConfig,
  manageStorageFlowConfig,
  DeleteFlowContext,
  managePermissionFlowConfig,
  inviteNewMemberFlowConfig,
} from "@/libs/modal-flow";
import TopBar from "../topBar";
import { useSnackbar } from "@/hooks/useSnackbar";
import { Snackbar } from "@/components/snackbar";
import { UserContext } from "@/types";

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

export default function MemberList({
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
  const router = useRouter();
  const [tabValue, setTabValue] = useState("");
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const { snackbar, showSnackbar, hideSnackbar } = useSnackbar();
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState("");

  // Type definitions
  interface MemberData {
    id: number | string;
    name: string;
    email: string;
    role: string;
    storageUsage: string;
    enabled: boolean;
    [key: string]: any;
  }

  type CSVRow = string[];
  type CSVContent = string;

  // ✅ FIXED: Corrected CSV escape function
  const escapeCSVValue = (
    value: string | number | null | undefined
  ): string => {
    if (value === null || value === undefined) {
      return "";
    }

    const stringValue = String(value);

    // Only quote if contains special characters
    if (
      stringValue.includes(",") ||
      stringValue.includes('"') ||
      stringValue.includes("\n") ||
      stringValue.includes("\r")
    ) {
      return `"${stringValue.replace(/"/g, '""')}"`;
    }

    return stringValue;
  };

  const handleRowClick = (memberId: string, event: React.MouseEvent) => {
    // Prevent navigation if clicking on specific elements
    const target = event.target as HTMLElement;

    // Don't navigate if clicking on buttons, links, or specific actions
    if (
      target.closest("button") ||
      target.closest("a") ||
      target.closest("[data-no-navigate]")
    ) {
      return;
    }

    // Navigate to member detail page
    router.push(`/members/${memberId}`);
  };

  // Modal Flow Hooks
  const deleteFlow = useModalFlow({
    config: deleteFlowConfig,
    context: currentMember as DeleteFlowContext,
    onComplete: (data) => {
      console.log("Delete flow completed:", data);
      showSnackbar("Member deleted successfully", "success");
    },
  });

  const adminFlow = useModalFlow({
    config: adminRoleFlowConfig,
    context: currentMember!,
    onComplete: (data) => {
      console.log("Admin role flow completed:", data);
      showSnackbar("Admin role updated successfully", "success");
    },
  });

  const suspendFlow = useModalFlow({
    config: suspendFlowConfig,
    context: currentMember!,
    onComplete: (data) => {
      console.log("Suspend flow completed:", data);
      showSnackbar("Member suspended successfully", "success");
    },
  });

  const storageFlow = useModalFlow({
    config: manageStorageFlowConfig,
    context: currentMember!,
    onComplete: (data) => {
      console.log("Storage management completed:", data);
      showSnackbar("Storage updated successfully", "success");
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

  const newMemberFlow = useModalFlow({
    config: inviteNewMemberFlowConfig,
    context: {},
    onComplete: (data) => {
      console.log("Member Added successfully");
      showSnackbar("New member invited successfully", "success");
    },
  });

  const handleStartFlow = (
    flowType: string,
    startStep: string,
    memberData?: UserContext
  ) => {
    if (memberData) {
      setCurrentMember(memberData);
    }
    setOpenMenuId(null);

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
      case "newMember":
        newMemberFlow.startFlow(startStep);
        break;
    }
  };

  const renderCurrentModal = () => {
    // New Member Flow (doesn't require currentMember)
    if (
      newMemberFlow.currentStep &&
      inviteNewMemberFlowConfig[
        newMemberFlow.currentStep as keyof typeof inviteNewMemberFlowConfig
      ]
    ) {
      const CurrentModal =
        inviteNewMemberFlowConfig[
          newMemberFlow.currentStep as keyof typeof inviteNewMemberFlowConfig
        ].component;
      return (
        <CurrentModal
          isOpen={newMemberFlow.isOpen}
          onClose={newMemberFlow.closeFlow}
          onNext={newMemberFlow.handleNext}
          context={{}}
          memberName=""
          memberId=""
        />
      );
    }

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
          onNext={suspendFlow.handleNext}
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
          onNext={storageFlow.handleNext}
          onConfirm={storageFlow.handleNext}
          context={currentMember}
          memberName={currentMember.name}
          memberId={currentMember.id}
        />
      );
    }

    // Manage Permission Flow Modal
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

  // ✅ FIXED: Corrected CSV generation for members
  const generateMemberCSV = (
    headCells: HeadCell[],
    result: MemberData[],
    tabValue: string
  ): CSVContent => {
    // Headers
    const headers: string[] = headCells.map((cell) => cell.label);

    // Filter data based on tab (if needed)
    const filteredData: MemberData[] = tabValue
      ? result.filter(
          (r: MemberData) =>
            r.role?.toLowerCase() === tabValue.toLowerCase() ||
            r.status?.toLowerCase() === tabValue.toLowerCase()
        )
      : result;

    // Map data to rows
    const rows: CSVRow[] = filteredData.map(
      (row: MemberData): CSVRow => [
        String(row.id || ""),
        `${row.name || ""} (${row.email || ""})`,
        row.role || "",
        row.storageUsage || "",
        "View Permissions", // Static text for permission column
        row.enabled ? "Active" : "Inactive",
      ]
    );

    // Generate CSV content with proper escaping
    const csvContent: CSVContent = [
      headers.map((h: string) => escapeCSVValue(h)).join(","),
      ...rows.map((row: CSVRow) =>
        row.map((cell: string) => escapeCSVValue(cell)).join(",")
      ),
    ].join("\n");

    return csvContent;
  };

  // ✅ FIXED: Export function with proper error handling
  const exportData = async (): Promise<void> => {
    try {
      setIsExporting(true);
      setExportStatus("Exporting...");

      await new Promise<void>((resolve) => setTimeout(resolve, 500));

      const csvContent: CSVContent = generateMemberCSV(
        headCells,
        result,
        tabValue
      );

      // Create blob with UTF-8 BOM for Excel compatibility
      const BOM = "\uFEFF";
      const blob: Blob = new Blob([BOM + csvContent], {
        type: "text/csv;charset=utf-8;",
      });

      const url: string = window.URL.createObjectURL(blob);
      const a: HTMLAnchorElement = document.createElement("a");
      a.href = url;

      const filterText: string = tabValue ? `-${tabValue}` : "-all";
      const timestamp: string = new Date().toISOString().split("T")[0];
      a.download = `members${filterText}-${timestamp}.csv`;

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      const recordCount: number = tabValue
        ? result.filter(
            (r: MemberData) =>
              r.role?.toLowerCase() === tabValue.toLowerCase() ||
              r.status?.toLowerCase() === tabValue.toLowerCase()
          ).length
        : result.length;

      showSnackbar(`Successfully exported ${recordCount} member(s)`, "success");
    } catch (error: unknown) {
      console.error("Export failed:", error);
      const errorMessage: string =
        error instanceof Error
          ? error.message
          : "Export failed. Please try again.";
      showSnackbar(errorMessage, "error");
    } finally {
      setIsExporting(false);
      setExportStatus("");
    }
  };

  const renderFilters = () => {
    const searchParams = useSearchParams();

    return (
      <Paper
        className="p-5 flex flex-wrap sm:grid sm:grid-cols-12 sm:grid-cols-12 md:grid-cols-12 lg:grid-cols-12 gap-4 items-center"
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
        <div className="col-span-6">
          <div
            onClick={exportData}
            className={`w-fit cursor-pointer flex border-1 border-gray-500 px-4 py-2 ml-auto rounded ${
              isExporting ? "opacity-50 pointer-events-none" : ""
            }`}
          >
            {isExporting ? "Exporting..." : "Export to CSV"}
          </div>
        </div>
      </Paper>
    );
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedContent("");
    setModalTitle("");
  };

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

  const renderDataTable = () => {
    const totalCount = result?.length || 0;
    const adminCount =
      result?.filter((r: any) => r.role === "admin")?.length || 0;
    const userCount =
      result?.filter((r: any) => r.role === "user")?.length || 0;

    return (
      <Paper>
        {/* Tabs Section */}
        <Tabs value={tabValue} onChange={handleTabChange} className="border-b">
          <Tab value="" label={`ALL (${totalCount})`} />
          <Tab value="admin" label={`ADMIN (${adminCount})`} />
          <Tab value="user" label={`USER (${userCount})`} />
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
              // Convert row to UserContext format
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
                <TableRow
                  key={row.id}
                  onClick={(e) => handleRowClick(row.id, e)}
                  hover
                >
                  <TableCell className="text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="text-center mb-2">{row.id}</div>
                      <div className="flex justify-center">
                        <Enabled
                          updateUrl={`/users/${row.id}`}
                          checked={row.enabled}
                        />
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center mr-3 flex-shrink-0">
                        {getInitials(row.name)}
                      </div>
                      <div>
                        <div className="font-medium">{row.name}</div>
                        <div className="text-sm bg-gray-200 px-2 py-1 mt-1 rounded inline-block">
                          {row.email}
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="capitalize">{row.role}</div>
                  </TableCell>

                  <TableCell>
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
                        memberName={row.name}
                        memberId={row.id.toString()}
                        memberData={memberData}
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
    <>
      <TopBar onStartFlow={handleStartFlow} />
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
    </>
  );
}
