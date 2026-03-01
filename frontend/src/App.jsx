import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import CharacterCard from './components/CharacterCard'
import Foodspage from './foodspage'
import "./index.css";
function App() {


  return (
    <div className = "py-2 px-6">

    <Foodspage/>

    </div>
  )
}

export default App
