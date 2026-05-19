import { Box, Button, IconButton, Paper, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { useUser } from '../../../../hooks/useUser';
import { useAuth } from '../../../../hooks/useAuth';
import { Role } from '../../../../api/types/enums';
import type { UpdateUserDto } from '../../../../api/types/user';
import { userApi } from '../../../../api/userApi';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';
import UserFormDialog from '../../../components/user/UserFormDialog/UserFormDialog';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';

export default function UserDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const numericId = id ? parseInt(id, 10) : undefined;
  const { user, loading, error } = useUser(numericId);
  const { user: authUser } = useAuth();
  const navigate = useNavigate();

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!user) return <ErrorAlert message="User not found" />;

  const isAdmin = authUser?.role === Role.ADMINISTRATOR;
  const isSelf = user.username === authUser?.username;
  const canAct = isAdmin || isSelf;
  const editMode = isAdmin && !isSelf ? 'admin-edit' : 'self-edit';

  const roleLabel = user.role === Role.ADMINISTRATOR ? 'Administrator' : 'User';

  return (
    <Box>
      <Button component={RouterLink} to="/users" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        Back to users
      </Button>
      <Paper sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Typography variant="h4" gutterBottom>
            {user.username}
          </Typography>
          {canAct && (
            <Box>
              <IconButton onClick={() => setEditOpen(true)}>
                <EditIcon />
              </IconButton>
              <IconButton onClick={() => setDeleteOpen(true)} color="error">
                <DeleteIcon />
              </IconButton>
            </Box>
          )}
        </Box>
        <Stack spacing={1}>
          <Typography><strong>ID:</strong> {user.id}</Typography>
          <Typography><strong>Name:</strong> {user.name ?? '—'}</Typography>
          <Typography><strong>Surname:</strong> {user.surname ?? '—'}</Typography>
          <Typography><strong>Role:</strong> {roleLabel}</Typography>
        </Stack>
      </Paper>

      <UserFormDialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        mode={editMode}
        initial={{
          username: user.username,
          name: user.name ?? '',
          surname: user.surname ?? '',
          role: user.role,
          password: '',
          repeatPassword: '',
        }}
        onSubmit={async (dto) => {
          if (numericId !== undefined) {
            await userApi.update(numericId, dto as UpdateUserDto);
            window.location.reload();
          }
          setEditOpen(false);
        }}
      />

      <ConfirmDialog
        open={deleteOpen}
        title="Delete User"
        message={`Delete user "${user.username}"?`}
        onConfirm={async () => {
          if (numericId !== undefined) {
            await userApi.remove(numericId);
            navigate('/users');
          }
        }}
        onCancel={() => setDeleteOpen(false)}
      />
    </Box>
  );
}
