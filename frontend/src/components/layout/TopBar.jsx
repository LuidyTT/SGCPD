import React from 'react'
import { AppBar, Toolbar, IconButton, Typography } from '@mui/material'
import { Menu } from '@mui/icons-material'
import { DRAWER_WIDTH } from './Sidebar'

export default function TopBar({ onMenuClick }) {
  return (
    <AppBar
      position="fixed"
      sx={{
        display: { md: 'none' },
        bgcolor: '#1b2a35',
        boxShadow: 1,
        ml: { md: `${DRAWER_WIDTH}px` },
        width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
      }}
    >
      <Toolbar>
        <IconButton color="inherit" edge="start" onClick={onMenuClick} sx={{ mr: 2 }}>
          <Menu />
        </IconButton>
        <Typography variant="h6" sx={{ color: '#52b788', fontWeight: 700 }}>SGCPD</Typography>
      </Toolbar>
    </AppBar>
  )
}
