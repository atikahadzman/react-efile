// import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from "./layout/layout";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Files from "./pages/files";
import NotFound from "./pages/error/notfound.tsx";
import './App.css'

function App() {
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
                    path="/files"
                    element={<Files />}
                />
            </Route>
            {/* Catch-all route for undefined paths */}
            <Route path="*" element={<Navigate to="/notfound" replace />} />
        </Routes>
        
    )
}

export default App
