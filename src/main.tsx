import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './pages/Root'
import HomePage from './pages/HomePage'
import { Provider } from 'react-redux'
import store from './redux/store'
const routes = createBrowserRouter([
  
{
    path: "/",
    element: <Root />,
    children: [
       {
        path:"",
        element:<HomePage />
      }
     
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
  <RouterProvider router={routes} />
  </Provider>
  </StrictMode>,
)
