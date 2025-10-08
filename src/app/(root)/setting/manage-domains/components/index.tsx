"use client";
import dynamic from "next/dynamic";
import ManageDomains from "./manage-domains";
import Loader from "@/components/loader";
import domainResult from "../domain.json";

const DomainList = dynamic(() => import("./list"), {
  loading: () => <Loader />,
});

function ManageDomainsPage() {
  const page = 1;
  const limit = 10;

  // dummy domains data for example
  // const domainResult = [
  //   { id: 1, domain: "sushil.com", status: "verified" },
  //   { id: 2, domain: "example.org", status: "unverified" }
  // ];

  return (
    <>
      <ManageDomains />

      {domainResult.length > 0 && (
        <DomainList
          result={domainResult}
          resultCount={domainResult.length}
          page={page}
          // searchParams={searchParams}
          limit={limit}
        />
      )}
    </>
  );
}

export default ManageDomainsPage;
