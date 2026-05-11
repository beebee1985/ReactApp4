import type { VotableItem } from '../types'
import './VoteItem.css'

interface Props {
  item: VotableItem
  onVote: (id: string) => void
  onUnvote: (id: string) => void
}

/**
 * Reusable card for a single votable item.
 * Renders the item name, current vote count, and a toggle vote button.
 */
export function VoteItem({ item, onVote, onUnvote }: Props) {
  const handleClick = () => {
    if (item.userVoted) {
      onUnvote(item.id)
    } else {
      onVote(item.id)
    }
  }

  return (
    <div className={`vote-item ${item.userVoted ? 'vote-item--voted' : ''}`}>
      <span className="vote-item__name">{item.name}</span>
      <div className="vote-item__controls">
        <span className="vote-item__count" aria-label={`${item.votes} votes`}>
          {item.votes}
        </span>
        <button
          className={`vote-item__btn ${item.userVoted ? 'vote-item__btn--active' : ''}`}
          onClick={handleClick}
          aria-pressed={item.userVoted}
        >
          {item.userVoted ? '▲ Voted' : '▲ Vote'}
        </button>
      </div>
    </div>
  )
}
