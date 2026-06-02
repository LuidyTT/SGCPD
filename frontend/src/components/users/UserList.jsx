import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Avatar, Chip, IconButton, Tooltip, Typography, Box,
} from '@mui/material'
import { Edit, Delete } from '@mui/icons-material'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useAuth } from '../../context/AuthContext'

export default function UserList({ onEdit, onDelete }) {
  const { users, currentUser } = useAuth()

  return (
    <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: 'background.default' }}>
            <TableCell sx={{ fontWeight: 700 }}>Usuário</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>E-mail</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Perfil</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Desde</TableCell>
            <TableCell align="right" sx={{ fontWeight: 700 }}>Ações</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map(user => (
            <TableRow key={user.id} hover>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Avatar sx={{ bgcolor: 'primary.light', color: 'primary.dark', width: 32, height: 32, fontSize: 13, fontWeight: 700 }}>
                    {user.avatar}
                  </Avatar>
                  <Typography variant="body2" fontWeight={500}>{user.name}</Typography>
                </Box>
              </TableCell>
              <TableCell><Typography variant="body2" color="text.secondary">{user.email}</Typography></TableCell>
              <TableCell>
                <Chip
                  label={user.role === 'admin' ? 'Admin' : 'Usuário'} size="small"
                  color={user.role === 'admin' ? 'primary' : 'default'}
                  variant={user.role === 'admin' ? 'filled' : 'outlined'}
                />
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="text.secondary">
                  {format(new Date(user.createdAt), 'dd/MM/yyyy', { locale: ptBR })}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Tooltip title="Editar">
                  <IconButton size="small" onClick={() => onEdit(user)}><Edit fontSize="small" /></IconButton>
                </Tooltip>
                <Tooltip title={user.id === currentUser?.id ? 'Não é possível excluir o usuário logado' : 'Excluir'}>
                  <span>
                    <IconButton size="small" color="error" onClick={() => onDelete(user)} disabled={user.id === currentUser?.id}>
                      <Delete fontSize="small" />
                    </IconButton>
                  </span>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
