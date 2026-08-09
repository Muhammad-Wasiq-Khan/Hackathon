import { UserLogin } from "./Components/Authentication/Login"
import { Route, Routes } from "react-router-dom"
import { User } from "./Components/User/Aman"
import { Signup } from "./Components/Authentication/Signup"
import ProtectedRouter from "./Components/Authentication/protectdRouter"
import { StepperForm } from "./Components/User/Stepper-Form"
import DietPlan from "./Components/User/DietPlan"
import AdminLayout from "./Components/AdminDashboard/AdminLayout";
import AdminDashboard from "./Components/AdminDashboard/AdminDashboard";
import AdminUsers from "./Components/AdminDashboard/AdminUsers";
import AdminDietPlans from "./Components/AdminDashboard/AdminDietPlans";
import AdminWorkouts from "./Components/AdminDashboard/AdminWorkoutPlans";

function App() {
  return (<>
    <Routes>
      <Route path="/" element={<UserLogin />}></Route>
      <Route path="/Sign-In" element={<Signup />}></Route>

      <Route element={<ProtectedRouter allowedRole={["admin"]} />}>

        <Route path="/admin" element={<AdminLayout />}>

          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />
          <Route
            path="users"
            element={<AdminUsers />}
          />
          <Route
            path="diet-plans"
            element={<AdminDietPlans />}
          />

          <Route
            path="workouts"
            element={<AdminWorkouts />}
          />
        </Route>
      </Route>

      <Route element={<ProtectedRouter allowedRole={["user"]} />}>
        <Route path="/user/dashboard" element={<User />}></Route>
        <Route path="/user" element={<StepperForm />}></Route>
        <Route
          path="/user/diet-plan"
          element={<DietPlan />}
        />
      </Route>

      <Route path="*" element={<h1 style={{ textAlign: "center" }}>Page Not Found</h1>}></Route>
    </Routes>
  </>
  )
}

export default App
