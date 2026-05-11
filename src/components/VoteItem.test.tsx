import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { VoteItem } from './VoteItem'
import type { VotableItem } from '../types'

const baseItem: VotableItem = {
  id: '1',
  name: 'React',
  category: 'Frameworks',
  votes: 3,
  userVoted: false,
}

describe('VoteItem', () => {
  it('renders the item name and vote count', () => {
    render(<VoteItem item={baseItem} onVote={vi.fn()} onUnvote={vi.fn()} />)
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByLabelText('3 votes')).toBeInTheDocument()
  })

  it('shows "Vote" button when user has not voted', () => {
    render(<VoteItem item={baseItem} onVote={vi.fn()} onUnvote={vi.fn()} />)
    expect(screen.getByRole('button', { name: /vote/i })).toHaveAttribute('aria-pressed', 'false')
  })

  it('shows "Voted" button when user has voted', () => {
    const votedItem = { ...baseItem, userVoted: true }
    render(<VoteItem item={votedItem} onVote={vi.fn()} onUnvote={vi.fn()} />)
    expect(screen.getByRole('button', { name: /voted/i })).toHaveAttribute('aria-pressed', 'true')
  })

  it('calls onVote with item id when user clicks Vote', async () => {
    const onVote = vi.fn()
    render(<VoteItem item={baseItem} onVote={onVote} onUnvote={vi.fn()} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onVote).toHaveBeenCalledWith('1')
  })

  it('calls onUnvote with item id when user clicks Unvote', async () => {
    const onUnvote = vi.fn()
    const votedItem = { ...baseItem, userVoted: true }
    render(<VoteItem item={votedItem} onVote={vi.fn()} onUnvote={onUnvote} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onUnvote).toHaveBeenCalledWith('1')
  })

  it('applies voted CSS class when userVoted is true', () => {
    const votedItem = { ...baseItem, userVoted: true }
    const { container } = render(<VoteItem item={votedItem} onVote={vi.fn()} onUnvote={vi.fn()} />)
    expect(container.firstChild).toHaveClass('vote-item--voted')
  })
})
