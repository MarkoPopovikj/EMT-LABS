import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { useCountry } from '../../../../hooks/useCountry';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';

export default function CountryDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const numericId = id ? parseInt(id, 10) : undefined;
  const { country, loading, error } = useCountry(numericId);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!country) return <ErrorAlert message="Country not found" />;

  return (
    <Box>
      <Button component={RouterLink} to="/countries" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        Back to countries
      </Button>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          {country.name}
        </Typography>
        <Stack spacing={1}>
          <Typography>
            <strong>ID:</strong> {country.id}
          </Typography>
          <Typography>
            <strong>Continent:</strong> {country.continent}
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
