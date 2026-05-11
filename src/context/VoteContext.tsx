import { createContext, useContext, useReducer, type ReactNode } from 'react'
import type { VoteAction, VotableItem, VoteState } from '../types'

const initialItems: VotableItem[] = [
  { id: '1', name: 'VS Code',      category: 'Editors',    votes: 0, userVoted: false },
  { id: '2', name: 'WebStorm',     category: 'Editors',    votes: 0, userVoted: false },
  { id: '3', name: 'Neovim',       category: 'Editors',    votes: 0, userVoted: false },
  { id: '4', name: 'React',        category: 'Frameworks', votes: 0, userVoted: false },
  { id: '5', name: 'Vue',          category: 'Frameworks', votes: 0, userVoted: false },
  { id: '6', name: 'Angular',      category: 'Frameworks', votes: 0, userVoted: false },
  { id: '7', name: 'Svelte',       category: 'Frameworks', votes: 0, userVoted: false },
  { id: '8', name: 'TypeScript',   category: 'Languages',  votes: 0, userVoted: false },
  { id: '9', name: 'JavaScript',   category: 'Languages',  votes: 0, userVoted: false },
  { id: '10', name: 'Python',      category: 'Languages',  votes: 0, userVoted: false },
]

const initialState: VoteState = { items: initialItems }

export function voteReducer(state: VoteState, action: VoteAction): VoteState {
  switch (action.type) {
    case 'VOTE':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.id
            ? { ...item, votes: item.votes + 1, userVoted: true }
            : item
        ),
      }
    case 'UNVOTE':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.id
            ? { ...item, votes: Math.max(0, item.votes - 1), userVoted: false }
            : item
        ),
      }
    case 'RESET_ALL':
      return {
        ...state,
        items: state.items.map(item => ({ ...item, votes: 0, userVoted: false })),
      }
    default:
      return state
  }
}

interface VoteContextValue {
  state: VoteState
  vote: (id: string) => void
  unvote: (id: string) => void
  resetAll: () => void
}

const VoteContext = createContext<VoteContextValue | null>(null)

export function VoteProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(voteReducer, initialState)

  const vote   = (id: string) => dispatch({ type: 'VOTE',   id })
  const unvote = (id: string) => dispatch({ type: 'UNVOTE', id })
  const resetAll = ()         => dispatch({ type: 'RESET_ALL' })

  return (
    <VoteContext.Provider value={{ state, vote, unvote, resetAll }}>
      {children}
    </VoteContext.Provider>
  )
}

/** Must be used inside <VoteProvider> */
export function useVote() {
  const ctx = useContext(VoteContext)
  if (!ctx) throw new Error('useVote must be used within a VoteProvider')
  return ctx
}
