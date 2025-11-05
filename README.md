# Dynamic Data Table Manager

A comprehensive data table management application built with Next.js 14, Redux Toolkit, and Material UI.

## Features

### Core Features
- **Sortable Table**: Click column headers to sort data in ascending/descending order
- **Global Search**: Search across all fields with real-time filtering
- **Client-Side Pagination**: Navigate through data with customizable rows per page (5, 10, 25, 50)
- **Dynamic Column Management**: Show/hide columns and add new custom columns
- **CSV Import/Export**: Import data from CSV files and export visible columns to CSV
- **Persistent State**: Column preferences are saved using Redux Persist

### Bonus Features
- **Inline Row Editing**: Double-click any row to edit fields inline with validation
- **Row Actions**: Edit and delete rows with confirmation dialogs
- **Theme Toggle**: Switch between light and dark modes
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Type-Safe**: Built with TypeScript for enhanced developer experience

## Tech Stack

- **Next.js 14** (App Router)
- **Redux Toolkit** for state management
- **Redux Persist** for persistent storage
- **Material UI v5+** for UI components
- **TypeScript** for type safety
- **PapaParse** for CSV parsing
- **FileSaver.js** for CSV export

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Managing Columns
1. Click the "Manage Columns" button in the toolbar
2. Use checkboxes to show/hide existing columns
3. Add new custom columns by providing an ID, Label, and Type
4. Changes are reflected immediately in the table

### Importing Data
1. Click "Import CSV" button
2. Select a CSV file with headers matching the column structure
3. The data will replace existing table data
4. Sample CSV format is available in `/public/sample-data.csv`

### Exporting Data
1. Click "Export CSV" button
2. Only visible columns will be exported
3. File is downloaded as `table-export-[date].csv`

### Editing Rows
1. Click the edit icon (pencil) on any row
2. Modify fields inline
3. Click save (checkmark) to apply changes or cancel (X) to discard

### Deleting Rows
1. Click the delete icon (trash) on any row
2. Confirm the deletion in the dialog

### Sorting & Searching
- Click any column header to sort by that column
- Use the search bar to filter rows across all fields
- Sorting and searching work together

## Project Structure

```
/app
  layout.tsx          # Root layout with providers
  page.tsx            # Main page component
/components
  /DataTable          # Main table component
  /Toolbar            # Search, import/export, theme toggle
  /ManageColumnsDialog # Column management modal
  /ConfirmDialog      # Confirmation dialog
  /providers          # Redux and Theme providers
/lib
  /store
    store.ts          # Redux store configuration
    /slices
      tableSlice.ts   # Table state management
      themeSlice.ts   # Theme state management
    hooks.ts          # Typed Redux hooks
```

## Default Data

The application comes pre-loaded with 12 sample employee records including:
- Name
- Email
- Age
- Role
- Department (initially hidden)
- Location (initially hidden)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
