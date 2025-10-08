import RegistrationStep1 from "./index";
import TopBar from "../components/top-sidebar";

function page() {
  return (
    <>
      <TopBar link="/registration/step1" show={false} currentStep={0} />
      <RegistrationStep1 />
    </>
  );
}

export default page;
