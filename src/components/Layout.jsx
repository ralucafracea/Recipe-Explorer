import { NavLink, Link as RouterLink, Outlet } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Browse', to: '/browse' },
  { label: 'Favourites', to: '/favourites' },
];

function Layout() {
  return (
    <>
      <AppBar position="static" color="secondary" elevation={0}>
        <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, py: { xs: 1, sm: 0 } }}>
          <Typography
            component={RouterLink}
            to="/"
            sx={{
              fontFamily: '"Great Vibes", cursive',
              fontSize: '2.2rem',
              color: 'text.primary',
              textDecoration: 'none',
            }}
          >
            Recipe Explorer
          </Typography>

          <Box component="nav" aria-label="Main navigation" sx={{ display: 'flex', gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.to}
                component={NavLink}
                to={item.to}
                end
                sx={{
                  color: 'text.primary',
                  fontFamily: '"DM Serif Display", serif',
                  fontWeight: 400,
                  fontSize: '1.1rem',
                  '&.active': { textDecoration: 'underline', textUnderlineOffset: '6px' },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </>
  );
}

export default Layout;