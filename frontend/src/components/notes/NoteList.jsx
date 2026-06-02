import React from 'react'
import { Grid, Box, Typography } from '@mui/material'
import { NoteAltOutlined } from '@mui/icons-material'
import NoteCard from './NoteCard'
import { useNotes } from '../../context/NotesContext'

export default function NoteList({ onEdit, onDelete }) {
  const { notes } = useNotes()

  if (notes.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 10, color: 'text.secondary' }}>
        <NoteAltOutlined sx={{ fontSize: 64, opacity: 0.3, mb: 2 }} />
        <Typography variant="h6" gutterBottom>Nenhuma nota encontrada</Typography>
        <Typography variant="body2">Crie sua primeira nota ou ajuste os filtros de busca.</Typography>
      </Box>
    )
  }

  return (
    <Grid container spacing={2}>
      {notes.map(note => (
        <Grid item xs={12} sm={6} lg={4} key={note.id}>
          <NoteCard note={note} onEdit={onEdit} onDelete={onDelete} />
        </Grid>
      ))}
    </Grid>
  )
}
