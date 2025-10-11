import Loader from "@/components/loader";
import { Suspense } from "react";
import Footer from "@/components/footer";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Suspense fallback={<Loader />}>{children}</Suspense>
      <Footer />
    </div>
  );
};

export default Layout;
