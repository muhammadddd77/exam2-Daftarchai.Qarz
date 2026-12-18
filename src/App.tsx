import { Navigate, Route, Routes } from "react-router";
import Auth from "./auth/Auth";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Layout from "./layout/Layout";
import Dashboard from "./dashboard/Dashboard";
import Debts from "./debts/Debts";
import DebtPage from "./debts/DebtPage";
import Archive from "./archive/Archive";
import Contacts from "./contacts/Contacts";
import ContactPage from "./contacts/ContactPage";
import Folders from "./folders/Folders";
import Privacy from "./profile/Privacy";
import Profile from "./profile/Profile";
import Terms from "./profile/Terms";
import Settings from "./settings/Settings";
import Users from "./users/Users";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<Auth />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/debts" element={<Debts />} />
          <Route path="/debts/:id" element={<DebtPage />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/contacts/:id" element={<ContactPage />} />
          <Route path="/folders" element={<Folders />} />
          <Route path="/users" element={<Users />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
