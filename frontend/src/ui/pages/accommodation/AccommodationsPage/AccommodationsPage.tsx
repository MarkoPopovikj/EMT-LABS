import {
  Box,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccommodations } from '../../../../hooks/useAccommodations';
import { AccommodationState } from '../../../../api/types/enums';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';

export default function AccommodationsPage() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const navigate = useNavigate();
  const { data, loading, error } = useAccommodations(page, rowsPerPage);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Accommodations
      </Typography>

      {error && <ErrorAlert message={error} />}
      {loading && !data ? (
        <LoadingSpinner />
      ) : (
        <Paper>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>State</TableCell>
                  <TableCell align="right">Rooms</TableCell>
                  <TableCell align="right">Host</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data?.content.map((a) => (
                  <TableRow
                    hover
                    key={a.id}
                    onClick={() => navigate(`/accommodations/${a.id}`)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell>{a.name}</TableCell>
                    <TableCell>{a.accommodationCategory}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={a.accommodationState}
                        color={a.accommodationState === AccommodationState.AVAILABLE ? 'success' : 'default'}
                      />
                    </TableCell>
                    <TableCell align="right">{a.numRooms}</TableCell>
                    <TableCell align="right">#{a.hostId}</TableCell>
                  </TableRow>
                ))}
                {data && data.content.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      No accommodations found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={data?.totalElements ?? 0}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25, 50]}
          />
        </Paper>
      )}
    </Box>
  );
}
