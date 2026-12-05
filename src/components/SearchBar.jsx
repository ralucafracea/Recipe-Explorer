import { useState } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';

function validate(term) {
  if (term.length === 0) return 'Please type the name of a dish.';
  if (term.length < 2) return 'Please type at least 2 characters.';
  if (term.length > 50) return 'Please use at most 50 characters.';
  return '';
}

function SearchBar({ initialValue = '', onSearch }) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const term = value.trim();
    const message = validate(term);

    setError(message);
    if (!message) onSearch(term);
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 4 }}>
      <Typography component="label" htmlFor="search-input" sx={{ display: 'block', mb: 1 }}>
        Search recipes
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: 'flex-start' }}>
        <TextField
          id="search-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Try an ingredient or a dish..."
          error={Boolean(error)}
          helperText={error}
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              bgcolor: 'secondary.main',
              '& fieldset': { borderColor: 'text.primary', borderWidth: 2 },
              '&.Mui-focused': { outline: '2px solid', outlineColor: 'text.primary', outlineOffset: 2 },
            },
          }}
        />
        <Button type="submit" variant="contained" size="large" sx={{ height: 56, px: 5, flexShrink: 0 }}>
          Search
        </Button>
      </Box>
    </Box>
  );
}

export default SearchBar;