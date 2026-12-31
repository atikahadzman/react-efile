// import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from "./layout/layout";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Files from "./pages/files";
import NotFound from "./pages/error/notfound.tsx";
import Category from "./pages/categories";
import SubCategory from "./pages/sub-category";
import Cabinet from "./pages/cabinet";
import Level from "./pages/level";
import Transaction from "./pages/transaction";
import './App.css'
import { useTokenExpiry } from "./hooks/useTokenExpiry";

function App() {
    useTokenExpiry();
    
    return (
        // <BrowserRouter>
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/notfound" element={<NotFound />} />
            <Route element={<Layout />}>
                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />
                <Route
                    path="/transaction"
                    element={<Transaction />}
                />
                <Route
                    path="/files"
                    element={<Files />}
                />
                <Route
                    path="/category"
                    element={<Category />}
                />
                <Route
                    path="/sub-category"
                    element={<SubCategory />}
                />
                <Route
                    path="/cabinet"
                    element={<Cabinet />}
                />
                <Route
                    path="/level"
                    element={<Level />}
                />
            </Route>
            {/* Catch-all route for undefined paths */}
            <Route path="*" element={<Navigate to="/notfound" replace />} />
        </Routes>
        
    )
}

export default App
