import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CharacterCard from './components/CharacterCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CharacterCard name="jiratchaya"/>
    </>
  )
}

export default App
