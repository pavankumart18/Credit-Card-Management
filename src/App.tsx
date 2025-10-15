import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AuthPage from './pages/AuthPage'
import Dashboard from "./pages/Dashboard";
import AddCard from "./pages/AddCard";
import CardDetails from "./pages/CardDetails";
import BillPayments from "./pages/BillPayments";
import CardBlock from "./pages/CardBlock";
import PinManagement from "./pages/PinManagement";
import CibilScore from "./pages/CibilScore";
import Profile from "./pages/Profile";
import Support from "./pages/Support";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-card" element={<AddCard />} />
        <Route path="/card/:id" element={<CardDetails />} />
        <Route path="/bill-payments" element={<BillPayments />} />
        <Route path="/card-block" element={<CardBlock />} />
        <Route path="/pin-management" element={<PinManagement />} />
        <Route path="/cibil-score" element={<CibilScore />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/support" element={<Support />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App