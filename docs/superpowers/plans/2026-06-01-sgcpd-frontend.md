# SGCPD Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build um SPA responsivo com React + MUI para o SGCPD, cobrindo 100% dos requisitos funcionais e acadêmicos com dados mockados via localStorage.

**Architecture:** Single-page application com React 18 + Vite, MUI v6 para componentes e tema personalizado verde-escuro (inspirado no Evernote), React Router v6 para navegação, Context API (AuthContext + NotesContext) para estado global. Persistência simulada via localStorage — sem backend nesta fase de protótipo.

**Tech Stack:** React 18, Vite 5, MUI v6 (@mui/material + @mui/icons-material), React Router v6, date-fns, uuid

---

## Mapa de Arquivos

```
SGCPD/
├── frontend/                               ← raiz do app React
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx                        ← entry point React DOM
│       ├── App.jsx                         ← Router + Providers
│       ├── theme.js                        ← tema MUI customizado
│       ├── data/
│       │   └── mockData.js                 ← seed data + helpers localStorage
│       ├── context/
│       │   ├── AuthContext.jsx             ← estado de autenticação + CRUD usuários
│       │   └── NotesContext.jsx            ← CRUD notas + busca + filtro
│       ├── components/
│       │   ├── layout/
│       │   │   ├── AppLayout.jsx           ← shell principal (sidebar + outlet)
│       │   │   ├── Sidebar.jsx             ← nav lateral com drawer responsivo
│       │   │   └── TopBar.jsx              ← AppBar mobile com hamburguer
│       │   ├── notes/
│       │   │   ├── NoteCard.jsx            ← card de preview de nota
│       │   │   ├── NoteList.jsx            ← grid de NoteCards + empty state
│       │   │   └── NoteEditorDialog.jsx    ← modal criar/editar nota
│       │   ├── search/
│       │   │   └── SearchBar.jsx           ← busca por texto + chips de tag
│       │   └── users/
│       │       ├── UserList.jsx            ← tabela de usuários (admin)
│       │       └── UserFormDialog.jsx      ← modal criar/editar usuário
│       └── pages/
│           ├── LoginPage.jsx               ← login + registro (toggle tabs)
│           ├── NotesPage.jsx               ← dashboard principal de notas
│           └── UsersPage.jsx               ← gerenciamento de usuários (admin)
├── CLAUDE.md
├── README.md
└── docs/superpowers/plans/
    └── 2026-06-01-sgcpd-frontend.md        ← este arquivo
```

---

## Task 1: Scaffold React + Vite + MUI

**Files:**
- Create: `frontend/` (diretório via npm create vite)
- Create: `frontend/index.html`
- Create: `frontend/src/main.jsx`

- [ ] **Step 1: Criar o projeto Vite dentro de `frontend/`**

```bash
cd f:/Development/java-workspace/SGCPD
npm create vite@latest frontend -- --template react
cd frontend
```

- [ ] **Step 2: Instalar dependências MUI e auxiliares**

```bash
npm install @mui/material @mui/icons-material @emotion/react @emotion/styled react-router-dom uuid date-fns
```

- [ ] **Step 3: Substituir `frontend/index.html`**

```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#2d6a4f" />
    <title>SGCPD - Gerenciador de Conteúdo Pessoal</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 4: Substituir `frontend/src/main.jsx`**

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- [ ] **Step 5: Verificar que o servidor sobe**

```bash
npm run dev
```
Esperado: servidor em http://localhost:5173 sem erros no console.

- [ ] **Step 6: Commit**

```bash
git add frontend/
git commit -m "feat: scaffold React + Vite frontend"
```

---

## Task 2: Tema MUI Customizado

**Files:**
- Create: `frontend/src/theme.js`

- [ ] **Step 1: Criar tema verde escuro inspirado no Evernote**

```js
// frontend/src/theme.js
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#2d6a4f',
      light: '#52b788',
      dark: '#1b4332',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#74c69d',
      light: '#b7e4c7',
      dark: '#40916c',
    },
    background: {
      default: '#f8f9fa',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', borderRadius: 8, fontWeight: 600 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 500 } },
    },
  },
})

export default theme
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/theme.js
git commit -m "feat: add MUI custom green theme"
```

---

## Task 3: Camada de Dados Mock

**Files:**
- Create: `frontend/src/data/mockData.js`

- [ ] **Step 1: Criar seed data + helpers localStorage**

```js
// frontend/src/data/mockData.js
import { v4 as uuidv4 } from 'uuid'

export const TAGS = [
  'Trabalho', 'Pessoal', 'Estudo', 'Ideias', 'Projetos',
  'Saúde', 'Finanças', 'Receitas', 'Viagem', 'Tecnologia',
]

const initialUsers = [
  {
    id: '1',
    name: 'Admin Sistema',
    email: 'admin@sgcpd.com',
    password: '123456',
    role: 'admin',
    avatar: 'AS',
    createdAt: '2026-01-10T10:00:00.000Z',
  },
  {
    id: '2',
    name: 'Maria Silva',
    email: 'maria@email.com',
    password: '123456',
    role: 'user',
    avatar: 'MS',
    createdAt: '2026-02-15T14:30:00.000Z',
  },
  {
    id: '3',
    name: 'João Souza',
    email: 'joao@email.com',
    password: '123456',
    role: 'user',
    avatar: 'JS',
    createdAt: '2026-03-01T09:00:00.000Z',
  },
]

const initialNotes = [
  {
    id: uuidv4(),
    userId: '1',
    title: 'Reunião de Kickoff do Projeto',
    content: 'Discutir escopo do SGCPD com a equipe. Pontos principais: definir tecnologias, dividir tarefas, estabelecer cronograma de entregas até 07/06.',
    tags: ['Trabalho', 'Projetos'],
    pinned: true,
    createdAt: '2026-05-20T08:00:00.000Z',
    updatedAt: '2026-05-28T10:00:00.000Z',
  },
  {
    id: uuidv4(),
    userId: '1',
    title: 'Ideias para Interface do SGCPD',
    content: 'Inspiração no Evernote: sidebar escura, cards para notas, chips para tags, busca global no topo. Usar MUI com tema verde.',
    tags: ['Ideias', 'Tecnologia', 'Projetos'],
    pinned: false,
    createdAt: '2026-05-22T14:00:00.000Z',
    updatedAt: '2026-05-22T14:00:00.000Z',
  },
  {
    id: uuidv4(),
    userId: '1',
    title: 'Lista de Compras do Mês',
    content: 'Arroz, feijão, macarrão, azeite, frango, legumes, frutas da estação, pão integral, leite, ovos.',
    tags: ['Pessoal'],
    pinned: false,
    createdAt: '2026-05-25T11:00:00.000Z',
    updatedAt: '2026-05-25T11:00:00.000Z',
  },
  {
    id: uuidv4(),
    userId: '1',
    title: 'Resumo: Construção de Software II',
    content: 'Principais tópicos: componentização, responsividade Mobile-First, persistência de dados, UX/UI. Critérios: funcionalidade 50%, design 20%, responsividade 20%, docs 10%.',
    tags: ['Estudo', 'Trabalho'],
    pinned: true,
    createdAt: '2026-05-28T09:00:00.000Z',
    updatedAt: '2026-05-30T16:00:00.000Z',
  },
  {
    id: uuidv4(),
    userId: '1',
    title: 'Plano de Treino - Junho',
    content: 'Segunda: peito + tríceps. Terça: costas + bíceps. Quarta: pernas. Quinta: ombros. Sexta: cardio 30min. Sábado: abdômen. Domingo: descanso.',
    tags: ['Saúde', 'Pessoal'],
    pinned: false,
    createdAt: '2026-05-31T07:30:00.000Z',
    updatedAt: '2026-05-31T07:30:00.000Z',
  },
  {
    id: uuidv4(),
    userId: '2',
    title: 'Receita: Bolo de Cenoura',
    content: '3 cenouras médias, 3 ovos, 1 xícara de óleo, 2 xícaras de açúcar, 2 xícaras de farinha, 1 colher de fermento. Bater no liquidificador exceto farinha e fermento.',
    tags: ['Receitas', 'Pessoal'],
    pinned: false,
    createdAt: '2026-05-29T18:00:00.000Z',
    updatedAt: '2026-05-29T18:00:00.000Z',
  },
]

const KEYS = {
  users: 'sgcpd_users',
  notes: 'sgcpd_notes',
  currentUser: 'sgcpd_current_user',
}

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

export const getUsers = () => load(KEYS.users, initialUsers)
export const saveUsers = (users) => save(KEYS.users, users)
export const getNotes = () => load(KEYS.notes, initialNotes)
export const saveNotes = (notes) => save(KEYS.notes, notes)
export const getCurrentUser = () => load(KEYS.currentUser, null)
export const saveCurrentUser = (user) => {
  if (user) save(KEYS.currentUser, user)
  else localStorage.removeItem(KEYS.currentUser)
}

export function seedIfEmpty() {
  if (!localStorage.getItem(KEYS.users)) saveUsers(initialUsers)
  if (!localStorage.getItem(KEYS.notes)) saveNotes(initialNotes)
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/data/
git commit -m "feat: add mock data layer with localStorage persistence"
```

---

## Task 4: AuthContext (CRUD de Usuários)

**Files:**
- Create: `frontend/src/context/AuthContext.jsx`

- [ ] **Step 1: Criar AuthContext com login, logout, register e CRUD completo**

```jsx
// frontend/src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { getUsers, saveUsers, getCurrentUser, saveCurrentUser, seedIfEmpty } from '../data/mockData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    seedIfEmpty()
    setUsers(getUsers())
    const stored = getCurrentUser()
    if (stored) setCurrentUser(stored)
    setLoading(false)
  }, [])

  function login(email, password) {
    const all = getUsers()
    const user = all.find(u => u.email === email && u.password === password)
    if (!user) throw new Error('E-mail ou senha inválidos.')
    const { password: _, ...safe } = user
    setCurrentUser(safe)
    saveCurrentUser(safe)
    return safe
  }

  function register(name, email, password) {
    const all = getUsers()
    if (all.find(u => u.email === email)) throw new Error('E-mail já cadastrado.')
    const avatar = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    const newUser = { id: uuidv4(), name, email, password, role: 'user', avatar, createdAt: new Date().toISOString() }
    const updated = [...all, newUser]
    saveUsers(updated)
    setUsers(updated)
    const { password: _, ...safe } = newUser
    setCurrentUser(safe)
    saveCurrentUser(safe)
    return safe
  }

  function logout() {
    setCurrentUser(null)
    saveCurrentUser(null)
  }

  function addUser(name, email, password, role = 'user') {
    const all = getUsers()
    if (all.find(u => u.email === email)) throw new Error('E-mail já cadastrado.')
    const avatar = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    const newUser = { id: uuidv4(), name, email, password, role, avatar, createdAt: new Date().toISOString() }
    const updated = [...all, newUser]
    saveUsers(updated)
    setUsers(updated)
    return newUser
  }

  function updateUser(id, changes) {
    const all = getUsers()
    const updated = all.map(u => {
      if (u.id !== id) return u
      const merged = { ...u, ...changes }
      if (changes.name) merged.avatar = changes.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
      return merged
    })
    saveUsers(updated)
    setUsers(updated)
    if (currentUser?.id === id) {
      const { password: _, ...safe } = updated.find(u => u.id === id)
      setCurrentUser(safe)
      saveCurrentUser(safe)
    }
  }

  function deleteUser(id) {
    if (id === currentUser?.id) throw new Error('Não é possível deletar o usuário logado.')
    const updated = getUsers().filter(u => u.id !== id)
    saveUsers(updated)
    setUsers(updated)
  }

  return (
    <AuthContext.Provider value={{ currentUser, users, loading, login, logout, register, addUser, updateUser, deleteUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/context/AuthContext.jsx
git commit -m "feat: add AuthContext with full user CRUD and localStorage"
```

---

## Task 5: NotesContext (CRUD de Notas + Busca + Filtro)

**Files:**
- Create: `frontend/src/context/NotesContext.jsx`

- [ ] **Step 1: Criar NotesContext com CRUD, busca por texto e filtro por tag**

```jsx
// frontend/src/context/NotesContext.jsx
import React, { createContext, useContext, useState, useEffect, useMemo } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { getNotes, saveNotes } from '../data/mockData'
import { useAuth } from './AuthContext'

const NotesContext = createContext(null)

export function NotesProvider({ children }) {
  const { currentUser } = useAuth()
  const [allNotes, setAllNotes] = useState([])
  const [searchText, setSearchText] = useState('')
  const [activeTag, setActiveTag] = useState(null)

  useEffect(() => { setAllNotes(getNotes()) }, [])

  const userNotes = useMemo(() => {
    if (!currentUser) return []
    return currentUser.role === 'admin'
      ? allNotes
      : allNotes.filter(n => n.userId === currentUser.id)
  }, [allNotes, currentUser])

  const filteredNotes = useMemo(() => {
    let result = userNotes
    if (activeTag) result = result.filter(n => n.tags.includes(activeTag))
    if (searchText.trim()) {
      const q = searchText.toLowerCase()
      result = result.filter(n =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        n.tags.some(t => t.toLowerCase().includes(q))
      )
    }
    return result.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1
      if (!a.pinned && b.pinned) return 1
      return new Date(b.updatedAt) - new Date(a.updatedAt)
    })
  }, [userNotes, searchText, activeTag])

  function addNote(title, content, tags) {
    const note = {
      id: uuidv4(),
      userId: currentUser.id,
      title: title.trim(),
      content: content.trim(),
      tags,
      pinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const updated = [...allNotes, note]
    setAllNotes(updated)
    saveNotes(updated)
    return note
  }

  function updateNote(id, changes) {
    const updated = allNotes.map(n =>
      n.id === id ? { ...n, ...changes, updatedAt: new Date().toISOString() } : n
    )
    setAllNotes(updated)
    saveNotes(updated)
  }

  function deleteNote(id) {
    const updated = allNotes.filter(n => n.id !== id)
    setAllNotes(updated)
    saveNotes(updated)
  }

  function togglePin(id) {
    const note = allNotes.find(n => n.id === id)
    if (note) updateNote(id, { pinned: !note.pinned })
  }

  const usedTags = useMemo(() => {
    const set = new Set()
    userNotes.forEach(n => n.tags.forEach(t => set.add(t)))
    return Array.from(set).sort()
  }, [userNotes])

  return (
    <NotesContext.Provider value={{
      notes: filteredNotes,
      totalNotes: userNotes.length,
      searchText, setSearchText,
      activeTag, setActiveTag,
      usedTags,
      addNote, updateNote, deleteNote, togglePin,
    }}>
      {children}
    </NotesContext.Provider>
  )
}

export function useNotes() {
  const ctx = useContext(NotesContext)
  if (!ctx) throw new Error('useNotes must be used inside NotesProvider')
  return ctx
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/context/NotesContext.jsx
git commit -m "feat: add NotesContext with CRUD, search and tag filter"
```

---

## Task 6: App.jsx — Router + Providers

**Files:**
- Create: `frontend/src/App.jsx`

- [ ] **Step 1: Criar App com rotas protegidas e hierarquia de providers**

```jsx
// frontend/src/App.jsx
import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import theme from './theme'
import { AuthProvider, useAuth } from './context/AuthContext'
import { NotesProvider } from './context/NotesContext'
import LoginPage from './pages/LoginPage'
import NotesPage from './pages/NotesPage'
import UsersPage from './pages/UsersPage'
import AppLayout from './components/layout/AppLayout'

function ProtectedRoute({ children, adminOnly = false }) {
  const { currentUser, loading } = useAuth()
  if (loading) return null
  if (!currentUser) return <Navigate to="/login" replace />
  if (adminOnly && currentUser.role !== 'admin') return <Navigate to="/notes" replace />
  return children
}

function AppRoutes() {
  const { currentUser } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={currentUser ? <Navigate to="/notes" replace /> : <LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <NotesProvider>
              <AppLayout />
            </NotesProvider>
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/notes" replace />} />
        <Route path="notes" element={<NotesPage />} />
        <Route path="users" element={<ProtectedRoute adminOnly><UsersPage /></ProtectedRoute>} />
      </Route>
      <Route path="*" element={<Navigate to="/notes" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/App.jsx
git commit -m "feat: set up React Router with protected routes and nested providers"
```

---

## Task 7: LoginPage

**Files:**
- Create: `frontend/src/pages/LoginPage.jsx`

- [ ] **Step 1: Criar página de login com toggle para registro**

```jsx
// frontend/src/pages/LoginPage.jsx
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
        login(form.email, form.password)
      } else {
        if (!form.name.trim()) throw new Error('Nome é obrigatório.')
        if (form.password.length < 6) throw new Error('Senha deve ter ao menos 6 caracteres.')
        register(form.name, form.email, form.password)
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
```

- [ ] **Step 2: Testar no browser**

Abrir http://localhost:5173 — esperado: card de login com fundo gradiente verde, tabs "Entrar" / "Criar Conta", dica de credenciais de demo.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/pages/LoginPage.jsx
git commit -m "feat: add login/register page"
```

---

## Task 8: Layout — Sidebar + TopBar + AppLayout

**Files:**
- Create: `frontend/src/components/layout/Sidebar.jsx`
- Create: `frontend/src/components/layout/TopBar.jsx`
- Create: `frontend/src/components/layout/AppLayout.jsx`

- [ ] **Step 1: Criar `Sidebar.jsx`**

```jsx
// frontend/src/components/layout/Sidebar.jsx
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
```

- [ ] **Step 2: Criar `TopBar.jsx`**

```jsx
// frontend/src/components/layout/TopBar.jsx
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
```

- [ ] **Step 3: Criar `AppLayout.jsx`**

```jsx
// frontend/src/components/layout/AppLayout.jsx
import React, { useState } from 'react'
import { Box, useMediaQuery, useTheme, Toolbar } from '@mui/material'
import { Outlet } from 'react-router-dom'
import Sidebar, { DRAWER_WIDTH } from './Sidebar'
import TopBar from './TopBar'

export default function AppLayout() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <TopBar onMenuClick={() => setDrawerOpen(true)} />
      <Sidebar
        open={isMobile ? drawerOpen : true}
        onClose={() => setDrawerOpen(false)}
        variant={isMobile ? 'temporary' : 'permanent'}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: { md: `${DRAWER_WIDTH}px` },
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <Toolbar sx={{ display: { md: 'none' } }} />
        <Outlet />
      </Box>
    </Box>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add frontend/src/components/layout/
git commit -m "feat: add responsive layout with dark sidebar (permanent desktop / drawer mobile)"
```

---

## Task 9: SearchBar

**Files:**
- Create: `frontend/src/components/search/SearchBar.jsx`

- [ ] **Step 1: Criar SearchBar com busca por texto e chips de tags**

```jsx
// frontend/src/components/search/SearchBar.jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/search/SearchBar.jsx
git commit -m "feat: add search bar with tag filter chips"
```

---

## Task 10: NoteCard + NoteList

**Files:**
- Create: `frontend/src/components/notes/NoteCard.jsx`
- Create: `frontend/src/components/notes/NoteList.jsx`

- [ ] **Step 1: Criar `NoteCard.jsx`**

```jsx
// frontend/src/components/notes/NoteCard.jsx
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
```

- [ ] **Step 2: Criar `NoteList.jsx`**

```jsx
// frontend/src/components/notes/NoteList.jsx
import React from 'react'
import { Grid, Box, Typography } from '@mui/material'
import { NoteAltOutlined } from '@mui/icons-material'
import NoteCard from './NoteCard'
import { useNotes } from '../../context/NotesContext'

export default function NoteList({ onEdit, onDelete }) {
  const { notes } = useNotes()

  if (notes.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 10, color: 'text.secondary' }}>
        <NoteAltOutlined sx={{ fontSize: 64, opacity: 0.3, mb: 2 }} />
        <Typography variant="h6" gutterBottom>Nenhuma nota encontrada</Typography>
        <Typography variant="body2">Crie sua primeira nota ou ajuste os filtros de busca.</Typography>
      </Box>
    )
  }

  return (
    <Grid container spacing={2}>
      {notes.map(note => (
        <Grid item xs={12} sm={6} lg={4} key={note.id}>
          <NoteCard note={note} onEdit={onEdit} onDelete={onDelete} />
        </Grid>
      ))}
    </Grid>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/notes/NoteCard.jsx frontend/src/components/notes/NoteList.jsx
git commit -m "feat: add NoteCard with pin/edit/delete and NoteList with empty state"
```

---

## Task 11: NoteEditorDialog (Criar/Editar Nota)

**Files:**
- Create: `frontend/src/components/notes/NoteEditorDialog.jsx`

- [ ] **Step 1: Criar modal de criação/edição com autocomplete de tags**

```jsx
// frontend/src/components/notes/NoteEditorDialog.jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/notes/NoteEditorDialog.jsx
git commit -m "feat: add note editor dialog with tag autocomplete"
```

---

## Task 12: NotesPage (Dashboard Principal)

**Files:**
- Create: `frontend/src/pages/NotesPage.jsx`

- [ ] **Step 1: Criar NotesPage com FAB mobile e confirmação de exclusão**

```jsx
// frontend/src/pages/NotesPage.jsx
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
```

- [ ] **Step 2: Testar o fluxo completo de notas**

Login como admin@sgcpd.com / 123456:
- Grid de 5+ cards renderiza
- Busca por "projeto" filtra notas relevantes
- Clique em tag "Trabalho" filtra por tag
- "Nova Nota" abre editor; salvar cria card
- Editar abre com campos preenchidos
- Pin alterna borda e ícone
- Excluir exibe confirmação e remove card

- [ ] **Step 3: Commit**

```bash
git add frontend/src/pages/NotesPage.jsx
git commit -m "feat: add notes dashboard with full CRUD flow"
```

---

## Task 13: CRUD de Usuários (Admin)

**Files:**
- Create: `frontend/src/components/users/UserFormDialog.jsx`
- Create: `frontend/src/components/users/UserList.jsx`
- Create: `frontend/src/pages/UsersPage.jsx`

- [ ] **Step 1: Criar `UserFormDialog.jsx`**

```jsx
// frontend/src/components/users/UserFormDialog.jsx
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
```

- [ ] **Step 2: Criar `UserList.jsx`**

```jsx
// frontend/src/components/users/UserList.jsx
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
```

- [ ] **Step 3: Criar `UsersPage.jsx`**

```jsx
// frontend/src/pages/UsersPage.jsx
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
```

- [ ] **Step 4: Testar CRUD de usuários**

Login como admin@sgcpd.com, ir em "Usuários":
- Tabela com 3 usuários (avatar, email, perfil, data)
- "Novo Usuário" cria e aparece na tabela
- Editar abre com campos preenchidos
- Botão excluir do admin logado está desabilitado
- Excluir outro usuário exibe confirmação e remove

- [ ] **Step 5: Commit**

```bash
git add frontend/src/components/users/ frontend/src/pages/UsersPage.jsx
git commit -m "feat: add admin user management page with full CRUD"
```

---

## Task 14: Limpeza do Boilerplate Vite

**Files:**
- Modify: `frontend/src/index.css`
- Delete: `frontend/src/App.css`, `frontend/src/assets/react.svg`

- [ ] **Step 1: Substituir `frontend/src/index.css` com reset mínimo**

```css
/* frontend/src/index.css */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; }
```

- [ ] **Step 2: Remover arquivos do boilerplate**

```bash
rm frontend/src/App.css
rm frontend/src/assets/react.svg
```

- [ ] **Step 3: Confirmar que a app ainda funciona**

```bash
npm run dev
```
Esperado: login, notes e users funcionam sem erros no console.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: remove Vite boilerplate files"
```

---

## Task 15: README.md Completo

**Files:**
- Modify: `README.md` (raiz do projeto)

- [ ] **Step 1: Atualizar README.md com documentação completa**

Substituir o conteúdo atual de `README.md` por:

```markdown
# SGCPD - Sistema de Gerenciamento de Conteúdo Pessoal Dinâmico

Sistema web para gerenciamento de notas e conteúdo pessoal, inspirado no Evernote.
Desenvolvido como Projeto Final — Construção de Software II, FATESG 2026/01.

## Funcionalidades Implementadas

| Requisito | Status |
|-----------|--------|
| CRUD de Usuários (criar, editar, excluir) | ✅ |
| CRUD de Notas/Conteúdo (criar, editar, excluir) | ✅ |
| Categorização por Tags | ✅ |
| Busca por texto (título, conteúdo, tags) | ✅ |
| Filtro por categoria/tag | ✅ |
| Notas fixadas (pin) | ✅ |
| Design responsivo (Mobile-First) | ✅ |
| Persistência via localStorage | ✅ |

## Tecnologias

- **React 18** + **Vite 5** — framework e bundler
- **MUI v6** (Material UI) — componentes e design system
- **React Router v6** — navegação SPA
- **date-fns** — formatação de datas em pt-BR
- **uuid** — geração de IDs únicos
- **localStorage** — persistência de dados no navegador

## Pré-requisitos

- Node.js 18 ou superior
- npm 9 ou superior

## Instalação e Execução

```bash
# Clone o repositório
git clone <url-do-repositório>
cd SGCPD/frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse: **http://localhost:5173**

## Build para Produção

```bash
cd frontend
npm run build
npm run preview
```

## Credenciais de Demo

| E-mail | Senha | Perfil |
|--------|-------|--------|
| admin@sgcpd.com | 123456 | Administrador (acesso a Usuários) |
| maria@email.com | 123456 | Usuário comum |
| joao@email.com | 123456 | Usuário comum |

> Os dados persistem entre sessões via localStorage. Para reiniciar, limpe o armazenamento do navegador (DevTools > Application > Local Storage).

## Estrutura do Projeto

```
frontend/src/
├── context/          # Estado global (Auth + Notes)
├── components/       # Componentes reutilizáveis
│   ├── layout/       # Sidebar, TopBar, AppLayout
│   ├── notes/        # NoteCard, NoteList, NoteEditorDialog
│   ├── search/       # SearchBar com filtros de tag
│   └── users/        # UserList, UserFormDialog
└── pages/            # LoginPage, NotesPage, UsersPage
```

## Integrantes do Grupo

- [Nome do Integrante 1]
- [Nome do Integrante 2]
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: complete README with setup instructions and feature list"
```

---

## Self-Review — Cobertura dos Requisitos

| Requisito Funcional | Tarefa |
|---|---|
| CRUD de Usuário | Task 4 (AuthContext) + Task 13 (UsersPage) |
| CRUD de Conteúdo (notas) | Task 5 (NotesContext) + Task 10/11/12 |
| Categorização/Tags | Task 3 (TAGS seed) + Task 11 (Autocomplete) |
| Filtragem e Busca | Task 5 (filteredNotes) + Task 9 (SearchBar) |
| Interface Amigável | Tasks 7/8/10/12/13 (MUI + feedback visual) |
| Design Responsivo | Task 8 (drawer mobile) + Grid responsivo em todas as pages |
| Persistência | Task 3 (localStorage helpers) |
| README.md | Task 15 |

Sem placeholders. Assinaturas consistentes:
- `addNote(title, content, tags)` → Tasks 5 e 11
- `updateNote(id, changes)` → Tasks 5, 11, 12
- `note.{ id, userId, title, content, tags, pinned, createdAt, updatedAt }` → Tasks 3, 5, 10, 11, 12
- `user.{ id, name, email, password, role, avatar, createdAt }` → Tasks 3, 4, 13
