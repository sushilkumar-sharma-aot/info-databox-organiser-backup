import React from "react";
import MemberPage from "./components";

interface PageProps {
  searchParams: Promise<Record<string, string | string[]>>;
}
async function page({ searchParams }: PageProps) {
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams.page || 1);
  const limit = Number(resolvedSearchParams.limit || 10);
  return <MemberPage page={page} searchParams={resolvedSearchParams} limit={limit} />;
}

export default page;
