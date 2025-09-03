import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'


let multipage = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route index element={<Home/>}></Route>
    </Route>
  )
)


const App = () => {
  return (
    <div>
      <RouterProvider router={multipage}></RouterProvider>
    </div>
  )
}

export default App
