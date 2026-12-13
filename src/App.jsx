import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home'
import Register from './Auth/Register/Register'
import Login from './Auth/Login/Login'
import Notfound from './Components/Notfound/Notfound'
import Profile from './Components/Profile/Profile'
import Countercontextprovider from './Context/Countercontext'
import Usercontextprovider from './Context/Usercontext'
import Protectroute from './Components/Protectedroute/Protectroute'
import Authroute from './Components/Authroute/Authroute'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Postdetails from './Components/Postdetails/Postdetails'
import { Toaster } from 'react-hot-toast'
import { useNetworkState } from 'react-use'
import Setting from './Components/Setting/Setting'

const query = new QueryClient()

const router = createBrowserRouter([
  {
    path: '',
    element: <Layout />,
    children: [
      { path: 'home', element: <Protectroute><Home /></Protectroute> },
      { path: 'profile', element: <Protectroute><Profile /></Protectroute> },
      { path: 'profile/:id', element: <Protectroute><Profile /></Protectroute> },
      { path: 'setting', element: <Protectroute><Setting /></Protectroute> },
      { path: 'postdetails/:id', element: <Protectroute><Postdetails /></Protectroute> },
      { index: true, element: <Authroute><Register /></Authroute> },
      { path: 'login', element: <Authroute><Login /></Authroute> },
      { path: '*', element: <Notfound /> },
    ],
  },
])
function App() {
  const { online } = useNetworkState()

  return (
    <>
      {!online && (
        <h2 className="fixed top-0 left-0 w-full z-[100] bg-red-500 text-white text-center py-2 text-sm">
          You are offline now
        </h2>
      )}

      <QueryClientProvider client={query}>
        <Usercontextprovider>
          <Countercontextprovider>
            <RouterProvider router={router} />
            <Toaster />
          </Countercontextprovider>
        </Usercontextprovider>
      </QueryClientProvider>
    </>
  )
}

export default App