import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Bottles from './components/Bottles'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h2>Memorable Water bottle Fair</h2>
      <Bottles></Bottles>
    </>
  )
}

export default App
