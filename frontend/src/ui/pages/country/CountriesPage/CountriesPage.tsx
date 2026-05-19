import { Box, Grid, Typography } from '@mui/material';
import { useCountries } from '../../../../hooks/useCountries';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';
import EntityCard from '../../../components/common/EntityCard/EntityCard';

export default function CountriesPage() {
  const { countries, loading, error } = useCountries();

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Countries
      </Typography>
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
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
