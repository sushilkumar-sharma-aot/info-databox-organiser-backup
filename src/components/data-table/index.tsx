'use client'

import * as React from 'react'
import { Box, TablePagination, Toolbar, Typography, CircularProgress } from '@mui/material'
import { useRouter, useSearchParams } from 'next/navigation'
import tableStyles from '@/@core/styles/table.module.css'

export type Order = 'ASC' | 'DESC'

export interface HeadCell<T> {
  id: keyof T | string
  label: string
  numeric?: boolean
  disablePadding?: boolean
}

interface DataTableProps<T> {
  rows: T[]
  headCells: HeadCell<T>[]
  rowKey: keyof T | string
  title?: string
  total: number
  page: number
  rowsPerPage: number
  rowsPerPageOptions?: number[]
  children: React.ReactNode
  isLoading: boolean
}

export default function DataTable<T>({
  headCells,
  title,
  total,
  page,
  rowsPerPage,
  rowsPerPageOptions = [5, 10, 25],
  children,
  isLoading
}: DataTableProps<T>) {
  const [order, setOrder] = React.useState<Order>('DESC')
  const [orderBy, setOrderBy] = React.useState<string>('id')
  const [loading, setLoading] = React.useState(false)

  const searchParams = useSearchParams()
  const router = useRouter()

  const handleRequestSort = (property: keyof T | string) => {
    if (property !== 'id') return

    const isAsc = orderBy === property && order === 'ASC'
    const newOrder: Order = isAsc ? 'DESC' : 'ASC'

    setOrder(newOrder)
    setOrderBy(property as string)

    const params = new URLSearchParams(searchParams.toString())
    params.set('sortOrder', newOrder)

    setLoading(true)
    router.push(`?${params.toString()}`)
  }

  const handlePageChange = (event: unknown, newPage: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', String(newPage + 1))

    setLoading(true)
    router.push(`?${params.toString()}`)
  }

  const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newLimit = parseInt(event.target.value, 10)
    const params = new URLSearchParams(searchParams.toString())
    params.set('limit', String(newLimit))
    params.set('page', '1')

    setLoading(true)
    router.push(`?${params.toString()}`)
  }

  // Auto-stop loading when searchParams (or page data) changes
  React.useEffect(() => {
    setLoading(false)
  }, [searchParams.toString()])

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ width: '100%', mb: 2 }}>
        {title && (
          <Toolbar>
            <Typography variant='h6' component='div'>
              {title}
            </Typography>
          </Toolbar>
        )}

        <div className='relative overflow-x-auto'>
          {/* Loading Overlay */}
          {(loading || isLoading) && (
            <Box className='absolute top-0 left-0 w-full h-full bg-white bg-opacity-60 flex justify-center items-center z-10'>
              <CircularProgress size={32} />
            </Box>
          )}

          <table className={tableStyles.table}>
            <thead>
              <tr>
                {headCells.map(cell => (
                  <th key={String(cell.id)}>
                    <div className='flex items-center'>
                      <span className='text-start w-full'>
                        {cell.label}
                        {cell.id === 'id' && (
                          <span className='ml-2 cursor-pointer' onClick={() => handleRequestSort(cell.id)}>
                            {orderBy === cell.id ? (
                              <span className='text-xs'>({order === 'ASC' ? '↑' : '↓'})</span>
                            ) : (
                              <span className='text-xs text-gray-400'>⇅</span>
                            )}
                          </span>
                        )}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {children}
          </table>
        </div>

        <TablePagination
          rowsPerPageOptions={rowsPerPageOptions}
          component='div'
          count={total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
        />
      </Box>
    </Box>
  )
}
