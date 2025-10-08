'use client';

import * as React from 'react';
import usePagination from '@mui/material/usePagination';
import { styled } from '@mui/material/styles';

interface PaginationProps {
  count: number;
  page: number;
  onChange: (event: React.MouseEvent<HTMLButtonElement>, page: number) => void;
}

const List = styled('ul')({
  listStyle: 'none',
  padding: 0,
  margin: 0,
  display: 'flex',
  gap: '8px',
  justifyContent: 'center',
  marginTop: '1rem',
});

const PaginationButton = styled('button')<{
  selected?: boolean;
}>(({ selected }) => ({
  border: '1px solid #ccc',
  padding: '6px 12px',
  borderRadius: '8px',
  backgroundColor: selected ? '#1976d2' : '#fff',
  color: selected ? '#fff' : '#000',
  fontWeight: selected ? 600 : 400,
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: selected ? '#1565c0' : '#f0f0f0',
  },
}));

const Pagination = ({ count, page, onChange }: PaginationProps) => {
  const { items } = usePagination({ count, page });

  return (
    <nav>
      <List>
        {items.map(({ page: itemPage, type, selected, ...item }, index) => {
          let children: React.ReactNode = null;

          if (type === 'start-ellipsis' || type === 'end-ellipsis') {
            children = <span>…</span>;
          } else {
            children = (
              <PaginationButton
                {...item}
                selected={selected}
                onClick={(e) => onChange(e, itemPage as number)}
              >
                {type === 'page' ? itemPage : type}
              </PaginationButton>
            );
          }

          return <li key={index}>{children}</li>;
        })}
      </List>
    </nav>
  );
};

export default Pagination;
