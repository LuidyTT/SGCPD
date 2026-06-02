import React from 'react'
import { Card, CardContent, CardActions, Typography, Chip, Box, IconButton, Tooltip } from '@mui/material'
import { Edit, Delete, PushPin, PushPinOutlined } from '@mui/icons-material'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useNotes } from '../../context/NotesContext'

export default function NoteCard({ note, onEdit, onDelete }) {
  const { togglePin } = useNotes()
  const preview = note.content.length > 120 ? note.content.slice(0, 120) + '...' : note.content

  return (
    <Card sx={{
      height: '100%', display: 'flex', flexDirection: 'column',
      border: note.pinned ? '2px solid' : '1px solid',
      borderColor: note.pinned ? 'primary.main' : 'divider',
      transition: 'all 0.2s',
      '&:hover': { boxShadow: 4, transform: 'translateY(-2px)' },
      position: 'relative',
    }}>
      {note.pinned && (
        <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
          <PushPin sx={{ fontSize: 16, color: 'primary.main' }} />
        </Box>
      )}
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Typography variant="subtitle2" gutterBottom sx={{ pr: note.pinned ? 3 : 0, lineHeight: 1.3 }}>
          {note.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, lineHeight: 1.5, minHeight: 40 }}>
          {preview}
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {note.tags.map(tag => (
            <Chip key={tag} label={tag} size="small" color="primary" variant="outlined" sx={{ fontSize: 11 }} />
          ))}
        </Box>
      </CardContent>
      <CardActions sx={{ px: 2, pt: 0, pb: 1.5, justifyContent: 'space-between' }}>
        <Typography variant="caption" color="text.disabled">
          {format(new Date(note.updatedAt), 'dd MMM yyyy', { locale: ptBR })}
        </Typography>
        <Box>
          <Tooltip title={note.pinned ? 'Desafixar' : 'Fixar'}>
            <IconButton size="small" onClick={() => togglePin(note.id)}>
              {note.pinned ? <PushPin fontSize="small" color="primary" /> : <PushPinOutlined fontSize="small" />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Editar">
            <IconButton size="small" onClick={() => onEdit(note)}><Edit fontSize="small" /></IconButton>
          </Tooltip>
          <Tooltip title="Excluir">
            <IconButton size="small" onClick={() => onDelete(note)} color="error"><Delete fontSize="small" /></IconButton>
          </Tooltip>
        </Box>
      </CardActions>
    </Card>
  )
}
