import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import DetailStory from './Ccomponents/detail-story.jsx'
import LunchStory from './Ccomponents/lunch-story.jsx'

const router=createBrowserRouter([
  {
    path:"/storyDetail",element:<DetailStory/>
  },
  {    path:"/lunchStory",element:<LunchStory/>
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
