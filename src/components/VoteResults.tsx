import { useVote } from '../context/VoteContext'
import './VoteResults.css'

/**
 * Displays a ranked leaderboard of all items sorted by vote count (descending).
 * Only shows items that have at least one vote.
 */
export function VoteResults() {
  const { state, resetAll } = useVote()

  const ranked = [...state.items]
    .filter(item => item.votes > 0)
    .sort((a, b) => b.votes - a.votes)

  const totalVotes = state.items.reduce((sum, item) => sum + item.votes, 0)

  if (ranked.length === 0) {
    return (
      <aside className="vote-results vote-results--empty">
        <h2>Results</h2>
        <p>No votes yet — cast your first vote!</p>
      </aside>
    )
  }

  return (
    <aside className="vote-results">
      <h2>Results <span className="vote-results__total">({totalVotes} total votes)</span></h2>
      <ol className="vote-results__list">
        {ranked.map((item, index) => {
          const pct = totalVotes > 0 ? Math.round((item.votes / totalVotes) * 100) : 0
          return (
            <li key={item.id} className="vote-results__entry">
              <span className="vote-results__rank">#{index + 1}</span>
              <div className="vote-results__info">
                <span className="vote-results__name">{item.name}</span>
                <span className="vote-results__category">{item.category}</span>
              </div>
              <div className="vote-results__bar-wrap">
                <div
                  className="vote-results__bar"
                  style={{ width: `${pct}%` }}
                  role="progressbar"
                  aria-valuenow={item.votes}
                  aria-valuemin={0}
                  aria-valuemax={totalVotes}
                />
              </div>
              <span className="vote-results__votes">{item.votes}</span>
            </li>
          )
        })}
      </ol>
      <button className="vote-results__reset" onClick={resetAll}>
        Reset All Votes
      </button>
    </aside>
  )
}
