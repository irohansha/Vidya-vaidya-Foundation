import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const auth = localStorage.getItem("vv_admin_auth");
  if (!auth) return <Navigate to="/admin" replace />;

  let loggedIn = false;

  try {
    const authData = JSON.parse(auth);
    loggedIn = authData?.loggedIn === true;

    // Check if session has expired (8 hours = 8 * 60 * 60 * 1000 = 28,800,000 ms)
    const sessionAge = Date.now() - (authData?.time || 0);
    if (sessionAge > 8 * 60 * 60 * 1000) {
      localStorage.removeItem("vv_admin_auth");
      loggedIn = false;
    }
  } catch {
    loggedIn = false;
  }

  if (!loggedIn) return <Navigate to="/admin" replace />;

  return children;
}
