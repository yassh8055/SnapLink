import { Outlet } from '@tanstack/react-router'
import Navbar from './pages/Navbar'

const App = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

export default App