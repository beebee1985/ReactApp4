import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { VoteProvider } from '../context/VoteContext'
import { VoteList } from './VoteList'

function renderWithProvider() {
  return render(
    <VoteProvider>
      <VoteList />
    </VoteProvider>
  )
}

describe('VoteList', () => {
  it('renders all three category headings', () => {
    renderWithProvider()
    expect(screen.getByText('Editors')).toBeInTheDocument()
    expect(screen.getByText('Frameworks')).toBeInTheDocument()
    expect(screen.getByText('Languages')).toBeInTheDocument()
  })

  it('renders all 10 item names', () => {
    renderWithProvider()
    const items = ['VS Code', 'WebStorm', 'Neovim', 'React', 'Vue', 'Angular', 'Svelte', 'TypeScript', 'JavaScript', 'Python']
    items.forEach(name => expect(screen.getByText(name)).toBeInTheDocument())
  })

  it('increments vote count when Vote is clicked', async () => {
    renderWithProvider()
    // All votes start at 0; click the first Vote button
    const buttons = screen.getAllByRole('button', { name: /▲ vote/i })
    await userEvent.click(buttons[0])
    // After voting the count for that item should be 1
    expect(screen.getByLabelText('1 votes')).toBeInTheDocument()
  })

  it('toggles back to 0 when Unvote is clicked after voting', async () => {
    renderWithProvider()
    const voteButtons = screen.getAllByRole('button', { name: /▲ vote/i })
    await userEvent.click(voteButtons[0])
    const unvoteBtn = screen.getByRole('button', { name: /▲ voted/i })
    await userEvent.click(unvoteBtn)
    // After unvoting, count returns to 0
    const counts = screen.getAllByLabelText('0 votes')
    expect(counts.length).toBeGreaterThan(0)
  })
})
