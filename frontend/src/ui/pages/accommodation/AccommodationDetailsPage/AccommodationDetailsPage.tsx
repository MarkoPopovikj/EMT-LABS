import { Box, Button, Chip, Link, Paper, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { useAccommodation } from '../../../../hooks/useAccommodation';
import { AccommodationState } from '../../../../api/types/enums';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';

export default function AccommodationDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const numericId = id ? parseInt(id, 10) : undefined;
  const { accommodation, loading, error } = useAccommodation(numericId);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!accommodation) return <ErrorAlert message="Accommodation not found" />;

  return (
    <Box>
      <Button
        component={RouterLink}
        to="/accommodations"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2 }}
      >
        Back to accommodations
      </Button>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          {accommodation.name}
        </Typography>
        <Stack spacing={1}>
          <Typography>
            <strong>ID:</strong> {accommodation.id}
          </Typography>
          <Typography>
            <strong>Category:</strong> {accommodation.accommodationCategory}
          </Typography>
          <Box>
            <strong>State:</strong>{' '}
            <Chip
              size="small"
              label={accommodation.accommodationState}
              color={
                accommodation.accommodationState === AccommodationState.AVAILABLE
                  ? 'success'
                  : 'default'
              }
            />
          </Box>
          <Typography>
            <strong>Number of rooms:</strong> {accommodation.numRooms}
          </Typography>
          <Typography>
            <strong>Host:</strong>{' '}
            <Link component={RouterLink} to={`/hosts/${accommodation.hostId}`}>
              #{accommodation.hostId}
            </Link>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
