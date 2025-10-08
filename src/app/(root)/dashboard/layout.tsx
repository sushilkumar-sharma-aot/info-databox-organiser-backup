import Loader from "@/components/loader";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import Sidebar from "@/components/sidebar";

const Navbar = dynamic(() => import("@/components/navbar"));

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div >
      
      <div>
      <Suspense fallback={<Loader />}>{children}</Suspense>
      </div>
    </div>
  );
};

export default Layout;
