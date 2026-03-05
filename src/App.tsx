import { RouterProvider } from 'react-router-dom'
import { IconContext } from 'react-icons';
import { ToastContainer } from 'react-toastify'
import { router } from './router/router'
import './App.css'

function App() {
  
  return (
    <>
      <IconContext.Provider value={{ color: 'black', size: '18px' }}>
        <RouterProvider router={router} />
      </IconContext.Provider>
      <ToastContainer />
    </>
  )
}

export default App
