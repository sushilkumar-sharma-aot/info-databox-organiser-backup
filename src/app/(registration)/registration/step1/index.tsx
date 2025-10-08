"use client";
import RegistrationForm, {
  RegistrationFormValues,
} from "../components/registration-form";
import { useFormik } from "formik";
import { registrationValidationSchema } from "@/validation-schemas";
import Image from "next/image";
import { useRouter } from "next/navigation";

function IndexPage() {
  const router = useRouter();

  const formik = useFormik<RegistrationFormValues>({
    initialValues: {
      enabled: true,
      companyName: "",
      companyIndustry: "",
      employeeRange: "",
      gstNumber: "",
    },
    validationSchema: registrationValidationSchema, // <- tu yeh bana ke use karega
    onSubmit: async (values) => {
      try {
        const updatedData = {
          ...values,
          // userId: user?.id,
          // formId: user?.formId,
        };

        // TODO: save data in backend
        alert("form data saved succesfully");
        // toast.success("Company Details Saved!");
        // goToStep(2);
        router.push("/registration/step2");

        formik.resetForm();
      } catch (error) {
        console.error("Failed to submit registration data:", error);
      }
    },
  });

  const industries = [
    { id: "it", name: "IT" },
    { id: "finance", name: "Finance" },
  ];

  const employeeRanges = [
    { id: "1-10", name: "1-10" },
    { id: "11-50", name: "11-50" },
    { id: "51-200", name: "51-200" },
  ];

  return (
    <>
      <div className="grid grid-cols-12 h-[90vh]">
        <div className="col-span-5">
          <Image
            alt="team-coloboration-bg"
            src={"/images/team-colloboration-bg.svg"}
            width={500}
            height={500}
          ></Image>
        </div>

        <div className="col-span-7">
          <RegistrationForm
            formik={formik}
            industries={industries}
            employeeRanges={employeeRanges}
          />
        </div>
      </div>
    </>
  );
}

export default IndexPage;
