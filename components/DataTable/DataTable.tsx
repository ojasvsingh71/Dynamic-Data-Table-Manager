'use client';

import { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Paper,
  IconButton,
  TextField,
  Box,
  Tooltip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { setPage, setRowsPerPage, setSorting, updateRow, deleteRow } from '@/lib/store/slices/tableSlice';
import { ConfirmDialog } from '../ConfirmDialog/ConfirmDialog';
import type { TableRow as TableRowType } from '@/lib/store/slices/tableSlice';

export function DataTable() {
  const dispatch = useAppDispatch();
  const { rows, columns, searchQuery, sortColumn, sortDirection, page, rowsPerPage } = useAppSelector(
    (state) => state.table
  );

  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editingData, setEditingData] = useState<TableRowType | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<string | null>(null);

  const visibleColumns = columns.filter((col) => col.visible);

  const filteredAndSortedRows = useMemo(() => {
    let filtered = rows.filter((row) => {
      if (!searchQuery) return true;
      return Object.values(row).some((value) =>
        String(value).toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

    if (sortColumn) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = a[sortColumn];
        const bValue = b[sortColumn];

        if (aValue === undefined || bValue === undefined) return 0;

        let comparison = 0;
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          comparison = aValue - bValue;
        } else {
          comparison = String(aValue).localeCompare(String(bValue));
        }

        return sortDirection === 'asc' ? comparison : -comparison;
      });
    }

    return filtered;
  }, [rows, searchQuery, sortColumn, sortDirection]);

  const paginatedRows = useMemo(() => {
    return filteredAndSortedRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredAndSortedRows, page, rowsPerPage]);

  const handleSort = (columnId: string) => {
    const isAsc = sortColumn === columnId && sortDirection === 'asc';
    dispatch(setSorting({ column: columnId, direction: isAsc ? 'desc' : 'asc' }));
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    dispatch(setPage(newPage));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setRowsPerPage(parseInt(event.target.value, 10)));
  };

  const handleEdit = (row: TableRowType) => {
    setEditingRowId(row.id);
    setEditingData({ ...row });
  };

  const handleSave = () => {
    if (editingData) {
      dispatch(updateRow(editingData));
      setEditingRowId(null);
      setEditingData(null);
    }
  };

  const handleCancel = () => {
    setEditingRowId(null);
    setEditingData(null);
  };

  const handleDeleteClick = (rowId: string) => {
    setRowToDelete(rowId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (rowToDelete) {
      dispatch(deleteRow(rowToDelete));
      setRowToDelete(null);
    }
    setDeleteDialogOpen(false);
  };

  const handleDeleteCancel = () => {
    setRowToDelete(null);
    setDeleteDialogOpen(false);
  };

  const handleEditFieldChange = (columnId: string, value: string) => {
    if (!editingData) return;

    const column = columns.find((col) => col.id === columnId);
    const parsedValue = column?.type === 'number' ? parseFloat(value) || 0 : value;

    setEditingData({
      ...editingData,
      [columnId]: parsedValue,
    });
  };

  return (
    <>
      <TableContainer component={Paper} sx={{ maxHeight: '70vh' }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {visibleColumns.map((column) => (
                <TableCell key={column.id}>
                  <TableSortLabel
                    active={sortColumn === column.id}
                    direction={sortColumn === column.id ? sortDirection : 'asc'}
                    onClick={() => handleSort(column.id)}
                  >
                    {column.label}
                  </TableSortLabel>
                </TableCell>
              ))}
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRows.map((row) => {
              const isEditing = editingRowId === row.id;
              const displayRow = isEditing ? editingData! : row;

              return (
                <TableRow key={row.id} hover>
                  {visibleColumns.map((column) => (
                    <TableCell key={column.id}>
                      {isEditing ? (
                        <TextField
                          size="small"
                          type={column.type === 'number' ? 'number' : 'text'}
                          value={displayRow[column.id] || ''}
                          onChange={(e) => handleEditFieldChange(column.id, e.target.value)}
                          fullWidth
                        />
                      ) : (
                        displayRow[column.id]
                      )}
                    </TableCell>
                  ))}
                  <TableCell align="right">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                      {isEditing ? (
                        <>
                          <Tooltip title="Save">
                            <IconButton size="small" color="primary" onClick={handleSave}>
                              <SaveIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Cancel">
                            <IconButton size="small" color="default" onClick={handleCancel}>
                              <CancelIcon />
                            </IconButton>
                          </Tooltip>
                        </>
                      ) : (
                        <>
                          <Tooltip title="Edit">
                            <IconButton size="small" color="primary" onClick={() => handleEdit(row)}>
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton size="small" color="error" onClick={() => handleDeleteClick(row.id)}>
                              <DeleteIcon />
                            </IconButton>
                          </Tooltip>
                        </>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={filteredAndSortedRows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Row"
        message="Are you sure you want to delete this row? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </>
  );
}
