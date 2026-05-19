import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../hooks/useAuth';

const navLinks = [
  { to: '/accommodations', label: 'Accommodations' },
  { to: '/hosts', label: 'Hosts' },
  { to: '/countries', label: 'Countries' },
  { to: '/users', label: 'Users' },
];

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Button
          component={RouterLink}
          to="/"
          color="inherit"
          startIcon={<HomeIcon />}
          sx={{ mr: 2, textTransform: 'none' }}
        >
          <Typography variant="h6" component="span">
            EMT Accommodations
          </Typography>
        </Button>

        <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
          {navLinks.map((link) => (
            <Button key={link.to} component={RouterLink} to={link.to} color="inherit">
              {link.label}
            </Button>
          ))}
        </Box>

        {isAuthenticated ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2">{user?.username}</Typography>
            <Button color="inherit" variant="outlined" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button component={RouterLink} to="/login" color="inherit">
              Login
            </Button>
            <Button component={RouterLink} to="/register" color="inherit" variant="outlined">
              Register
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
