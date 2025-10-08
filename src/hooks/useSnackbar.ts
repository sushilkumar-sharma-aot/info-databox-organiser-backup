import { useState, useCallback } from "react";
import { SnackbarType } from "@/components/snackbar";

interface SnackbarState {
  isOpen: boolean;
  message: string;
  type: SnackbarType;
}

export const useSnackbar = () => {
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    isOpen: false,
    message: "",
    type: "info",
  });

  const showSnackbar = useCallback(
    (message: string, type: SnackbarType = "info") => {
      console.log("I am usesnabar show sancpbar")
    return  setSnackbar({
        isOpen: true,
        message,
        type,
      });
    },
    []
  );

  const hideSnackbar = useCallback(() => {
    setSnackbar((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return {
    snackbar,
    showSnackbar,
    hideSnackbar,
  };
};