import { VoteProvider } from './context/VoteContext'
import { VoteList } from './components/VoteList'
import { VoteResults } from './components/VoteResults'
import './App.css'

/**
 * Root component. Wraps the entire app in VoteProvider so all child
 * components share the same voting state via Context + useReducer.
 */
function App() {
  return (
    <VoteProvider>
      <div className="app">
        <header className="app__header">
          <h1 className="app__title">Tech Tools Voting</h1>
          <p className="app__subtitle">
            Vote for your favourite editors, frameworks, and languages.
          </p>
        </header>
        <main className="app__main">
          <section className="app__voting">
            <VoteList />
          </section>
          <VoteResults />
        </main>
      </div>
    </VoteProvider>
  )
}

export default App
