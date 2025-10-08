import React from "react";
import MemberPage from "./components";

interface PageProps {
  searchParams: Record<string, string | string[]>;
}
function page({ searchParams }: PageProps) {
  const page = Number(searchParams.page || 1);
  const limit = Number(searchParams.limit || 10);
  return <MemberPage page={page} searchParams={searchParams} limit={limit} />;
}

export default page;
