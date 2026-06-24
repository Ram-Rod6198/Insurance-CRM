import React, { useState, useMemo, useEffect } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from '@tanstack/react-table';
import '../styles/ReactTable.css';

export function ResizableClientTable({ clients = [], allClients = [], selectedClients, onSelectClient, onSelectAll }) {
    const [sorting, setSorting] = useState([]);
    const [globalFilter, setGlobalFilter] = useState('');
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 10,
    });
    const [isResizing, setIsResizing] = useState(false);

    // Column definitions for React Table
    const columns = useMemo(() => [
        {
            id: 'select',
            header: ({ table }) => (
                <input
                    type="checkbox"
                    className="select-checkbox"
                    checked={table.getIsAllPageRowsSelected()}
                    ref={input => {
                        if (input) input.indeterminate = table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected();
                    }}
                    onChange={table.getToggleAllPageRowsSelectedHandler()}
                    aria-label="Select All Clients"
                />
            ),
            cell: ({ row }) => (
                <input
                    type="checkbox"
                    className="select-checkbox"
                    checked={row.getIsSelected()}
                    onChange={row.getToggleSelectedHandler()}
                    aria-label={`Select ${row.original.firstName} ${row.original.lastName}`}
                />
            ),
            size: 50,
            enableSorting: false,
            enableResizing: false,
        },
        {
            accessorKey: 'firstName',
            header: 'First Name',
            size: 120,
        },
        {
            accessorKey: 'lastName',
            header: 'Last Name', 
            size: 120,
        },
        {
            accessorKey: 'email',
            header: 'Email',
            size: 200,
        },
        {
            accessorKey: 'phone',
            header: 'Phone Number',
            size: 140,
        },
        {
            accessorKey: 'medicareA',
            header: 'Medicare A #',
            size: 120,
        },
        {
            accessorKey: 'medicareB',
            header: 'Medicare B #',
            size: 120,
        },
        {
            accessorKey: 'age',
            header: 'Age',
            size: 80,
        },
        {
            accessorKey: 'status',
            header: 'Status',
            size: 100,
        },
        {
            accessorKey: 'clientType',
            header: 'Client Type',
            size: 120,
        },
        {
            accessorKey: 'insurancePlan',
            header: 'Insurance Plan',
            size: 140,
        },
    ], []);

    // Map clients to include original indices for selection
    const tableData = useMemo(() => {
        return clients.map(client => {
            const originalIndex = allClients.findIndex(c => c === client);
            return {
                ...client,
                originalIndex
            };
        });
    }, [clients, allClients]);

    const table = useReactTable({
        data: tableData,
        columns,
        state: {
            sorting,
            globalFilter,
            pagination,
            rowSelection: selectedClients.reduce((acc, index) => {
                const rowIndex = tableData.findIndex(client => client.originalIndex === index);
                if (rowIndex !== -1) acc[rowIndex] = true;
                return acc;
            }, {}),
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        onPaginationChange: setPagination,
        onRowSelectionChange: (updater) => {
            const newSelection = typeof updater === 'function' ? 
                updater(table.getState().rowSelection) : updater;
            
            // Convert row selection back to original indices
            const selectedOriginalIndices = Object.keys(newSelection)
                .filter(key => newSelection[key])
                .map(key => tableData[parseInt(key)]?.originalIndex)
                .filter(index => index !== undefined);
            
            // Update parent component selection
            if (selectedOriginalIndices.length === 0) {
                onSelectAll(false);
            } else {
                // Update selection to match the new selection
                const currentSelected = new Set(selectedClients);
                const newSelected = new Set(selectedOriginalIndices);
                
                // Find added and removed selections
                const added = [...newSelected].filter(x => !currentSelected.has(x));
                const removed = [...currentSelected].filter(x => !newSelected.has(x));
                
                // Apply changes
                added.forEach(index => onSelectClient(index, true));
                removed.forEach(index => onSelectClient(index, false));
            }
        },
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        enableRowSelection: true,
        enableMultiRowSelection: true,
        enableColumnResizing: true,
        columnResizeMode: 'onChange',
    });
    
    // Add global mouse up listener to reset resizing state
    useEffect(() => {
        const handleGlobalMouseUp = () => {
            setIsResizing(false);
        };
        
        document.addEventListener('mouseup', handleGlobalMouseUp);
        document.addEventListener('touchend', handleGlobalMouseUp);
        
        return () => {
            document.removeEventListener('mouseup', handleGlobalMouseUp);
            document.removeEventListener('touchend', handleGlobalMouseUp);
        };
    }, []);

    return (
        <section className="clientBox" role="table" aria-label="Client Table">
            <div className="react-table-container">
                {/* Global Filter */}
                <div className="global-filter-container">
                    <input
                        type="text"
                        value={globalFilter ?? ''}
                        onChange={e => setGlobalFilter(e.target.value)}
                        placeholder="Search all columns..."
                        className="global-filter-input"
                    />
                </div>

                {/* Table */}
                <div className="table-scroll-container">
                    <table className="react-table">
                        <thead>
                            {table.getHeaderGroups().map(headerGroup => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map(header => (
                                        <th
                                            key={header.id}
                                            className={`table-header-dynamic ${header.column.getCanSort() ? 'sortable' : ''} ${
                                                header.column.getIsSorted() ? 'sorted' : ''
                                            }`}
                                            style={{ '--header-width': `${header.getSize()}px` }}
                                            onClick={(e) => {
                                                // Prevent sorting if we're resizing or if the click is on the resizer
                                                if (isResizing || e.target.classList.contains('resizer')) {
                                                    return;
                                                }
                                                header.column.getToggleSortingHandler()(e);
                                            }}
                                        >
                                            {header.isPlaceholder ? null : (
                                                <div>
                                                    {flexRender(
                                                        header.column.columnDef.header,
                                                        header.getContext()
                                                    )}
                                                    {header.column.getCanSort() && (
                                                        <span className="sort-indicator">
                                                            {{
                                                                asc: ' ↑',
                                                                desc: ' ↓',
                                                            }[header.column.getIsSorted()] ?? ' ↕'}
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                            {header.column.getCanResize() && (
                                                <div
                                                    onMouseDown={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        setIsResizing(true);
                                                        header.getResizeHandler()(e);
                                                    }}
                                                    onMouseUp={() => setIsResizing(false)}
                                                    onTouchStart={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        setIsResizing(true);
                                                        header.getResizeHandler()(e);
                                                    }}
                                                    onTouchEnd={() => setIsResizing(false)}
                                                    className={`resizer ${
                                                        header.column.getIsResizing() ? 'isResizing' : ''
                                                    }`}
                                                />
                                            )}
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>
                        <tbody>
                            {table.getRowModel().rows.map(row => (
                                <tr key={row.id}>
                                    {row.getVisibleCells().map(cell => (
                                        <td key={cell.id} className="table-cell-dynamic" style={{ '--cell-width': `${cell.column.getSize()}px` }}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="pagination-container">
                    <div className="pagination-info">
                        Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
                        {Math.min(
                            (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                            table.getFilteredRowModel().rows.length
                        )}{' '}
                        of {table.getFilteredRowModel().rows.length} entries
                    </div>
                    
                    <div className="pagination-controls">
                        <button
                            className="pagination-button"
                            onClick={() => table.setPageIndex(0)}
                            disabled={!table.getCanPreviousPage()}
                        >
                            {'<<'}
                        </button>
                        <button
                            className="pagination-button"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            {'<'}
                        </button>
                        <span className="pagination-info">
                            Page{' '}
                            <strong>
                                {table.getState().pagination.pageIndex + 1} of{' '}
                                {table.getPageCount()}
                            </strong>
                        </span>
                        <button
                            className="pagination-button"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            {'>'}
                        </button>
                        <button
                            className="pagination-button"
                            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                            disabled={!table.getCanNextPage()}
                        >
                            {'>>'}
                        </button>
                        
                        <select
                            className="page-size-select"
                            value={table.getState().pagination.pageSize}
                            onChange={e => {
                                table.setPageSize(Number(e.target.value));
                            }}
                        >
                            {[5, 10, 20, 30, 50].map(pageSize => (
                                <option key={pageSize} value={pageSize}>
                                    Show {pageSize}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </section>
    );
}
