import React from "react";
import BillingPage from "./components";

interface PageProps {
  searchParams: Record<string, string | string[]>;
}
function page({ searchParams }: PageProps) {
  const page = Number(searchParams.page || 1);
  const limit = Number(searchParams.limit || 10);
  return <BillingPage page={page} searchParams={searchParams} limit={limit} />;
}

export default page;
