import { Box, Button, Grid, IconButton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import { useCountries } from '../../../../hooks/useCountries';
import { useAuth } from '../../../../hooks/useAuth';
import { Role } from '../../../../api/types/enums';
import type { Country } from '../../../../api/types/country';
import type { CreateCountryDto } from '../../../../api/types/country';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';
import EntityCard from '../../../components/common/EntityCard/EntityCard';
import CountryFormDialog from '../../../components/country/CountryFormDialog/CountryFormDialog';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';

export default function CountriesPage() {
  const { countries, loading, error, create, update, remove } = useCountries();
  const { user } = useAuth();
  const isAdmin = user?.role === Role.ADMINISTRATOR;

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Country | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Country | null>(null);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h4">Countries</Typography>
        {isAdmin && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setFormOpen(true)}>
            Add
          </Button>
        )}
      </Box>

      {countries.length === 0 ? (
        <Typography color="text.secondary">No countries found.</Typography>
      ) : (
        <Grid container spacing={2}>
          {countries.map((country) => (
            <Grid item xs={12} sm={6} md={4} key={country.id}>
              <EntityCard
                title={country.name}
                subtitle={country.continent}
                to={`/countries/${country.id}`}
                actions={
                  isAdmin ? (
                    <>
                      <IconButton size="small" onClick={() => setEditTarget(country)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => setDeleteTarget(country)}>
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

      <CountryFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={async (dto) => { await create(dto); }}
      />
      <CountryFormDialog
        open={editTarget !== null}
        onClose={() => setEditTarget(null)}
        initial={
          editTarget
            ? { name: editTarget.name, continent: editTarget.continent }
            : undefined
        }
        onSubmit={async (dto: CreateCountryDto) => {
          if (editTarget) await update(editTarget.id, dto);
          setEditTarget(null);
        }}
      />
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete Country"
        message={`Delete "${deleteTarget?.name}"?`}
        onConfirm={async () => {
          if (deleteTarget) await remove(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  );
}
