'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControlLabel,
  Checkbox,
  TextField,
  Box,
  List,
  ListItem,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks';
import { toggleColumnVisibility, addColumn } from '@/lib/store/slices/tableSlice';
import type { ColumnConfig } from '@/lib/store/slices/tableSlice';

interface ManageColumnsDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ManageColumnsDialog({ open, onClose }: ManageColumnsDialogProps) {
  const dispatch = useAppDispatch();
  const columns = useAppSelector((state) => state.table.columns);
  const [newColumnId, setNewColumnId] = useState('');
  const [newColumnLabel, setNewColumnLabel] = useState('');
  const [newColumnType, setNewColumnType] = useState<'text' | 'number'>('text');

  const handleToggle = (columnId: string) => {
    dispatch(toggleColumnVisibility(columnId));
  };

  const handleAddColumn = () => {
    if (!newColumnId || !newColumnLabel) return;

    const columnExists = columns.some((col) => col.id === newColumnId);
    if (columnExists) {
      alert('Column ID already exists!');
      return;
    }

    const newColumn: ColumnConfig = {
      id: newColumnId,
      label: newColumnLabel,
      visible: true,
      type: newColumnType,
    };

    dispatch(addColumn(newColumn));
    setNewColumnId('');
    setNewColumnLabel('');
    setNewColumnType('text');
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent dividers>
        <Box sx={{ mb: 3 }}>
          <h3 style={{ marginTop: 0 }}>Visible Columns</h3>
          <List>
            {columns.map((column) => (
              <ListItem key={column.id} disablePadding>
                <FormControlLabel
                  control={
                    <Checkbox checked={column.visible} onChange={() => handleToggle(column.id)} />
                  }
                  label={column.label}
                />
              </ListItem>
            ))}
          </List>
        </Box>

        <Box>
          <h3>Add New Column</h3>
          <Stack spacing={2}>
            <TextField
              label="Column ID"
              size="small"
              value={newColumnId}
              onChange={(e) => setNewColumnId(e.target.value.toLowerCase().replace(/\s+/g, '_'))}
              placeholder="e.g., department"
              fullWidth
            />
            <TextField
              label="Column Label"
              size="small"
              value={newColumnLabel}
              onChange={(e) => setNewColumnLabel(e.target.value)}
              placeholder="e.g., Department"
              fullWidth
            />
            <FormControl size="small" fullWidth>
              <InputLabel>Type</InputLabel>
              <Select value={newColumnType} onChange={(e) => setNewColumnType(e.target.value as 'text' | 'number')} label="Type">
                <MenuItem value="text">Text</MenuItem>
                <MenuItem value="number">Number</MenuItem>
              </Select>
            </FormControl>
            <Button variant="contained" onClick={handleAddColumn} disabled={!newColumnId || !newColumnLabel}>
              Add Column
            </Button>
          </Stack>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
