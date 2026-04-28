import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import LoadingSpinner from "./components/LoadingSpinner";
import LandingPage from "./pages/LandingPage";
import Students from "./pages/Students";
import Signup from "./pages/Signup";
import { StudentContextProvider } from "./context/studentContextProvider";
import Teachers from "./pages/Teachers";
import TeachersLayout from "./layouts/TeachersLayout";
import useSchoolId from "./hooks/useSchoolId";
import Attendance from "./pages/Attendance";
import Classes from "./components/classes/Classes";
import Reports from "./components/reports/Report";
function AppContent() {
  const { user, loading } = useAuth();
  const schoolId = useSchoolId(user);

  if (loading) return <LoadingSpinner />;
  console.log({schoolId});

  return (
    <Routes>
      <Route path="/register" element={<Signup />} />
      <Route
        path="/login"
        element={user ? <Navigate to="/dashboard" /> : <Login />}
      />
      <Route
        path="/dashboard"
        element={!user ? <Navigate to="/login" /> : <Dashboard user={user} />}
      />
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard" /> : <LandingPage />}
      />
      <Route
        path="/students"
        element={
          !user ? (
            <Navigate to="/login" />
          ) : (
            <StudentContextProvider>
              <Students user={user} />
            </StudentContextProvider>
          )
        }
      />
      <Route path="/teachers" element={<TeachersLayout />}>
        <Route path="" element={<Teachers schoolId={schoolId} />} />
      </Route>
      <Route path="/attendance" element={<TeachersLayout />}>
        <Route path="" element={<Attendance school_id={schoolId} />} />
      </Route>
      <Route path="/classes" element={<TeachersLayout />}>
        <Route path="" element={<Classes school_id={schoolId} />} />
      </Route>
      <Route path="/reports" element={<TeachersLayout />}>
        <Route path="" element={<Reports school_id={schoolId} />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
