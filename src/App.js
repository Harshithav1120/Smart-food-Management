import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import VolunteerDashboard from "./pages/VolunteerDashboard";
import LandingPage from "./pages/LandingPage";
import DonateFood from "./pages/DonateFood";
import NeedFood from "./pages/NeedFood";
import EmergencyPage from "./pages/EmergencyPage";
import Marketplace from "./pages/Marketplace";

function App() {
  return (
   <Routes>

  <Route
    path="/"
    element={<LandingPage />}
  />

  <Route
    path="/login"
    element={<Login />}
  />

  <Route
    path="/register"
    element={<Register />}
  />

  <Route
    path="/user"
    element={<UserDashboard />}
  />
  <Route
  path="/donate-food"
  element={<DonateFood />}
/>
<Route
  path="/need-food"
  element={<NeedFood />}
/>
<Route
  path="/emergency"
  element={<EmergencyPage />}
/>
<Route
  path="/marketplace"
  element={<Marketplace />}
/>
  <Route
    path="/admin"
    element={<AdminDashboard />}
  />

  <Route
    path="/volunteer"
    element={<VolunteerDashboard />}
  />

</Routes>
  );
}

export default App;