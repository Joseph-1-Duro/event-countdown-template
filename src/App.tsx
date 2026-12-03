import { Countdown } from './components/Countdown/Countdown'
import { FAKE_EVENT } from './features/events'
import './App.css'

function App() {
  return (
    <main className="app">
      <Countdown event={FAKE_EVENT} />
    </main>
  )
}

export default App
