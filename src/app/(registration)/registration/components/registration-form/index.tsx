"use client";
import {
  TextField,
  Select,
  MenuItem,
  OutlinedInput,
  styled,
  Box,
  Typography,
} from "@mui/material";
import { FormikProps } from "formik";

const StyledTextField = styled(TextField)(() => ({
  "& label": { display: "none" },
  "& .MuiInputLabel-shrink": { display: "none" },
}));

// 👇 yeh type wahi hai jo tu ne diya
export type RegistrationFormValues = {
  enabled: boolean;
  companyName: string | number;
  companyIndustry: string;
  employeeRange: string;
  gstNumber: string;
};

export default function RegistrationForm({
  formik,
  industries,
  employeeRanges,
}: {
  formik: FormikProps<RegistrationFormValues>;
  industries: { id: string; name: string }[];
  employeeRanges: { id: string; name: string }[];
}) {
  return (
    <form
      className=" mt-8 px-8 bg-white rounded-xl "
      onSubmit={formik.handleSubmit}
    >
      {/* Company Name */}
      <Box mb={1}>
        <Typography variant="subtitle1" gutterBottom>
          Tell us your company name*
        </Typography>
        <StyledTextField
          name="companyName"
          placeholder="Company Name"
          value={formik.values.companyName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          fullWidth
          error={formik.touched.companyName && !!formik.errors.companyName}
          helperText={formik.touched.companyName && formik.errors.companyName}
          sx={{
            "& .MuiInputBase-root": {
              height: 45, // total height
              fontSize: "0.875rem", // text thoda chhota
            },
            "& .MuiInputBase-input": {
              padding: "6px 8px", // input ke andar padding
            },
          }}
        />
      </Box>

      {/* Company Industry */}
      <Box>
        <Typography variant="subtitle1" gutterBottom>
          Select company Industry*
        </Typography>
        <Select
          fullWidth
          name="companyIndustry"
          displayEmpty
          value={formik.values.companyIndustry}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          input={<OutlinedInput placeholder="Select Industry" />}
          error={
            formik.touched.companyIndustry && !!formik.errors.companyIndustry
          }
          renderValue={(selected) =>
            selected
              ? industries?.find((d) => d.id === selected)?.name
              : "Select Industry"
          }
          sx={{
            height: 45, // desired height
            "& .MuiOutlinedInput-notchedOutline": {
              borderRadius: 1,
            },
            "& .MuiSelect-select": {
              height: "100%", // inherit height
              padding: "6px 8px", // internal padding
              display: "flex",
              alignItems: "center", // vertically center text
            },
            fontSize: "0.875rem",
            mb: 1,
          }}
        >
          {industries?.map((ind) => (
            <MenuItem key={ind.id} value={ind.id}>
              {ind.name}
            </MenuItem>
          ))}
        </Select>
      </Box>

      {/* Employee Range */}
      <Box>
        <Typography variant="subtitle1" gutterBottom>
          Select employee range*
        </Typography>
        <Select
          fullWidth
          name="employeeRange"
          displayEmpty
          value={formik.values.employeeRange}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          input={<OutlinedInput placeholder="Select Employee Range" />}
          error={formik.touched.employeeRange && !!formik.errors.employeeRange}
          renderValue={(selected) =>
            selected
              ? employeeRanges?.find((d) => d.id === selected)?.name
              : "Select Employee Range"
          }
          sx={{
            height: 45, // directly Select ke liye
            "& .MuiOutlinedInput-notchedOutline": {
              borderRadius: 1,
            },
            "& .MuiSelect-select": {
              padding: "6px 8px", // internal text padding
              display: "flex",
              alignItems: "center",
              height: "100%", // height inherit
            },
            fontSize: "0.875rem", // text size
            mb: 1,
          }}
        >
          {employeeRanges?.map((range) => (
            <MenuItem key={range.id} value={range.id}>
              {range.name}
            </MenuItem>
          ))}
        </Select>
      </Box>

      {/* GST Number */}
      <Box>
        <Typography variant="subtitle1" gutterBottom>
          VAT / GST number
        </Typography>
        <StyledTextField
          name="gstNumber"
          placeholder="GST Number"
          value={formik.values.gstNumber}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          fullWidth
          error={formik.touched.gstNumber && !!formik.errors.gstNumber}
          helperText={formik.touched.gstNumber && formik.errors.gstNumber}
          sx={{
            "& .MuiInputBase-root": {
              height: 45, // total height
              fontSize: "0.875rem", // text thoda chhota
            },
            "& .MuiInputBase-input": {
              padding: "6px 8px", // input ke andar padding
            },
            mb: 1,
          }}
        />
      </Box>

      {/* Submit button (hidden) */}
      <button
        className="px-4 py-2 mt-2 bg-orange-600 cursor-pointer text-white rounded-sm "
        type="submit"
      >
        Continue to select plan
      </button>
    </form>
  );
}
