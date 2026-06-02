import React, { useState } from 'react'
import { Box, Typography, Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from '@mui/material'
import { PersonAdd } from '@mui/icons-material'
import UserList from '../components/users/UserList'
import UserFormDialog from '../components/users/UserFormDialog'
import { useAuth } from '../context/AuthContext'

export default function UsersPage() {
  const { users, deleteUser } = useAuth()
  const [formOpen, setFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  function handleEdit(user) { setEditingUser(user); setFormOpen(true) }
  function handleNew() { setEditingUser(null); setFormOpen(true) }
  function handleFormClose() { setFormOpen(false); setEditingUser(null) }
  function handleDeleteConfirm() { if (deleteTarget) deleteUser(deleteTarget.id); setDeleteTarget(null) }

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, maxWidth: 1200, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Gerenciar Usuários</Typography>
          <Typography variant="body2" color="text.secondary">
            {users.length} usuário{users.length !== 1 ? 's' : ''} cadastrado{users.length !== 1 ? 's' : ''}
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<PersonAdd />} onClick={handleNew}>Novo Usuário</Button>
      </Box>

      <UserList onEdit={handleEdit} onDelete={setDeleteTarget} />
      <UserFormDialog open={formOpen} user={editingUser} onClose={handleFormClose} />

      <Dialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>Excluir usuário?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            O usuário <strong>{deleteTarget?.name}</strong> será removido permanentemente.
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
