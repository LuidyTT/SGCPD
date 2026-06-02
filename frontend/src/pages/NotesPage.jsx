import React, { useState } from 'react'
import { Box, Typography, Fab, Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Tooltip } from '@mui/material'
import { Add } from '@mui/icons-material'
import SearchBar from '../components/search/SearchBar'
import NoteList from '../components/notes/NoteList'
import NoteEditorDialog from '../components/notes/NoteEditorDialog'
import { useNotes } from '../context/NotesContext'
import { useAuth } from '../context/AuthContext'

export default function NotesPage() {
  const { deleteNote } = useNotes()
  const { currentUser } = useAuth()
  const [editorOpen, setEditorOpen] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  function handleEdit(note) { setEditingNote(note); setEditorOpen(true) }
  function handleNew() { setEditingNote(null); setEditorOpen(true) }
  function handleEditorClose() { setEditorOpen(false); setEditingNote(null) }
  function handleDeleteConfirm() { if (deleteTarget) deleteNote(deleteTarget.id); setDeleteTarget(null) }

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, maxWidth: 1400, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Minhas Notas</Typography>
          <Typography variant="body2" color="text.secondary">
            Bem-vindo, {currentUser?.name.split(' ')[0]}!
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={handleNew} sx={{ display: { xs: 'none', sm: 'flex' } }}>
          Nova Nota
        </Button>
      </Box>

      <SearchBar />
      <NoteList onEdit={handleEdit} onDelete={setDeleteTarget} />

      <Tooltip title="Nova Nota">
        <Fab color="primary" onClick={handleNew} sx={{ position: 'fixed', bottom: 24, right: 24, display: { xs: 'flex', sm: 'none' } }}>
          <Add />
        </Fab>
      </Tooltip>

      <NoteEditorDialog open={editorOpen} note={editingNote} onClose={handleEditorClose} />

      <Dialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>Excluir nota?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            A nota <strong>"{deleteTarget?.title}"</strong> será excluída permanentemente.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)}>Cancelar</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">Excluir</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
