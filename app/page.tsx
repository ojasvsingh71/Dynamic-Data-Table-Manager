'use client';

import { Container, Typography, Box, Paper } from '@mui/material';
import { DataTable } from '@/components/DataTable/DataTable';
import { Toolbar } from '@/components/Toolbar/Toolbar';
import TableChartIcon from '@mui/icons-material/TableChart';

export default function Home() {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <TableChartIcon sx={{ fontSize: 40, color: 'primary.main' }} />
        <Box>
          <Typography variant="h3" component="h1" fontWeight="bold">
            Dynamic Data Table Manager
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Manage your data with advanced sorting, filtering, and CSV operations
          </Typography>
        </Box>
      </Box>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Toolbar />
        <DataTable />
      </Paper>
    </Container>
  );
}
