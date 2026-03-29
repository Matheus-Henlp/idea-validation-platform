import { Route, Routes } from 'react-router-dom'
import { setToken } from './api'
import DashboardLayout from './components/DashboardLayout'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import CreateIdea from './pages/CreateIdea'
import IdeaDetails from './pages/IdeaDetails'

export default function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogged={(token) => setToken(token)} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create" element={<CreateIdea />} />
        <Route path="/ideas/:id" element={<IdeaDetails />} />
      </Routes>
    </DashboardLayout>
  )
}
