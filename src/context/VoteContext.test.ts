import { describe, it, expect } from 'vitest'
import { voteReducer } from './VoteContext'
import type { VoteState } from '../types'

const baseState: VoteState = {
  items: [
    { id: '1', name: 'React',      category: 'Frameworks', votes: 2, userVoted: false },
    { id: '2', name: 'TypeScript', category: 'Languages',  votes: 1, userVoted: true  },
  ],
}

describe('voteReducer', () => {
  it('VOTE increments votes and sets userVoted to true', () => {
    const next = voteReducer(baseState, { type: 'VOTE', id: '1' })
    const item = next.items.find(i => i.id === '1')!
    expect(item.votes).toBe(3)
    expect(item.userVoted).toBe(true)
  })

  it('VOTE does not affect other items', () => {
    const next = voteReducer(baseState, { type: 'VOTE', id: '1' })
    const other = next.items.find(i => i.id === '2')!
    expect(other.votes).toBe(1)
  })

  it('UNVOTE decrements votes and sets userVoted to false', () => {
    const next = voteReducer(baseState, { type: 'UNVOTE', id: '2' })
    const item = next.items.find(i => i.id === '2')!
    expect(item.votes).toBe(0)
    expect(item.userVoted).toBe(false)
  })

  it('UNVOTE does not go below 0', () => {
    const stateWithZero: VoteState = {
      items: [{ id: '1', name: 'React', category: 'Frameworks', votes: 0, userVoted: false }],
    }
    const next = voteReducer(stateWithZero, { type: 'UNVOTE', id: '1' })
    expect(next.items[0].votes).toBe(0)
  })

  it('RESET_ALL sets all votes to 0 and userVoted to false', () => {
    const next = voteReducer(baseState, { type: 'RESET_ALL' })
    next.items.forEach(item => {
      expect(item.votes).toBe(0)
      expect(item.userVoted).toBe(false)
    })
  })

  it('returns same state for unknown action', () => {
    // @ts-expect-error testing unknown action
    const next = voteReducer(baseState, { type: 'UNKNOWN' })
    expect(next).toBe(baseState)
  })
})
