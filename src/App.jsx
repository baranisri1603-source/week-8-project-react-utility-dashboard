import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [randomNumber, setRandomNumber] = useState(null)

  const generateRandomNumber = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1)
  }

  return (
    <main className="app">
      <header className="page-header">
        <p className="eyebrow">A little practice with React</p>
        <h1>State &amp; play</h1>
        <p className="page-description">
          Two small tools to explore state, events, and conditional rendering.
        </p>
      </header>

      <div className="tools">
        <section className="tool-card counter-card" aria-labelledby="counter-title">
          <div className="card-heading">
            <span className="card-icon" aria-hidden="true">01</span>
            <div>
              <p className="card-label">Keep track</p>
              <h2 id="counter-title">Counter</h2>
            </div>
          </div>

          <div className="counter-display" aria-live="polite">{count}</div>
          <p className={`status-message${count === 0 ? ' is-visible' : ''}`} aria-live="polite">
            {count === 0 ? 'Minimum limit reached' : '\u00a0'}
          </p>

          <div className="button-row">
            <button className="button button-secondary" onClick={() => setCount((value) => Math.max(0, value - 1))}>
              Decrement
            </button>
            <button className="button button-primary" onClick={() => setCount((value) => value + 1)}>
              Increment
            </button>
            <button className="button button-reset" onClick={() => setCount(0)}>
              Reset
            </button>
          </div>
        </section>

        <section className="tool-card random-card" aria-labelledby="random-title">
          <div className="card-heading">
            <span className="card-icon" aria-hidden="true">02</span>
            <div>
              <p className="card-label">Leave it to chance</p>
              <h2 id="random-title">Random number</h2>
            </div>
          </div>

          <div className="random-display" aria-live="polite">
            {randomNumber === null
              ? <span className="empty-state">No number generated yet</span>
              : randomNumber}
          </div>
          <p className="range-hint">A fresh number from 1 to 100</p>

          <button className="button button-primary generate-button" onClick={generateRandomNumber}>
            Generate random number
            <span aria-hidden="true">↗</span>
          </button>
        </section>
      </div>

      <footer className="page-footer">Built with curiosity &amp; <code>useState</code></footer>
    </main>
  )
}

export default App
