import { Link as RouterLink } from 'react-router-dom';
import { Typography, Button } from '@mui/material';

function NotFoundPage() {
  return (
    <>
      <Typography variant="h1">Page not found</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        The page you are looking for doesn't exist.
      </Typography>
      <Button variant="contained" component={RouterLink} to="/">
        Back to home
      </Button>
    </>
  );
}

export default NotFoundPage;