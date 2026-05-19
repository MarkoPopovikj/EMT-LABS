import { Box, Button, Grid, IconButton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import { useUsers } from '../../../../hooks/useUsers';
import { useAuth } from '../../../../hooks/useAuth';
import { Role } from '../../../../api/types/enums';
import type { User } from '../../../../api/types/user';
import type { CreateUserDto, UpdateUserDto } from '../../../../api/types/user';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';
import EntityCard from '../../../components/common/EntityCard/EntityCard';
import UserFormDialog from '../../../components/user/UserFormDialog/UserFormDialog';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';

export default function UsersPage() {
  const { users, loading, error, create, update, remove } = useUsers();
  const { user: authUser } = useAuth();
  const isAdmin = authUser?.role === Role.ADMINISTRATOR;

  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<User | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  const isSelf = (u: User) => u.username === authUser?.username;
  const canAct = (u: User) => isAdmin || isSelf(u);

  const roleLabel = (role: Role) =>
    role === Role.ADMINISTRATOR ? 'Administrator' : 'User';

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h4">Users</Typography>
        {isAdmin && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setCreateOpen(true)}>
            Add
          </Button>
        )}
      </Box>

      {users.length === 0 ? (
        <Typography color="text.secondary">No users found.</Typography>
      ) : (
        <Grid container spacing={2}>
          {users.map((u) => (
            <Grid item xs={12} sm={6} md={4} key={u.id}>
              <EntityCard
                title={u.username}
                subtitle={`${u.name ?? ''} ${u.surname ?? ''}`.trim() || '—'}
                details={roleLabel(u.role)}
                to={`/users/${u.id}`}
                actions={
                  canAct(u) ? (
                    <>
                      <IconButton size="small" onClick={() => setEditTarget(u)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => setDeleteTarget(u)}>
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

      {/* Create dialog — admin only */}
      <UserFormDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        mode="create"
        onSubmit={async (dto) => { await create(dto as CreateUserDto); }}
      />

      {/* Edit dialog */}
      <UserFormDialog
        open={editTarget !== null}
        onClose={() => setEditTarget(null)}
        mode={editTarget && isAdmin && !isSelf(editTarget) ? 'admin-edit' : 'self-edit'}
        initial={
          editTarget
            ? {
                username: editTarget.username,
                name: editTarget.name ?? '',
                surname: editTarget.surname ?? '',
                role: editTarget.role,
                password: '',
                repeatPassword: '',
              }
            : undefined
        }
        onSubmit={async (dto) => {
          if (editTarget) await update(editTarget.id, dto as UpdateUserDto);
          setEditTarget(null);
        }}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete User"
        message={`Delete user "${deleteTarget?.username}"?`}
        onConfirm={async () => {
          if (deleteTarget) await remove(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  );
}
