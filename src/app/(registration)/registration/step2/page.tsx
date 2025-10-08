import Step2 from ".";
import TopBar from "../components/top-sidebar";
import Layout from "../layout";
function page() {
  return (
    <>
      <TopBar link="/registration/step1" show={true} currentStep={1} />
      <Step2 />
    </>
  );
}

export default page;
