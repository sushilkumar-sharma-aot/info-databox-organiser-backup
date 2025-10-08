"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import usePagination from "@mui/material/usePagination";
import { styled } from "@mui/material/styles";
import { useCustomRouter } from "@/hooks/useCustomRouter";

const List = styled("ul")({
  listStyle: "none",
  padding: 0,
  margin: 0,
  display: "flex",
  alignItems: "center",
  gap: "8px",
});

const PaginationButton = styled("button")<{
  selected?: boolean;
}>(({ selected }) => ({
  minWidth: 40,
  height: 40,
  padding: "0 12px",
  borderRadius: 8,
  border: selected ? "2px solid #1976d2" : "1px solid #d0d5dd",
  backgroundColor: selected ? "white" : "white",
  color: selected ? "#1976d2" : "#101828",
  fontWeight: selected ? 700 : 500,
  fontSize: "16px",
  cursor: "pointer",
  outline: "none",
  transition: "all 0.2s",
  "&:hover": {
    borderColor: "#1976d2",
  },
  "&:disabled": {
    opacity: 0.5,
    cursor: "not-allowed",
  },
}));

const ArrowButton = styled(PaginationButton)({
  fontSize: 20,
  padding: 0,
  width: 40,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

interface ServerPaginationProps {
  totalPages: number;
  currentPage: number;
}

const ServerPagination: React.FC<ServerPaginationProps> = ({
  totalPages,
  currentPage,
}) => {
  const router = useCustomRouter();
  const searchParams = useSearchParams();

  const { items } = usePagination({
    count: totalPages,
    page: currentPage,
  });

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());

    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", page.toString());
    }

    router.push(`?${params.toString()}`);
  };

  return (
    <nav className="my-5 mx-auto sm:mx-0">
      <List>
        {items.map(({ page, type, selected }, index) => {
          if (type === "start-ellipsis" || type === "end-ellipsis") {
            return (
              <li key={index}>
                <span style={{ padding: "0 8px", fontSize: 18 }}>…</span>
              </li>
            );
          }

          if (type === "page") {
            return (
              <li key={index}>
                <PaginationButton
                  selected={selected}
                  onClick={() => handlePageChange(page as number)}
                >
                  {page}
                </PaginationButton>
              </li>
            );
          }

          if (type === "previous" || type === "next") {
            const isPrev = type === "previous";
            const isDisabled =
              (isPrev && currentPage === 1) ||
              (!isPrev && currentPage === totalPages);

            return (
              <li key={index}>
                <ArrowButton
                  onClick={() =>
                    handlePageChange(isPrev ? currentPage - 1 : currentPage + 1)
                  }
                  disabled={isDisabled}
                >
                  {isPrev ? "‹" : "›"}
                </ArrowButton>
              </li>
            );
          }

          return null;
        })}
      </List>
    </nav>
  );
};

export default ServerPagination;
