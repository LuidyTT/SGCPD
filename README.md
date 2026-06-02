# SGCPD — Sistema de Gerenciamento de Conteúdo Pessoal Dinâmico

Sistema web para gerenciamento de notas e conteúdo pessoal, inspirado no Evernote.  
Desenvolvido como Projeto Final — **Construção de Software II**, FATESG 2026/01.

## Funcionalidades

| Funcionalidade | Status |
|---|---|
| CRUD de Usuários (criar, editar, excluir) | ✅ |
| CRUD de Notas/Conteúdo (criar, editar, excluir) | ✅ |
| Notas fixadas (pin no topo) | ✅ |
| Categorização por Tags | ✅ |
| Busca por texto (título, conteúdo, tags) | ✅ |
| Filtro por tag/categoria | ✅ |
| Design responsivo Mobile-First | ✅ |
| Persistência de dados (localStorage) | ✅ |

## Tecnologias

| Tecnologia | Uso |
|---|---|
| React 18 + Vite 5 | Framework e bundler |
| MUI v6 (Material UI) | Componentes e design system |
| React Router v6 | Navegação SPA |
| Context API | Estado global (Auth + Notes) |
| date-fns | Formatação de datas em pt-BR |
| uuid | Geração de IDs únicos |
| localStorage | Persistência de dados no navegador |

## Pré-requisitos

- **Node.js** 18 ou superior
- **npm** 9 ou superior

## Instalação e Execução

```bash
# Clone o repositório
git clone <url-do-repositório>

# Entre na pasta do frontend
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
npm run build    # gera arquivos em frontend/dist/
npm run preview  # serve o build localmente
```

## Credenciais de Demonstração

| E-mail | Senha | Perfil |
|---|---|---|
| admin@sgcpd.com | 123456 | Administrador (acessa gerenciamento de usuários) |
| maria@email.com | 123456 | Usuário comum |
| joao@email.com | 123456 | Usuário comum |

> **Nota:** Os dados são persistidos no `localStorage` do navegador entre sessões.  
> Para reiniciar os dados de demonstração, acesse DevTools → Application → Local Storage → limpar tudo com prefixo `sgcpd_`.

## Estrutura do Projeto

```
SGCPD/
├── frontend/               # Aplicação React
│   └── src/
│       ├── context/        # Estado global (AuthContext, NotesContext)
│       ├── data/           # Dados mock e helpers localStorage
│       ├── components/
│       │   ├── layout/     # Sidebar, TopBar, AppLayout
│       │   ├── notes/      # NoteCard, NoteList, NoteEditorDialog
│       │   ├── search/     # SearchBar com filtro de tags
│       │   └── users/      # UserList, UserFormDialog (admin)
│       └── pages/          # LoginPage, NotesPage, UsersPage
└── README.md
```

## Integrantes do Grupo

- [Nome do Integrante 1]
- [Nome do Integrante 2]
