import Loader from "@/components/loader";
import { Suspense } from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <div>
        <Suspense fallback={<Loader />}>{children}</Suspense>
      </div>
    </div>
  );
};

export default Layout;
