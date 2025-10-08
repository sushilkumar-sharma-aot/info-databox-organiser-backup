// import * as yup from "yup";

//* REFERENCE
// export const sendOtpValidaitonSchema = yup.object({
//   contactNumber: yup
//     .string()
//     .required("Please enter contact number")
//     .matches(/^[0-9]+$/, "Contact number must contain only digits"),
//   dialCode: yup.string().required("dial code is required"),
// });

import * as Yup from "yup";

export const registrationValidationSchema = Yup.object().shape({
  enabled: Yup.boolean().default(true),

  companyName: Yup.string()
    .required("Company name is required")
    .min(2, "Company name must be at least 2 characters")
    .max(100, "Company name must not exceed 100 characters"),

  companyIndustry: Yup.string()
    .required("Please select an industry"),

  employeeRange: Yup.string()
    .required("Please select an employee range"),

  gstNumber: Yup.string()
    .required("GST number is required")
    .matches(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
      "Invalid GST number format"
    ),
});
