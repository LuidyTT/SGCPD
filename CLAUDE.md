# SGCPD — Sistema de Gerenciamento de Conteúdo Pessoal Dinâmico

Projeto Final — Construção de Software II, FATESG 2026/01.
Sistema de notas pessoais inspirado no Evernote.

## Stack

- **Frontend:** React 18 + Vite 5, dentro de `frontend/`
- **UI:** MUI v6 (`@mui/material` + `@mui/icons-material`)
- **Roteamento:** React Router v6
- **Estado global:** Context API (`AuthContext` + `NotesContext`)
- **Persistência:** localStorage (fase de protótipo — sem backend)
- **Datas:** date-fns com locale pt-BR

## Comandos

```bash
cd frontend
npm install        # instalar dependências
npm run dev        # dev server em http://localhost:5173
npm run build      # build de produção
npm run preview    # preview do build
```

## Credenciais de Demo

| E-mail            | Senha  | Perfil        |
|-------------------|--------|---------------|
| admin@sgcpd.com   | 123456 | Administrador |
| maria@email.com   | 123456 | Usuário       |
| joao@email.com    | 123456 | Usuário       |

## Estrutura de Arquivos

```
frontend/src/
├── main.jsx                          # entry point ReactDOM
├── App.jsx                           # Router + Providers (ThemeProvider → AuthProvider → AppRoutes)
├── theme.js                          # tema MUI: verde primário (#2d6a4f), sidebar escura (#1b2a35)
├── data/
│   └── mockData.js                   # seed data, helpers load/save localStorage, export TAGS[]
├── context/
│   ├── AuthContext.jsx               # currentUser, users[], login/logout/register, addUser/updateUser/deleteUser
│   └── NotesContext.jsx              # notes[], searchText, activeTag, usedTags, addNote/updateNote/deleteNote/togglePin
├── components/
│   ├── layout/
│   │   ├── AppLayout.jsx             # Drawer responsivo: permanent(md+) / temporary(mobile)
│   │   ├── Sidebar.jsx               # navegação lateral escura + avatar + logout; exporta DRAWER_WIDTH=240
│   │   └── TopBar.jsx                # AppBar só mobile com hamburguer
│   ├── notes/
│   │   ├── NoteCard.jsx              # card com preview 120 chars, pin, edit, delete
│   │   ├── NoteList.jsx              # Grid xs=12 sm=6 lg=4 + empty state
│   │   └── NoteEditorDialog.jsx      # Dialog criar/editar: title, content, Autocomplete de TAGS
│   ├── search/
│   │   └── SearchBar.jsx             # TextField + chips de tags (usa useNotes)
│   └── users/
│       ├── UserList.jsx              # Table com avatar, email, role chip, data, ações
│       └── UserFormDialog.jsx        # Dialog criar/editar usuário com validação
└── pages/
    ├── LoginPage.jsx                 # card centralizado com gradient verde, tabs Entrar/Criar Conta
    ├── NotesPage.jsx                 # dashboard principal: SearchBar + NoteList + FAB mobile
    └── UsersPage.jsx                 # admin: UserList + UserFormDialog + confirmação de exclusão
```

## Arquitetura e Decisões

### Roteamento e Proteção
- `ProtectedRoute` redireciona para `/login` se não autenticado
- `adminOnly` prop em `ProtectedRoute` redireciona não-admins para `/notes`
- Rota `/users` só aparece no Sidebar para `role === 'admin'`

### Estado e Persistência
- `AuthContext` gerencia `currentUser` (sem campo `password`) e lista `users[]` (com `password`, apenas em memória/localStorage)
- `NotesContext` filtra notas: admin vê todas, usuário comum só as próprias (`userId === currentUser.id`)
- `filteredNotes` é derivado via `useMemo` — notas fixadas aparecem primeiro, depois por `updatedAt` decrescente

### Dados Mock
- `frontend/src/data/mockData.js` faz seed automático no primeiro acesso (`seedIfEmpty()`)
- Chaves localStorage: `sgcpd_users`, `sgcpd_notes`, `sgcpd_current_user`
- Para resetar: limpar localStorage no DevTools (Application > Local Storage)

### Responsividade
- Sidebar: `permanent` em `md+`, `temporary` (Drawer deslizante) em mobile
- Grid de notas: `xs=12 sm=6 lg=4` (1/2/3 colunas)
- Botão "Nova Nota": oculto em mobile, substituído por FAB fixo no canto inferior direito

### Tema
- Primário: `#2d6a4f` (verde escuro)
- Primário claro: `#52b788`
- Fundo sidebar: `#1b2a35` (azul-escuro slate)
- Definido em `frontend/src/theme.js` via `createTheme`

## Plano de Implementação

Ver [docs/superpowers/plans/2026-06-01-sgcpd-frontend.md](docs/superpowers/plans/2026-06-01-sgcpd-frontend.md)

## Requisitos Acadêmicos (FATESG)

| Critério | Peso | Cobertura |
|----------|------|-----------|
| Funcionalidade (CRUD completo) | 50% | CRUD usuários + notas + tags + busca |
| Design e UX | 20% | MUI theme, feedback visual, dialogs, empty states |
| Responsividade | 20% | Mobile-First, drawer, grid responsivo, FAB |
| README/Documentação | 10% | README.md com setup, credenciais, funcionalidades |
