'use client';

import { useState, useRef } from 'react';
import {
  Box,
  TextField,
  Button,
  IconButton,
  Tooltip,
  Stack,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ViewColumnIcon from '@mui/icons-material/ViewColumn';
import UploadIcon from '@mui/icons-material/Upload';
import DownloadIcon from '@mui/icons-material/Download';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks';
import { setSearchQuery, setRows } from '@/lib/store/slices/tableSlice';
import { toggleTheme } from '@/lib/store/slices/themeSlice';
import { ManageColumnsDialog } from '../ManageColumnsDialog/ManageColumnsDialog';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import type { TableRow } from '@/lib/store/slices/tableSlice';

export function Toolbar() {
  const dispatch = useAppDispatch();
  const { searchQuery, rows, columns } = useAppSelector((state) => state.table);
  const themeMode = useAppSelector((state) => state.theme.mode);
  const [columnsDialogOpen, setColumnsDialogOpen] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(event.target.value));
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    Papa.parse<TableRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          setImportError(`CSV parsing errors: ${results.errors.map((e) => e.message).join(', ')}`);
          return;
        }

        const importedRows: TableRow[] = results.data.map((row, index) => ({
          id: `imported-${Date.now()}-${index}`,
          name: row.name || '',
          email: row.email || '',
          age: typeof row.age === 'number' ? row.age : parseInt(String(row.age)) || 0,
          role: row.role || '',
          department: row.department,
          location: row.location,
        }));

        dispatch(setRows(importedRows));
        setImportError(null);
      },
      error: (error) => {
        setImportError(`Failed to parse CSV: ${error.message}`);
      },
    });

    event.target.value = '';
  };

  const handleExport = () => {
    const visibleColumns = columns.filter((col) => col.visible);
    const exportData = rows.map((row) => {
      const exportRow: Record<string, string | number | undefined> = {};
      visibleColumns.forEach((col) => {
        exportRow[col.label] = row[col.id];
      });
      return exportRow;
    });

    const csv = Papa.unparse(exportData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, `table-export-${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
          <TextField
            size="small"
            placeholder="Search all fields..."
            value={searchQuery}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />,
            }}
            sx={{ flexGrow: 1, minWidth: 200 }}
          />
          <Button
            variant="outlined"
            startIcon={<ViewColumnIcon />}
            onClick={() => setColumnsDialogOpen(true)}
          >
            Manage Columns
          </Button>
          <Button variant="outlined" startIcon={<UploadIcon />} onClick={handleImportClick}>
            Import CSV
          </Button>
          <Button variant="outlined" startIcon={<DownloadIcon />} onClick={handleExport}>
            Export CSV
          </Button>
          <Tooltip title={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} mode`}>
            <IconButton onClick={() => dispatch(toggleTheme())} color="inherit">
              {themeMode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
        </Stack>
        {importError && (
          <Box sx={{ mt: 1, color: 'error.main', fontSize: '0.875rem' }}>{importError}</Box>
        )}
      </Box>

      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      <ManageColumnsDialog open={columnsDialogOpen} onClose={() => setColumnsDialogOpen(false)} />
    </>
  );
}
