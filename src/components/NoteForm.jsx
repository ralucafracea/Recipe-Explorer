import { useState } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import useFavourites from '../hooks/useFavourites.js';

const MAX_LENGTH = 500;

function NoteForm({ recipeId }) {
  const { getNote, saveNote, deleteNote } = useFavourites();
  const savedNote = getNote(recipeId);

  const [text, setText] = useState(savedNote ? savedNote.text : '');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const note = text.trim();

    if (note.length === 0) {
      setError('Please write something before saving.');
      setMessage('');
      return;
    }
    if (note.length > MAX_LENGTH) {
      setError(`Notes can have at most ${MAX_LENGTH} characters.`);
      setMessage('');
      return;
    }

    saveNote(recipeId, note);
    setText(note);
    setError('');
    setMessage('Note saved.');
  }

  function handleDelete() {
    deleteNote(recipeId);
    setText('');
    setError('');
    setMessage('Note deleted.');
  }

  return (
    <Box component="section" sx={{ mt: 5 }}>
      <Typography variant="h4" component="h2" id="note-heading" sx={{ mb: 2 }}>
        My note
      </Typography>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="e.g. Use less salt next time."
          multiline
          minRows={3}
          fullWidth
          error={Boolean(error)}
          helperText={error || `${text.length}/${MAX_LENGTH} characters`}
          slotProps={{ htmlInput: { 'aria-labelledby': 'note-heading' } }}
          sx={{
            '& .MuiOutlinedInput-root': {
              bgcolor: 'secondary.main',
              '& fieldset': { borderColor: 'text.primary', borderWidth: 2 },
            },
          }}
        />

        {savedNote && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Last saved: {new Date(savedNote.updatedAt).toLocaleString()}
          </Typography>
        )}

                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2, mt: 2 }}>
          <Button type="submit" variant="contained">
            Save
          </Button>
          <Button variant="contained" color="secondary" onClick={handleDelete} disabled={!savedNote}>
            Delete
          </Button>

          <Typography role="status" variant="body2" color="text.secondary">
            {message && (
              <>
                <span aria-hidden="true">✓ </span>
                {message}
              </>
            )}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default NoteForm;