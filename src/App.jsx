import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth }         from "./context/AuthContext";
import { ThemeProvider, LangProvider }   from "./context/AppContext";
 
import Navbar      from "./components/Navbar";
import Home        from "./pages/Home";
import News        from "./pages/News";
import Weapons     from "./pages/Weapons";
import SignIn      from "./pages/SignIn";
import SignUp      from "./pages/SignUp";
import VideoModal      from "./pages/VideoModal";
import Footer from "./components/Footer";
 
// ── Protected route wrapper ────────────────────────────────────
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/signin" replace />;
}
 
// ── Guest-only route (redirect logged-in users away from auth pages)
function GuestRoute({ children }) {
  const { user } = useAuth();
  return !user ? children : <Navigate to="/" replace />;
}
 
// ── Inner app (has access to AuthContext) ─────────────────────
function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/news"    element={<News />} />
        <Route path="/weapons" element={<Weapons />} />
 
        {/* Auth pages — redirect to home if already signed in */}
        <Route path="/signin"  element={<GuestRoute><SignIn /></GuestRoute>} />
        <Route path="/signup"  element={<GuestRoute><SignUp /></GuestRoute>} />
         <Route path="/VideoModal"  element={<GuestRoute><VideoModal/></GuestRoute>} />
 
        {/* Example protected route:
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} /> */}
 
        <Route path="*"        element={<Navigate to="/" replace />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}
 
// ── Root export ───────────────────────────────────────────────
export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </LangProvider>
    </ThemeProvider>
  );
}