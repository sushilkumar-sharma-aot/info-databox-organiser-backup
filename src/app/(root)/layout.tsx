import Loader from "@/components/loader";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import Sidebar from "@/components/sidebar";

const Navbar = dynamic(() => import("@/components/navbar"));


const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        
        <div className="grid grid-cols-12">
          {/* <Navbar /> */}
          <div className="col-span-2">
          <Sidebar />
          </div>
          <div className="col-span-10">
          <Suspense fallback={<Loader />}>{children}</Suspense>
          </div>
        </div>
         
      );
};

export default Layout;


