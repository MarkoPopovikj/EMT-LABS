import {
  Box,
  Button,
  Chip,
  IconButton,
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
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccommodations } from '../../../../hooks/useAccommodations';
import { useAuth } from '../../../../hooks/useAuth';
import { AccommodationState, Role } from '../../../../api/types/enums';
import type { CreateAccommodationDto } from '../../../../api/types/accommodation';
import type { Accommodation } from '../../../../api/types/accommodation';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';
import AccommodationFormDialog from '../../../components/accommodation/AccommodationFormDialog/AccommodationFormDialog';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';

export default function AccommodationsPage() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const navigate = useNavigate();
  const { data, loading, error, create, update, remove } = useAccommodations(page, rowsPerPage);
  const { user } = useAuth();
  const isAdmin = user?.role === Role.ADMINISTRATOR;

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Accommodation | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Accommodation | null>(null);

  const handleCreate = async (dto: CreateAccommodationDto) => {
    await create(dto);
  };

  const handleEdit = (a: Accommodation, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditTarget(a);
  };

  const handleUpdate = async (dto: CreateAccommodationDto) => {
    if (editTarget) await update(editTarget.id, dto);
    setEditTarget(null);
  };

  const handleDeleteConfirm = async () => {
    if (deleteTarget) await remove(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h4">Accommodations</Typography>
        {isAdmin && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setFormOpen(true)}>
            Add
          </Button>
        )}
      </Box>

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
                  {isAdmin && <TableCell align="right">Actions</TableCell>}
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
                        color={a.accommodationState === AccommodationState.GOOD ? 'success' : 'default'}
                      />
                    </TableCell>
                    <TableCell align="right">{a.numRooms}</TableCell>
                    <TableCell align="right">#{a.hostId}</TableCell>
                    {isAdmin && (
                      <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                        <IconButton size="small" onClick={(e) => handleEdit(a, e)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" onClick={(e) => { e.stopPropagation(); setDeleteTarget(a); }}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
                {data && data.content.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={isAdmin ? 6 : 5} align="center">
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

      <AccommodationFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleCreate}
      />
      <AccommodationFormDialog
        open={editTarget !== null}
        onClose={() => setEditTarget(null)}
        initial={
          editTarget
            ? {
                name: editTarget.name,
                accommodationCategory: editTarget.accommodationCategory,
                accommodationState: editTarget.accommodationState,
                hostId: editTarget.hostId,
                numRooms: editTarget.numRooms,
              }
            : undefined
        }
        onSubmit={handleUpdate}
      />
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete Accommodation"
        message={`Delete "${deleteTarget?.name}"?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  );
}
