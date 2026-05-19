import { Box, Card, CardActionArea, CardContent, Grid, Typography } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import PersonIcon from '@mui/icons-material/Person';
import PublicIcon from '@mui/icons-material/Public';
import { Link as RouterLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../../../../hooks/useAuth';

interface Tile {
  to: string;
  title: string;
  description: string;
  icon: ReactNode;
}

const tiles: Tile[] = [
  {
    to: '/accommodations',
    title: 'Accommodations',
    description: 'Browse all available rooms, flats, hotels and more.',
    icon: <HotelIcon fontSize="large" color="primary" />,
  },
  {
    to: '/hosts',
    title: 'Hosts',
    description: 'View the hosts that manage accommodations.',
    icon: <PersonIcon fontSize="large" color="primary" />,
  },
  {
    to: '/countries',
    title: 'Countries',
    description: 'See where hosts and accommodations are based.',
    icon: <PublicIcon fontSize="large" color="primary" />,
  },
];

export default function HomePage() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Box>
      <Typography variant="h3" gutterBottom>
        Welcome{isAuthenticated && user ? `, ${user.username}` : ''}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        {isAuthenticated
          ? 'Pick a section below to start browsing.'
          : 'Please log in to browse accommodations, hosts and countries.'}
      </Typography>

      <Grid container spacing={3}>
        {tiles.map((tile) => (
          <Grid item xs={12} sm={6} md={4} key={tile.to}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardActionArea component={RouterLink} to={tile.to} sx={{ height: '100%' }}>
                <CardContent>
                  <Box sx={{ mb: 1 }}>{tile.icon}</Box>
                  <Typography variant="h5" gutterBottom>
                    {tile.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {tile.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
