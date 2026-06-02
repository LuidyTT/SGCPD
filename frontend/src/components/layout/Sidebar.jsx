import React from 'react'
import {
  Box, Drawer, List, ListItem, ListItemButton, ListItemIcon,
  ListItemText, Avatar, Typography, Divider, Tooltip,
} from '@mui/material'
import { NoteAlt, People, ExitToApp } from '@mui/icons-material'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export const DRAWER_WIDTH = 240

const navItems = [{ label: 'Minhas Notas', icon: <NoteAlt />, path: '/notes' }]
const adminItems = [{ label: 'Usuários', icon: <People />, path: '/users' }]

export default function Sidebar({ open, onClose, variant }) {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  function handleNav(path) {
    navigate(path)
    if (variant === 'temporary') onClose()
  }

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const content = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: '#1b2a35', color: '#cdd3d8' }}>
      <Box sx={{ p: 2.5, pb: 2 }}>
        <Typography variant="h6" sx={{ color: '#52b788', fontWeight: 700, letterSpacing: 0.5 }}>SGCPD</Typography>
        <Typography variant="caption" sx={{ color: '#8a9ba8' }}>Gerenciador de Conteúdo</Typography>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

      <List sx={{ px: 1, pt: 1, flexGrow: 1 }}>
        {navItems.map(item => (
          <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => handleNav(item.path)}
              sx={{
                borderRadius: 2, color: '#cdd3d8',
                '&.Mui-selected': { bgcolor: 'rgba(82,183,136,0.2)', color: '#52b788' },
                '&:hover': { bgcolor: 'rgba(255,255,255,0.06)' },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 38 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14 }} />
            </ListItemButton>
          </ListItem>
        ))}

        {currentUser?.role === 'admin' && (
          <>
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 1 }} />
            <Typography variant="caption" sx={{ px: 1.5, color: '#8a9ba8', textTransform: 'uppercase', letterSpacing: 1 }}>
              Admin
            </Typography>
            {adminItems.map(item => (
              <ListItem key={item.path} disablePadding sx={{ mb: 0.5, mt: 0.5 }}>
                <ListItemButton
                  selected={location.pathname === item.path}
                  onClick={() => handleNav(item.path)}
                  sx={{
                    borderRadius: 2, color: '#cdd3d8',
                    '&.Mui-selected': { bgcolor: 'rgba(82,183,136,0.2)', color: '#52b788' },
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.06)' },
                  }}
                >
                  <ListItemIcon sx={{ color: 'inherit', minWidth: 38 }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14 }} />
                </ListItemButton>
              </ListItem>
            ))}
          </>
        )}
      </List>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar sx={{ bgcolor: '#52b788', color: '#1b4332', width: 36, height: 36, fontSize: 14, fontWeight: 700 }}>
          {currentUser?.avatar}
        </Avatar>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="body2" sx={{ color: '#e0e6ea', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {currentUser?.name}
          </Typography>
          <Typography variant="caption" sx={{ color: '#8a9ba8' }}>
            {currentUser?.role === 'admin' ? 'Administrador' : 'Usuário'}
          </Typography>
        </Box>
        <Tooltip title="Sair">
          <ListItemButton onClick={handleLogout} sx={{ p: 0.5, borderRadius: 1, color: '#8a9ba8', '&:hover': { color: '#e57373' }, minWidth: 'auto' }}>
            <ExitToApp fontSize="small" />
          </ListItemButton>
        </Tooltip>
      </Box>
    </Box>
  )

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      sx={{ width: DRAWER_WIDTH, flexShrink: 0, '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', border: 'none' } }}
    >
      {content}
    </Drawer>
  )
}
