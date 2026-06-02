import React from 'react'
import { Box, TextField, InputAdornment, Chip, Typography } from '@mui/material'
import { Search, LocalOffer } from '@mui/icons-material'
import { useNotes } from '../../context/NotesContext'

export default function SearchBar() {
  const { searchText, setSearchText, activeTag, setActiveTag, usedTags, totalNotes, notes } = useNotes()

  return (
    <Box sx={{ mb: 2 }}>
      <TextField
        fullWidth
        placeholder="Buscar notas por título, conteúdo ou tag..."
        value={searchText}
        onChange={e => setSearchText(e.target.value)}
        size="small"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start"><Search color="action" /></InputAdornment>
          ),
        }}
        sx={{ mb: 1.5 }}
      />
      {usedTags.length > 0 && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <LocalOffer sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Chip
            label="Todas" size="small"
            onClick={() => setActiveTag(null)}
            color={activeTag === null ? 'primary' : 'default'}
            variant={activeTag === null ? 'filled' : 'outlined'}
          />
          {usedTags.map(tag => (
            <Chip
              key={tag} label={tag} size="small"
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              color={activeTag === tag ? 'primary' : 'default'}
              variant={activeTag === tag ? 'filled' : 'outlined'}
            />
          ))}
        </Box>
      )}
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
        {notes.length} de {totalNotes} nota{totalNotes !== 1 ? 's' : ''}
      </Typography>
    </Box>
  )
}
