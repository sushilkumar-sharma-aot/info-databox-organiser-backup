"use client";
import { Snackbar } from "@/components/snackbar";
import { useSnackbar } from "@/hooks/useSnackbar";

const MyComponent = () => {
  const { snackbar, showSnackbar, hideSnackbar } = useSnackbar();

  const handleSuccess = () => {
    showSnackbar("Domain verified successfully!", "success");
  };

  const handleError = () => {
    showSnackbar("Failed to verify domain", "error");
  };

  const handleWarning = () => {
    showSnackbar("Please select a verification method", "warning");
  };

  const handleInfo = () => {
    showSnackbar("Processing your request...", "info");
  };

  return (
    <div>
      <button onClick={handleSuccess}>Show Success</button>
      <button onClick={handleError}>Show Error</button>
      <button onClick={handleWarning}>Show Warning</button>
      <button onClick={handleInfo}>Show Info</button>

      <Snackbar
        message={snackbar.message}
        type={snackbar.type}
        isOpen={snackbar.isOpen}
        onClose={hideSnackbar}
        duration={3000}
      />
    </div>
  );
};

export default MyComponent;
