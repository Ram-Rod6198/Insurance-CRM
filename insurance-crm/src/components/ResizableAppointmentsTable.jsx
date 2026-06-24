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

export function ResizableAppointmentsTable({ appointments = [], selectedAppointments, onSelectAppointment, onSelectAll }) {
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
                    aria-label="Select All Appointments"
                />
            ),
            cell: ({ row }) => (
                <input
                    type="checkbox"
                    className="select-checkbox"
                    checked={row.getIsSelected()}
                    onChange={row.getToggleSelectedHandler()}
                    aria-label={`Select ${row.original.clientName}`}
                />
            ),
            size: 50,
            enableSorting: false,
            enableResizing: false,
        },
        {
            accessorKey: 'clientName',
            header: 'Client Name',
            size: 150,
        },
        {
            accessorKey: 'purpose',
            header: 'Purpose',
            size: 150,
        },
        {
            accessorKey: 'date',
            header: 'Date',
            size: 120,
        },
        {
            accessorKey: 'time',
            header: 'Time',
            size: 100,
        },
        {
            accessorKey: 'email',
            header: 'Email',
            size: 200,
        },
        {
            accessorKey: 'phone',
            header: 'Phone Number',
            size: 150,
        },
    ], []);

    const table = useReactTable({
        data: appointments,
        columns,
        state: {
            sorting,
            globalFilter,
            pagination,
            rowSelection: selectedAppointments.reduce((acc, id) => {
                const rowIndex = appointments.findIndex(appointment => appointment.id === id);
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
            
            // Convert row selection to appointment IDs
            const selectedIds = Object.keys(newSelection)
                .filter(key => newSelection[key])
                .map(key => appointments[parseInt(key)]?.id)
                .filter(id => id !== undefined);
            
            // Get the current selected IDs for comparison
            const currentSelected = new Set(selectedAppointments);
            const newSelected = new Set(selectedIds);
            
            // Find added and removed selections
            const added = [...newSelected].filter(id => !currentSelected.has(id));
            const removed = [...currentSelected].filter(id => !newSelected.has(id));
            
            // Apply individual changes first
            added.forEach(id => onSelectAppointment && onSelectAppointment(id, true));
            removed.forEach(id => onSelectAppointment && onSelectAppointment(id, false));
            
            // Handle select all/none only if it's a bulk operation
            if (selectedIds.length === 0 && selectedAppointments.length > 0) {
                // All deselected
                onSelectAll && onSelectAll(false);
            } else if (selectedIds.length === appointments.length && selectedAppointments.length < appointments.length) {
                // All selected
                onSelectAll && onSelectAll(true);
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
        <section className="clientBox appointments" role="table" aria-label="Appointments Table">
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
