import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import AuthPage from "./pages/AuthPage";
import UserProfilePage from "./pages/UserProfilePage";
import { useContext } from "react";
import { AuthContext } from "./store/auth-context";

function App() {
  const authCtx = useContext(AuthContext);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {!authCtx.isLoggedIn && <Route path="/auth" element={<AuthPage />} />}
        
        {authCtx.isLoggedIn && (
          <Route path="/profile" element={<UserProfilePage />} />
        )}
        <Route path="*" element={<Navigate to={"/auth"} />} />
      </Routes>
    </Layout>
  );
}

export default App;
//📒📒 Note: Navigation gaurd is about dynamically changing our route configuration 
// based on whether we are logged in or not📒📒

//📒📒path="*" → this means catch-all routes that doesn’t match the defined routes.
//also if authCtx.isLoggedIn is false, dont render <Route path="/profile" ... />
//inside the routes.o React Router doesn’t know about /profile at all.
//Hence we get Nvigated to the auth page.📒📒

