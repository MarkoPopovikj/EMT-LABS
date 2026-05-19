import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Role } from '../../../../api/types/enums';
import type { CreateUserDto, UpdateUserDto } from '../../../../api/types/user';

export type UserFormMode = 'create' | 'admin-edit' | 'self-edit';

interface FormState {
  username: string;
  password: string;
  repeatPassword: string;
  name: string;
  surname: string;
  role: Role;
}

interface UserFormDialogProps {
  open: boolean;
  onClose: () => void;
  mode: UserFormMode;
  initial?: Partial<FormState>;
  onSubmit: (dto: CreateUserDto | UpdateUserDto) => Promise<void>;
}

const defaultForm: FormState = {
  username: '',
  password: '',
  repeatPassword: '',
  name: '',
  surname: '',
  role: Role.USER,
};

export default function UserFormDialog({ open, onClose, mode, initial, onSubmit }: UserFormDialogProps) {
  const [form, setForm] = useState<FormState>({ ...defaultForm, ...initial });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setForm({ ...defaultForm, ...initial });
  }, [initial, open]);

  const title = mode === 'create' ? 'Add User' : 'Edit User';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let dto: CreateUserDto | UpdateUserDto;
      if (mode === 'create') {
        dto = {
          username: form.username,
          password: form.password,
          repeatPassword: form.repeatPassword,
          name: form.name || undefined,
          surname: form.surname || undefined,
          role: form.role,
        } as CreateUserDto;
      } else if (mode === 'admin-edit') {
        dto = {
          name: form.name || undefined,
          surname: form.surname || undefined,
          password: form.password || undefined,
          role: form.role,
        } as UpdateUserDto;
      } else {
        dto = {
          name: form.name || undefined,
          surname: form.surname || undefined,
          password: form.password || undefined,
        } as UpdateUserDto;
      }
      await onSubmit(dto);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{title}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {mode === 'create' ? (
              <TextField
                label="Username"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
                fullWidth
              />
            ) : (
              <Typography variant="body2" color="text.secondary">
                Username: <strong>{initial?.username}</strong>
              </Typography>
            )}

            <TextField
              label="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              fullWidth
            />
            <TextField
              label="Surname"
              value={form.surname}
              onChange={(e) => setForm({ ...form, surname: e.target.value })}
              fullWidth
            />

            <TextField
              label={mode === 'create' ? 'Password' : 'New Password (leave blank to keep)'}
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required={mode === 'create'}
              fullWidth
            />

            {mode === 'create' && (
              <TextField
                label="Repeat Password"
                type="password"
                value={form.repeatPassword}
                onChange={(e) => setForm({ ...form, repeatPassword: e.target.value })}
                required
                fullWidth
              />
            )}

            {mode !== 'self-edit' ? (
              <FormControl fullWidth required={mode === 'create'}>
                <InputLabel>Role</InputLabel>
                <Select
                  label="Role"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value as Role })}
                >
                  <MenuItem value={Role.USER}>User</MenuItem>
                  <MenuItem value={Role.ADMINISTRATOR}>Administrator</MenuItem>
                </Select>
              </FormControl>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Role: <strong>{initial?.role === Role.ADMINISTRATOR ? 'Administrator' : 'User'}</strong>
              </Typography>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={submitting}>
            {submitting ? 'Saving…' : 'Save'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
