import React, { useState } from 'react'
import {
  Box, Card, CardContent, Typography, TextField, Button,
  Alert, Tabs, Tab, InputAdornment, IconButton,
} from '@mui/material'
import { Visibility, VisibilityOff, Lock } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      if (tab === 0) {
        await login(form.email, form.password)
      } else {
        if (!form.name.trim()) throw new Error('Nome é obrigatório.')
        if (form.password.length < 6) throw new Error('Senha deve ter ao menos 6 caracteres.')
        await register(form.name, form.email, form.password)
      }
      navigate('/notes')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #52b788 100%)',
      p: 2,
    }}>
      <Card sx={{ width: '100%', maxWidth: 420 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <Lock color="primary" sx={{ fontSize: 32 }} />
            <Box>
              <Typography variant="h5" color="primary.dark">SGCPD</Typography>
              <Typography variant="caption" color="text.secondary">Gerenciador de Conteúdo Pessoal</Typography>
            </Box>
          </Box>

          <Tabs value={tab} onChange={(_, v) => { setTab(v); setError('') }} sx={{ mb: 3 }}>
            <Tab label="Entrar" />
            <Tab label="Criar Conta" />
          </Tabs>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {tab === 1 && (
              <TextField label="Nome completo" name="name" value={form.name} onChange={handleChange} required fullWidth autoFocus />
            )}
            <TextField label="E-mail" name="email" type="email" value={form.email} onChange={handleChange} required fullWidth autoFocus={tab === 0} />
            <TextField
              label="Senha" name="password" type={showPassword ? 'text' : 'password'}
              value={form.password} onChange={handleChange} required fullWidth
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(s => !s)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button type="submit" variant="contained" size="large" disabled={loading} fullWidth sx={{ mt: 1 }}>
              {loading ? 'Aguarde...' : tab === 0 ? 'Entrar' : 'Criar Conta'}
            </Button>
          </Box>

          {tab === 0 && (
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2, textAlign: 'center' }}>
              Demo: admin@sgcpd.com / 123456
            </Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}
