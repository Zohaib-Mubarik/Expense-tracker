import { SignedIn, SignedOut, SignInButton, useUser } from '@clerk/clerk-react'
import Header from './components/Header'
import './index.css'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import RecentExpenses from './components/RecentExpenses'
import Report from './components/Report'

function App() {
  const { user } = useUser()

  return (
    <div>
     <Header/> 

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expense" element={<RecentExpenses/>} />
        <Route path="/report" element={<Report/>} />
      </Routes>


    </div>
  

  )
}

export default App
  