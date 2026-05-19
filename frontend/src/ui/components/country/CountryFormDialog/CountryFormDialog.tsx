import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';
import { useEffect, useState } from 'react';
import type { CreateCountryDto } from '../../../../api/types/country';

interface CountryFormDialogProps {
  open: boolean;
  onClose: () => void;
  initial?: CreateCountryDto;
  onSubmit: (dto: CreateCountryDto) => Promise<void>;
}

const defaultForm: CreateCountryDto = { name: '', continent: '' };

export default function CountryFormDialog({ open, onClose, initial, onSubmit }: CountryFormDialogProps) {
  const [form, setForm] = useState<CreateCountryDto>(initial ?? defaultForm);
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
      <DialogTitle>{initial ? 'Edit Country' : 'Add Country'}</DialogTitle>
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
              label="Continent"
              value={form.continent}
              onChange={(e) => setForm({ ...form, continent: e.target.value })}
              required
              fullWidth
            />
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
