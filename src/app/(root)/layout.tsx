import Loader from "@/components/loader";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import Sidebar from "@/components/sidebar";

const Navbar = dynamic(() => import("@/components/navbar"));

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="grid grid-cols-12">
      {/* <Navbar /> */}
      <div className="col-span-2 fixed sm:static z-50">
        <Sidebar />
      </div>
      <div className="md:col-span-10 col-span-12">
        <Suspense fallback={<Loader />}>{children}</Suspense>
      </div>
    </div>
  );
};

export default Layout;
