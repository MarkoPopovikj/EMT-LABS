import { Box, Grid, Typography } from '@mui/material';
import { useHosts } from '../../../../hooks/useHosts';
import LoadingSpinner from '../../../components/common/LoadingSpinner/LoadingSpinner';
import ErrorAlert from '../../../components/common/ErrorAlert/ErrorAlert';
import EntityCard from '../../../components/common/EntityCard/EntityCard';

export default function HostsPage() {
  const { hosts, loading, error } = useHosts();

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Hosts
      </Typography>
      {hosts.length === 0 ? (
        <Typography color="text.secondary">No hosts found.</Typography>
      ) : (
        <Grid container spacing={2}>
          {hosts.map((host) => (
            <Grid item xs={12} sm={6} md={4} key={host.id}>
              <EntityCard
                title={`${host.name} ${host.surname}`}
                subtitle={`Country #${host.countryId}`}
                to={`/hosts/${host.id}`}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
