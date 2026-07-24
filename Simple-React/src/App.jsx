import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import HomePage from './Pages/HomePage'
import ArticleList from './Pages/Articles/ArticleList'
import About from './Pages/About'
import './App.css'
import ArticlePage from './Pages/Articles/ArticlePage'
import { Children } from 'react'
import Layout from './Pages/Layout'
import NotFound from './Pages/NotFound'
const routes= [{
  path:'/',
  element:<Layout/>,
  errorElelement:<NotFound/>,
  children:[{
  path:'/',
  element:<HomePage/>

},{
  path:'/about',
  element:<About/>
},{
  path:'/articles',
  element:<ArticleList/>

},{
  path:'/articles/:name',
  element:<ArticlePage/>

}]
}]
const router = createBrowserRouter(routes)
function App() {
  
  return (
    <>
      <RouterProvider router={router}/>
      <h1>This is home page</h1>
    </>
  )
}

export default App
