import { Box, Button, Grid, IconButton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import { useHosts } from '../../../../hooks/useHosts';
import { useAuth } from '../../../../hooks/useAuth';
import { Role } from '../../../../api/types/enums';
import type { Host } from '../../../../api/types/host';
import type { CreateHostDto } from '../../../../api/types/host';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';
import EntityCard from '../../../components/common/EntityCard/EntityCard';
import HostFormDialog from '../../../components/host/HostFormDialog/HostFormDialog';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';

export default function HostsPage() {
  const { hosts, loading, error, create, update, remove } = useHosts();
  const { user } = useAuth();
  const isAdmin = user?.role === Role.ADMINISTRATOR;

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Host | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Host | null>(null);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h4">Hosts</Typography>
        {isAdmin && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setFormOpen(true)}>
            Add
          </Button>
        )}
      </Box>

      {hosts.length === 0 ? (
        <Typography color="text.secondary">No hosts found.</Typography>
      ) : (
        <Grid container spacing={2}>
          {hosts.map((host) => (
            <Grid item xs={12} sm={6} md={4} key={host.id}>
              <EntityCard
                title={`${host.name} ${host.surname}`}
                subtitle={`Country #${host.countryId}`}
                to={`/hosts/${host.id}`}
                actions={
                  isAdmin ? (
                    <>
                      <IconButton size="small" onClick={() => setEditTarget(host)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => setDeleteTarget(host)}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </>
                  ) : undefined
                }
              />
            </Grid>
          ))}
        </Grid>
      )}

      <HostFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={async (dto) => { await create(dto); }}
      />
      <HostFormDialog
        open={editTarget !== null}
        onClose={() => setEditTarget(null)}
        initial={
          editTarget
            ? { name: editTarget.name, surname: editTarget.surname, countryId: editTarget.countryId }
            : undefined
        }
        onSubmit={async (dto: CreateHostDto) => {
          if (editTarget) await update(editTarget.id, dto);
          setEditTarget(null);
        }}
      />
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete Host"
        message={`Delete "${deleteTarget?.name} ${deleteTarget?.surname}"?`}
        onConfirm={async () => {
          if (deleteTarget) await remove(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  );
}
