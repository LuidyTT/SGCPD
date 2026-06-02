export const TAGS = [
  'Trabalho', 'Pessoal', 'Estudo', 'Ideias', 'Projetos',
  'Saúde', 'Finanças', 'Receitas', 'Viagem', 'Tecnologia',
]

// Demo credentials — mock data only, not for production use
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
    id: 'note-001-kickoff',
    userId: '1',
    title: 'Reunião de Kickoff do Projeto',
    content: 'Discutir escopo do SGCPD com a equipe. Pontos principais: definir tecnologias, dividir tarefas, estabelecer cronograma de entregas até 07/06.',
    tags: ['Trabalho', 'Projetos'],
    pinned: true,
    createdAt: '2026-05-20T08:00:00.000Z',
    updatedAt: '2026-05-28T10:00:00.000Z',
  },
  {
    id: 'note-002-ideias',
    userId: '1',
    title: 'Ideias para Interface do SGCPD',
    content: 'Inspiração no Evernote: sidebar escura, cards para notas, chips para tags, busca global no topo. Usar MUI com tema verde.',
    tags: ['Ideias', 'Tecnologia', 'Projetos'],
    pinned: false,
    createdAt: '2026-05-22T14:00:00.000Z',
    updatedAt: '2026-05-22T14:00:00.000Z',
  },
  {
    id: 'note-003-compras',
    userId: '1',
    title: 'Lista de Compras do Mês',
    content: 'Arroz, feijão, macarrão, azeite, frango, legumes, frutas da estação, pão integral, leite, ovos.',
    tags: ['Pessoal'],
    pinned: false,
    createdAt: '2026-05-25T11:00:00.000Z',
    updatedAt: '2026-05-25T11:00:00.000Z',
  },
  {
    id: 'note-004-resumo',
    userId: '1',
    title: 'Resumo: Construção de Software II',
    content: 'Principais tópicos: componentização, responsividade Mobile-First, persistência de dados, UX/UI. Critérios: funcionalidade 50%, design 20%, responsividade 20%, docs 10%.',
    tags: ['Estudo', 'Trabalho'],
    pinned: true,
    createdAt: '2026-05-28T09:00:00.000Z',
    updatedAt: '2026-05-30T16:00:00.000Z',
  },
  {
    id: 'note-005-treino',
    userId: '1',
    title: 'Plano de Treino - Junho',
    content: 'Segunda: peito + tríceps. Terça: costas + bíceps. Quarta: pernas. Quinta: ombros. Sexta: cardio 30min. Sábado: abdômen. Domingo: descanso.',
    tags: ['Saúde', 'Pessoal'],
    pinned: false,
    createdAt: '2026-05-31T07:30:00.000Z',
    updatedAt: '2026-05-31T07:30:00.000Z',
  },
  {
    id: 'note-006-receita',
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
