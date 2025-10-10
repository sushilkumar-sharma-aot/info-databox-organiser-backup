import Step2 from ".";
import TopBar from "../components/top-sidebar";
import Layout from "../layout";

interface PageProps {
  searchParams: Record<string, string | undefined>;
}
async function page({ searchParams }: PageProps) {
  const activePlan = searchParams["active-plan"];

  return (
    <>
      <TopBar link="/registration/step1" show={true} currentStep={1} />
      <Step2 activePlan={activePlan} />
    </>
  );
}

export default page;
