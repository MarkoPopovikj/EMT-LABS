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
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useCountries } from '../../../../hooks/useCountries';
import type { CreateHostDto } from '../../../../api/types/host';

interface HostFormDialogProps {
  open: boolean;
  onClose: () => void;
  initial?: CreateHostDto;
  onSubmit: (dto: CreateHostDto) => Promise<void>;
}

const defaultForm: CreateHostDto = { name: '', surname: '', countryId: 0 };

export default function HostFormDialog({ open, onClose, initial, onSubmit }: HostFormDialogProps) {
  const { countries } = useCountries();
  const [form, setForm] = useState<CreateHostDto>(initial ?? defaultForm);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setForm(initial ?? defaultForm);
  }, [initial, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(form);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initial ? 'Edit Host' : 'Add Host'}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              label="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              fullWidth
            />
            <TextField
              label="Surname"
              value={form.surname}
              onChange={(e) => setForm({ ...form, surname: e.target.value })}
              required
              fullWidth
            />
            <FormControl fullWidth required>
              <InputLabel>Country</InputLabel>
              <Select
                label="Country"
                value={form.countryId || ''}
                onChange={(e) => setForm({ ...form, countryId: Number(e.target.value) })}
              >
                {countries.map((c) => (
                  <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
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
