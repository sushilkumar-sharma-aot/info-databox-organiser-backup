import Step2 from ".";
import TopBar from "../components/top-sidebar";

interface PageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}
async function page({ searchParams }: PageProps) {
  const resolvedSearchParams = await searchParams;
  const activePlan = resolvedSearchParams["active-plan"];

  return (
    <>
      <TopBar link="/registration/step1" show={true} currentStep={1} />
      <Step2 activePlan={activePlan} />
    </>
  );
}

export default page;
