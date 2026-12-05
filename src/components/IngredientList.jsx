import { Box, Typography } from '@mui/material';

function IngredientList({ ingredients }) {
  if (ingredients.length === 0) {
    return <Typography color="text.secondary">No ingredients listed.</Typography>;
  }

  return (
    <Box component="ul" sx={{ pl: 3, m: 0 }}>
      {ingredients.map((item, index) => (
            <Typography component="li" key={`${item.name}-${index}`} sx={{ mb: 1, fontFamily: '"Baskervville", serif',fontWeight: 500,fontVariantNumeric: 'lining-nums' }} >
          {item.measure && <strong>{item.measure}</strong>} {item.name}
        </Typography>
      ))}
    </Box>
  );
}

export default IngredientList;