import { createContext, useContext, useState } from 'react'

export type PersonaMode = 'new' | 'active' | 'missed'

export interface UserProfile {
  name: string
  college: string
  degree: string
  gradYear: string
  track: string
  experienceLevel: string
  githubUsername: string
  linkedinUrl: string
  reminderTime: string
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Alex Chen',
  college: 'Stanford University',
  degree: 'B.S. Computer Science',
  gradYear: '2025',
  track: 'Frontend Engineering',
  experienceLevel: 'Intermediate',
  githubUsername: 'alexchen-dev',
  linkedinUrl: 'https://linkedin.com/in/alexchen',
  reminderTime: '09:00 AM',
}

interface UserContextType {
  persona: PersonaMode
  setPersona: (persona: PersonaMode) => void
  profile: UserProfile
  updateProfile: (partial: Partial<UserProfile>) => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [persona, setPersonaState] = useState<PersonaMode>(() => {
    return (localStorage.getItem('abtalks_persona') as PersonaMode) || 'active'
  })

  const [profile, setProfileState] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('abtalks_profile')
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE
  })

  const setPersona = (newPersona: PersonaMode) => {
    setPersonaState(newPersona)
    localStorage.setItem('abtalks_persona', newPersona)
  }

  const updateProfile = (partial: Partial<UserProfile>) => {
    setProfileState((prev) => {
      const updated = { ...prev, ...partial }
      localStorage.setItem('abtalks_profile', JSON.stringify(updated))
      return updated
    })
  }

  return (
    <UserContext.Provider value={{ persona, setPersona, profile, updateProfile }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
