import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import Layout from "./components/Layout";
import AuthForm from "./components/AuthForm";
import ProductDashboard from "./components/ProductDashboard";
import ProductList from "./components/ProductList";
import ProductWrapper from "./components/ProductWrapper";
import Loading from "./components/Loading";
import Modal from "./components/ConfirmModal";
import { auth } from "./auth/Firebase";
import { setUser, clearUser } from "./features/authSlice";

export default function App() {
  const dispatch = useDispatch();
  const user = useSelector(s => s.auth.user);
  const loading = useSelector(s => s.ui.loading);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        dispatch(setUser({ uid: firebaseUser.uid, email: firebaseUser.email, name: firebaseUser.displayName }));
      } else {
        dispatch(clearUser());
      }
    });
    return unsub;
  }, [dispatch]);

  return (
    <>
      {loading && <Loading />}
      <Modal />

      <Routes>
        <Route path="/login" element={!user ? <AuthForm /> : <Navigate to="/dashboard" />} />

        <Route path="/" element={user ? <Layout /> : <Navigate to="/login" />}>
          <Route path="dashboard" element={<ProductDashboard />} />
          <Route path="products" element={<ProductList />} />
          <Route path="add" element={<ProductWrapper />} />
        </Route>

        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
      </Routes>
    </>
  );
}
