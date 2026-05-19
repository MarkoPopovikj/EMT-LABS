import { Box, Button, Link, Paper, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { useHost } from '../../../../hooks/useHost';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';

export default function HostDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const numericId = id ? parseInt(id, 10) : undefined;
  const { host, loading, error } = useHost(numericId);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!host) return <ErrorAlert message="Host not found" />;

  return (
    <Box>
      <Button component={RouterLink} to="/hosts" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        Back to hosts
      </Button>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          {host.name} {host.surname}
        </Typography>
        <Stack spacing={1}>
          <Typography>
            <strong>ID:</strong> {host.id}
          </Typography>
          <Typography>
            <strong>Country:</strong>{' '}
            <Link component={RouterLink} to={`/countries/${host.countryId}`}>
              #{host.countryId}
            </Link>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
