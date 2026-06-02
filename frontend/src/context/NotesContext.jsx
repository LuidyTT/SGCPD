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
    return [...result].sort((a, b) => {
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
    setAllNotes(prev => {
      const updated = [...prev, note]
      saveNotes(updated)
      return updated
    })
    return note
  }

  function updateNote(id, changes) {
    setAllNotes(prev => {
      const updated = prev.map(n =>
        n.id === id ? { ...n, ...changes, updatedAt: new Date().toISOString() } : n
      )
      saveNotes(updated)
      return updated
    })
  }

  function deleteNote(id) {
    setAllNotes(prev => {
      const updated = prev.filter(n => n.id !== id)
      saveNotes(updated)
      return updated
    })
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
