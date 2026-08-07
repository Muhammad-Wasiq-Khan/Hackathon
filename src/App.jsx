import { Admin } from "./Components/AdminDashboard/admin"
import { UserLogin } from "./Components/Authentication/Login"
import { Route, Routes } from "react-router-dom"
import { User } from "./Components/User/user"
import { Signup } from "./Components/Authentication/Signup"
import ProtectedRouter from "./Components/Authentication/protectdRouter"

function App() {
  return (<>
    <Routes>
      <Route path="/" element={<UserLogin />}></Route>
      <Route path="/Sign-In" element={<Signup />}></Route>

      <Route element={<ProtectedRouter allowedRole={["admin"]} />}>
        <Route path="/admin" element={<Admin />}></Route>
        {/* <Route path="/admin/chat" element={<Admin />}></Route> */}
      </Route>

      <Route element={<ProtectedRouter allowedRole={["user"]} />}>
        <Route path="/user" element={<User />}></Route>
      </Route>

      <Route path="*" element={<h1 style={{ textAlign: "center" }}>Page Not Found</h1>}></Route>
    </Routes>
  </>
  )
}

export default App
