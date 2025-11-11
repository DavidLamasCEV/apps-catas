import { Route, Routes, useLocation } from "react-router-dom"
import Todos from "./views/todos/todos"
import Users from "./views/users/users"
import Navbar from "./components/navbar/navbar"
import Error404 from "./views/404/Error-404"

const App = () => {
  const { pathname } = useLocation()
  return (
    <div>
      {pathname !== '/404' && <Navbar />}

      <Routes>
        <Route path="/todos" element={<Todos />} />
        <Route path="/users" element={<Users />} />
        <Route path="/404" element={<Error404 />} />
        <Route path="*" element={
          <div>
            <h1>Welcome to the App</h1>
          </div>
        } />
      </Routes>
    </div>
  )
}

export default App
