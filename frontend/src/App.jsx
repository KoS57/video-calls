// src/App.jsx
import { Routes, Route, Navigate} from "react-router"
import HomePage from "./pages/HomePage"
import SingUpPage from "./pages/SingUpPage"
import LoginPage from "./pages/LoginPage"
import NotificationPage from "./pages/NotificationPage"
import CallPage from "./pages/CallPage"
import ChatPage from "./pages/ChatPage"
import OnboardingPage from "./pages/OnboardingPage"
import Layout from "./components/Layot.jsx"

import { Toaster } from "react-hot-toast"
import useAuthUser from "./hooks/useAuthUser.js";


function App() {


  const { isLoading, authUser } = useAuthUser();

  const isAuthenticated = Boolean(authUser);

  return (
    <div className=" h-screen" data-theme="coffee">
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Layout showSidebar={true}>
                <HomePage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/"} />
            )
          }
        />
        <Route path="/singup" element={!isAuthenticated ? <SingUpPage /> : <Navigate to="/" />} />
        <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/" />} />
         <Route
          path="/notifications"
          element={
            isAuthenticated  ? (
              <Layout showSidebar={true}>
                <NotificationPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/"} />
            )
          }
        />
        <Route
          path="/call/:id"
          element={
            isAuthenticated  ? (
              <CallPage />
            ) : (
              <CallPage />
              // <Navigate to={!isAuthenticated ? "/login" : "/"} />
            )
          }
        />
        <Route
          path="/chat/:id"
          element={
            isAuthenticated ? (
              <Layout showSidebar={false}>
                <ChatPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/"} />
            )
          }
        />
        <Route path="/onboarding" element={!isAuthenticated ? <OnboardingPage /> : <Navigate to="/login" />} />
      </Routes>
      <div><Toaster /></div>
    </div>
  );
}
export default App;