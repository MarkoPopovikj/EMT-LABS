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
import { useHosts } from '../../../../hooks/useHosts';
import { AccommodationCategory, AccommodationState } from '../../../../api/types/enums';
import type { CreateAccommodationDto } from '../../../../api/types/accommodation';

interface AccommodationFormDialogProps {
  open: boolean;
  onClose: () => void;
  initial?: CreateAccommodationDto;
  onSubmit: (dto: CreateAccommodationDto) => Promise<void>;
}

const defaultForm: CreateAccommodationDto = {
  name: '',
  accommodationCategory: AccommodationCategory.ROOM,
  accommodationState: AccommodationState.GOOD,
  hostId: 0,
  numRooms: 1,
};

export default function AccommodationFormDialog({
  open,
  onClose,
  initial,
  onSubmit,
}: AccommodationFormDialogProps) {
  const { hosts } = useHosts();
  const [form, setForm] = useState<CreateAccommodationDto>(initial ?? defaultForm);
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
      <DialogTitle>{initial ? 'Edit Accommodation' : 'Add Accommodation'}</DialogTitle>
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
            <FormControl fullWidth required>
              <InputLabel>Category</InputLabel>
              <Select
                label="Category"
                value={form.accommodationCategory}
                onChange={(e) =>
                  setForm({ ...form, accommodationCategory: e.target.value as CreateAccommodationDto['accommodationCategory'] })
                }
              >
                {Object.values(AccommodationCategory).map((c) => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth required>
              <InputLabel>State</InputLabel>
              <Select
                label="State"
                value={form.accommodationState}
                onChange={(e) =>
                  setForm({ ...form, accommodationState: e.target.value as CreateAccommodationDto['accommodationState'] })
                }
              >
                {Object.values(AccommodationState).map((s) => (
                  <MenuItem key={s} value={s}>{s}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth required>
              <InputLabel>Host</InputLabel>
              <Select
                label="Host"
                value={form.hostId || ''}
                onChange={(e) => setForm({ ...form, hostId: Number(e.target.value) })}
              >
                {hosts.map((h) => (
                  <MenuItem key={h.id} value={h.id}>
                    {h.name} {h.surname}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Number of Rooms"
              type="number"
              value={form.numRooms}
              onChange={(e) => setForm({ ...form, numRooms: Number(e.target.value) })}
              inputProps={{ min: 0 }}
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
