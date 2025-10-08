import CheckoutPage from "../components/checkout-example";
import TopBar from "../components/top-sidebar";
function page() {
  return (
    <div>
      <TopBar link="/registration/step2" show={true} currentStep={2} />
      <CheckoutPage />
    </div>
  );
}

export default page;
