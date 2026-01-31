import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import UserPosts from "./pages/UserPosts"

function App() {

  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard/>}>
              <Route path=":userId" element={<UserPosts/>}/>
            </Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App;
