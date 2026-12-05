import { useParams } from 'react-router-dom';
import { Typography } from '@mui/material';

function RecipePage() {
  const { id } = useParams();

  return <Typography variant="h2" component="h1">Recipe {id}</Typography>;
}

export default RecipePage;