import { useVote } from '../context/VoteContext'
import { VoteItem } from './VoteItem'
import './VoteList.css'

/**
 * Groups all votable items by category and renders a VoteItem for each.
 * Reads and dispatches from the global VoteContext.
 */
export function VoteList() {
  const { state, vote, unvote } = useVote()

  // Build a map of category → items
  const grouped = state.items.reduce<Record<string, typeof state.items>>(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = []
      acc[item.category].push(item)
      return acc
    },
    {}
  )

  return (
    <div className="vote-list">
      {Object.entries(grouped).map(([category, items]) => (
        <section key={category} className="vote-list__category">
          <h2 className="vote-list__heading">{category}</h2>
          <div className="vote-list__items">
            {items.map(item => (
              <VoteItem
                key={item.id}
                item={item}
                onVote={vote}
                onUnvote={unvote}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
