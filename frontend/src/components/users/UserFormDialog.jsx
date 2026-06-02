import React, { useState, useEffect } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button,
  Box, MenuItem, IconButton, Divider, Typography, Alert,
} from '@mui/material'
import { Close } from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'

export default function UserFormDialog({ open, user, onClose }) {
  const { addUser, updateUser } = useAuth()
  const isEdit = !!user
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' })
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setForm({ name: user?.name || '', email: user?.email || '', password: '', role: user?.role || 'user' })
      setError('')
    }
  }, [open, user])

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); setError('') }

  function handleSave() {
    if (!form.name.trim()) { setError('Nome é obrigatório.'); return }
    if (!form.email.trim()) { setError('E-mail é obrigatório.'); return }
    if (!isEdit && form.password.length < 6) { setError('Senha deve ter ao menos 6 caracteres.'); return }
    try {
      if (isEdit) {
        const changes = { name: form.name, email: form.email, role: form.role }
        if (form.password) changes.password = form.password
        updateUser(user.id, changes)
      } else {
        addUser(form.name, form.email, form.password, form.role)
      }
      onClose()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">{isEdit ? 'Editar Usuário' : 'Novo Usuário'}</Typography>
        <IconButton onClick={onClose} size="small"><Close /></IconButton>
      </DialogTitle>
      <Divider />
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Nome completo" name="name" value={form.name} onChange={handleChange} required fullWidth autoFocus />
          <TextField label="E-mail" name="email" type="email" value={form.email} onChange={handleChange} required fullWidth />
          <TextField
            label={isEdit ? 'Nova senha (opcional)' : 'Senha'} name="password" type="password"
            value={form.password} onChange={handleChange} required={!isEdit} fullWidth
            helperText={isEdit ? 'Deixe em branco para manter a senha atual' : 'Mínimo 6 caracteres'}
          />
          <TextField label="Perfil" name="role" select value={form.role} onChange={handleChange} fullWidth>
            <MenuItem value="user">Usuário</MenuItem>
            <MenuItem value="admin">Administrador</MenuItem>
          </TextField>
        </Box>
      </DialogContent>
      <Divider />
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} color="inherit">Cancelar</Button>
        <Button onClick={handleSave} variant="contained">{isEdit ? 'Salvar' : 'Criar Usuário'}</Button>
      </DialogActions>
    </Dialog>
  )
}
