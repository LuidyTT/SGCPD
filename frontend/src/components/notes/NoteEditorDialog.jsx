import React, { useState, useEffect } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Box, Chip, Typography, Autocomplete,
  IconButton, Divider,
} from '@mui/material'
import { Close } from '@mui/icons-material'
import { TAGS } from '../../data/mockData'
import { useNotes } from '../../context/NotesContext'

export default function NoteEditorDialog({ open, note, onClose }) {
  const { addNote, updateNote } = useNotes()
  const isEdit = !!note
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setTitle(note?.title || '')
      setContent(note?.content || '')
      setTags(note?.tags || [])
      setError('')
    }
  }, [open, note])

  function handleSave() {
    if (!title.trim()) { setError('O título é obrigatório.'); return }
    if (!content.trim()) { setError('O conteúdo não pode ser vazio.'); return }
    if (isEdit) {
      updateNote(note.id, { title: title.trim(), content: content.trim(), tags })
    } else {
      addNote(title, content, tags)
    }
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper">
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        <Typography variant="h6">{isEdit ? 'Editar Nota' : 'Nova Nota'}</Typography>
        <IconButton onClick={onClose} size="small"><Close /></IconButton>
      </DialogTitle>
      <Divider />
      <DialogContent sx={{ pt: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {error && <Typography color="error" variant="caption">{error}</Typography>}
          <TextField
            label="Título" value={title}
            onChange={e => { setTitle(e.target.value); setError('') }}
            fullWidth autoFocus required inputProps={{ maxLength: 100 }}
            helperText={`${title.length}/100`}
          />
          <TextField
            label="Conteúdo" value={content}
            onChange={e => { setContent(e.target.value); setError('') }}
            fullWidth multiline rows={8} required placeholder="Escreva sua nota aqui..."
          />
          <Autocomplete
            multiple options={TAGS} value={tags}
            onChange={(_, v) => setTags(v)} freeSolo
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip key={option} label={option} size="small" color="primary" variant="outlined" {...getTagProps({ index })} />
              ))
            }
            renderInput={params => <TextField {...params} label="Tags/Categorias" placeholder="Adicionar tag..." />}
          />
        </Box>
      </DialogContent>
      <Divider />
      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Button onClick={onClose} color="inherit">Cancelar</Button>
        <Button onClick={handleSave} variant="contained">{isEdit ? 'Salvar Alterações' : 'Criar Nota'}</Button>
      </DialogActions>
    </Dialog>
  )
}
