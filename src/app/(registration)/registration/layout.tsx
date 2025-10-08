import Loader from "@/components/loader";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import Footer from "@/components/footer";
import TopBar from "./components/top-sidebar";
const Navbar = dynamic(() => import("@/components/navbar"));

const Layout = ({
  children,
  currentStep,
}: {
  children: React.ReactNode;
  currentStep: number;
}) => {
  return (
    <div>
      <Suspense fallback={<Loader />}>{children}</Suspense>
      <Footer />
    </div>
  );
};

export default Layout;
