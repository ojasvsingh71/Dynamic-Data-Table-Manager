import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface TableRow {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  department?: string;
  location?: string;
  [key: string]: string | number | undefined;
}

export interface ColumnConfig {
  id: string;
  label: string;
  visible: boolean;
  type: 'text' | 'number';
}

interface TableState {
  rows: TableRow[];
  columns: ColumnConfig[];
  searchQuery: string;
  sortColumn: string | null;
  sortDirection: 'asc' | 'desc';
  page: number;
  rowsPerPage: number;
  editingRows: Set<string>;
}

const initialColumns: ColumnConfig[] = [
  { id: 'name', label: 'Name', visible: true, type: 'text' },
  { id: 'email', label: 'Email', visible: true, type: 'text' },
  { id: 'age', label: 'Age', visible: true, type: 'number' },
  { id: 'role', label: 'Role', visible: true, type: 'text' },
  { id: 'department', label: 'Department', visible: false, type: 'text' },
  { id: 'location', label: 'Location', visible: false, type: 'text' },
];

const initialRows: TableRow[] = [
  { id: '1', name: 'Arjun Mehta', email: 'arjun.mehta@example.com', age: 29, role: 'Developer', department: 'Engineering', location: 'Bengaluru' },
  { id: '2', name: 'Priya Sharma', email: 'priya.sharma@example.com', age: 27, role: 'Designer', department: 'Design', location: 'Mumbai' },
  { id: '3', name: 'Ravi Patel', email: 'ravi.patel@example.com', age: 35, role: 'Manager', department: 'Operations', location: 'Ahmedabad' },
  { id: '4', name: 'Sneha Iyer', email: 'sneha.iyer@example.com', age: 31, role: 'Developer', department: 'Engineering', location: 'Chennai' },
  { id: '5', name: 'Vikram Nair', email: 'vikram.nair@example.com', age: 30, role: 'Analyst', department: 'Finance', location: 'Kochi' },
  { id: '6', name: 'Aditi Singh', email: 'aditi.singh@example.com', age: 26, role: 'Designer', department: 'Design', location: 'Delhi' },
  { id: '7', name: 'Rohit Verma', email: 'rohit.verma@example.com', age: 28, role: 'Developer', department: 'Engineering', location: 'Pune' },
  { id: '8', name: 'Neha Reddy', email: 'neha.reddy@example.com', age: 33, role: 'Manager', department: 'HR', location: 'Hyderabad' },
  { id: '9', name: 'Siddharth Das', email: 'siddharth.das@example.com', age: 36, role: 'Analyst', department: 'Finance', location: 'Kolkata' },
  { id: '10', name: 'Ananya Kapoor', email: 'ananya.kapoor@example.com', age: 25, role: 'Designer', department: 'Design', location: 'Jaipur' },
  { id: '11', name: 'Manish Kumar', email: 'manish.kumar@example.com', age: 32, role: 'Developer', department: 'Engineering', location: 'Gurugram' },
  { id: '12', name: 'Pooja Joshi', email: 'pooja.joshi@example.com', age: 34, role: 'Manager', department: 'Operations', location: 'Noida' },
];

const initialState: TableState = {
  rows: initialRows,
  columns: initialColumns,
  searchQuery: '',
  sortColumn: null,
  sortDirection: 'asc',
  page: 0,
  rowsPerPage: 10,
  editingRows: new Set(),
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setRows: (state, action: PayloadAction<TableRow[]>) => {
      state.rows = action.payload;
    },
    addRow: (state, action: PayloadAction<TableRow>) => {
      state.rows.push(action.payload);
    },
    updateRow: (state, action: PayloadAction<TableRow>) => {
      const index = state.rows.findIndex((row) => row.id === action.payload.id);
      if (index !== -1) {
        state.rows[index] = action.payload;
      }
    },
    deleteRow: (state, action: PayloadAction<string>) => {
      state.rows = state.rows.filter((row) => row.id !== action.payload);
    },
    toggleColumnVisibility: (state, action: PayloadAction<string>) => {
      const column = state.columns.find((col) => col.id === action.payload);
      if (column) {
        column.visible = !column.visible;
      }
    },
    addColumn: (state, action: PayloadAction<ColumnConfig>) => {
      state.columns.push(action.payload);
    },
    reorderColumns: (state, action: PayloadAction<ColumnConfig[]>) => {
      state.columns = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.page = 0;
    },
    setSorting: (state, action: PayloadAction<{ column: string; direction: 'asc' | 'desc' }>) => {
      state.sortColumn = action.payload.column;
      state.sortDirection = action.payload.direction;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setRowsPerPage: (state, action: PayloadAction<number>) => {
      state.rowsPerPage = action.payload;
      state.page = 0;
    },
  },
});

export const {
  setRows,
  addRow,
  updateRow,
  deleteRow,
  toggleColumnVisibility,
  addColumn,
  reorderColumns,
  setSearchQuery,
  setSorting,
  setPage,
  setRowsPerPage,
} = tableSlice.actions;

export default tableSlice.reducer;
