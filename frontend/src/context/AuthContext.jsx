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
    if (stored) {
      const { password: _, ...safe } = stored
      setCurrentUser(safe)
    }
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
    const parts = name.trim().split(/\s+/)
    const avatar = (parts.length >= 2
      ? parts[0][0] + parts[parts.length - 1][0]
      : name.substring(0, 2)
    ).toUpperCase()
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
    const parts = name.trim().split(/\s+/)
    const avatar = (parts.length >= 2
      ? parts[0][0] + parts[parts.length - 1][0]
      : name.substring(0, 2)
    ).toUpperCase()
    const newUser = { id: uuidv4(), name, email, password, role, avatar, createdAt: new Date().toISOString() }
    const updated = [...all, newUser]
    saveUsers(updated)
    setUsers(updated)
    const { password: _, ...safe } = newUser
    return safe
  }

  function updateUser(id, changes) {
    const all = getUsers()
    const updated = all.map(u => {
      if (u.id !== id) return u
      const merged = { ...u, ...changes }
      if (changes.name) {
        const parts = changes.name.trim().split(/\s+/)
        merged.avatar = (parts.length >= 2
          ? parts[0][0] + parts[parts.length - 1][0]
          : changes.name.substring(0, 2)
        ).toUpperCase()
      }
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
