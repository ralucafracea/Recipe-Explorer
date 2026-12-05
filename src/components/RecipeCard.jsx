import { Link as RouterLink } from 'react-router-dom';
import { Card, CardActionArea, CardMedia, CardContent, Typography, Box } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

function RecipeCard({ recipe }) {
  return (
    <Card elevation={0} sx={{ height: '100%', borderRadius: 4 }}>
      <CardActionArea component={RouterLink} to={`/recipe/${recipe.id}`} sx={{ height: '100%' }}>
        {recipe.image ? (
          <CardMedia component="img" height="200" image={recipe.image} alt={recipe.name} />
        ) : (
          <Box sx={{ height: 200, display: 'grid', placeItems: 'center', bgcolor: 'grey.300' }}>
            <Typography color="text.secondary">No image available</Typography>
          </Box>
        )}

        <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
          <Typography variant="h6" component="h3">
            {recipe.name}
          </Typography>
          <ArrowForwardIcon aria-hidden="true" />
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default RecipeCard;