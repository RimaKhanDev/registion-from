import { createBrowserRouter, createRouterFromElements, Route, RouterProvider } from 'react-router-dom';
import './App.css'


function App() {
const rima=createBrowserRouter(
  createRouterFromElements(
  <Route>
    <route path='element={<Home/>}>'></route>
    <route path='element={<Login/>}>'></route>
    <route path='element={<Registration/>}>'></route>

  </Route>
)
)


 

  return (
  <>


   <RouterProvider router={rima}/>
  
 
  </>
  );
};

export default App
