import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import Layout from "./pages/Layout";

// Home
const Home = lazy(() => import("./pages/Home/Home.jsx"));

// Book Pages
const Borrowed = lazy(() => import("./pages/Books/Borrowed"));
const Returned = lazy(() => import("./pages/Books/Returned"));
const Borrow = lazy(() => import("./pages/Books/Borrow"));
const Return = lazy(() => import("./pages/Books/Return"));
import BookDetails from "./pages/Books/BookDetails";

// AUTH Pages
import Register from "./pages/Auth/Register";
import Login from "./pages/Auth/Login";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";

//Routes
import ProtectedRoute from "./routes/ProtectedRoute";

// AUTHOR Pages
import AuthorDashBoard from "./pages/Author/AuthorDashboard";
const AddBook = lazy(() => import("./pages/Author/AddBook"));
import UpdateBook from "./pages/Author/UpdateBook";
import AuthorLayout from "./pages/Author/AuthorLayout";
import AuthorBooks from "./pages/Author/AuthorBooks";
const MySales = lazy(() => import("./pages/Author/MySales"));

// USER Pages
const DashBoard = lazy(() => import("./pages/User/DashBoard"));
const MyPurchases = lazy(() => import("./pages/User/MyPurchases"));
const Profile = lazy(() => import("./pages/User/Profile"));

import ScrollToTop from "./components/ScrollToTop";

//Static Pages
import About from "./pages/Static/About";
import ChatBot from "./pages/Chat/ChatBot.jsx";
import SearchResults from "./components/search/SearchResults.jsx";
import store from "./redux/store";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

import { Provider } from "react-redux";
import { useSelector } from "react-redux";
import Loader from "./components/ui/Loader.jsx";

// ===================================================================
// SEPARATE COMPONENT TO HANDLE authReady LOADING
// ===================================================================

function AppContent() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />

        <AppRoutes Suspense={<Loader />} />
      </BrowserRouter>

      {/* Toast Notifications */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        draggable
        pauseOnHover
        theme="colored"
        limit={3}
        toastStyle={{
          borderRadius: "10px",
          color: "#fff",
          fontWeight: "500",
        }}
        progressStyle={{
          background: "linear-gradient(to right, #34d399, #3b82f6)",
        }}
      />
    </>
  );
}

// ===================================================================
// MAIN ROUTING LOGIC
// ===================================================================

function AppRoutes() {
  const user = useSelector((state) => state.auth.user);

  // AUTHOR ROUTES
  if (user?.role === "author") {
    return (
      <Routes>
        <Route
          element={
            <ProtectedRoute>
              <AuthorLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/author-dashboard" element={<AuthorDashBoard />} />
          <Route path="/createbook" element={<AddBook />} />
          <Route path="/updatebook/:id" element={<UpdateBook />} />

          <Route
            path="/mybooks"
            element={
              <ProtectedRoute>
                <AuthorBooks />
              </ProtectedRoute>
            }
          />

          <Route path="/mysales" element={<MySales />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* redirect unknown paths */}
        <Route path="*" element={<Navigate to="/author-dashboard" replace />} />
      </Routes>
    );
  }

  // USER ROUTES
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/searchbooks" element={<SearchResults />} />

        <Route
          path="/book/:id"
          element={
            <ProtectedRoute>
              <BookDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashBoard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/borrow"
          element={
            <ProtectedRoute>
              <Borrow />
            </ProtectedRoute>
          }
        />

        <Route
          path="/borrowed"
          element={
            <ProtectedRoute>
              <Borrowed />
            </ProtectedRoute>
          }
        />

        <Route
          path="/return"
          element={
            <ProtectedRoute>
              <Return />
            </ProtectedRoute>
          }
        />

        <Route
          path="/returned"
          element={
            <ProtectedRoute>
              <Returned />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chatbot"
          element={
            <ProtectedRoute>
              <ChatBot />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mypurchases"
          element={
            <ProtectedRoute>
              <MyPurchases />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}

// ===================================================================
// ROOT APP COMPONENT
// ===================================================================

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
