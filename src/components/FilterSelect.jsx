import { FormControl, Select, MenuItem, Typography, Box } from '@mui/material';

function FilterSelect({ id, label, value, options, onChange, disabled }) {
  // Dacă valoarea din adresă nu e (încă) în listă, afișăm "Choose..."
  const safeValue = options.includes(value) ? value : '';

  return (
    <FormControl sx={{ minWidth: 260 }} disabled={disabled}>
      <Typography
        component="label"
        id={`${id}-label`}
        sx={{ display: 'block', mb: 1, fontFamily: '"DM Serif Display", serif', fontSize: '1.2rem' }}
      >
        {label}
      </Typography>

      <Select
        labelId={`${id}-label`}
        id={id}
        value={safeValue}
        onChange={(event) => onChange(event.target.value)}
        displayEmpty
        sx={{
          bgcolor: 'secondary.main',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: 'text.primary', borderWidth: 2 },
        }}
      >
        <MenuItem value="">
          <Box component="span" sx={{ color: 'text.secondary' }}>
            Choose...
          </Box>
        </MenuItem>
        {options.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default FilterSelect;