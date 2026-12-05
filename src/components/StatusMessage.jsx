import { Box, CircularProgress, Typography, Alert, Button } from '@mui/material';

function StatusMessage({ type, message, onRetry }) {
  if (type === 'loading') {
    return (
      <Box role="status" sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 4 }}>
        <CircularProgress size={28} color="inherit" />
        <Typography>{message || 'Loading...'}</Typography>
      </Box>
    );
  }

  if (type === 'error') {
    return (
      <Alert
        severity="error"
        sx={{ my: 4 }}
        action={
          onRetry && (
            <Button color="inherit" onClick={onRetry}>
              Retry
            </Button>
          )
        }
      >
        {message}
      </Alert>
    );
  }

  return (
    <Typography role="status" color="text.secondary" sx={{ py: 4 }}>
      {message}
    </Typography>
  );
}

export default StatusMessage;