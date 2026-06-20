import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateUrl from "./pages/CreateUrl";
import Statistics from "./pages/Statistics";

function PrivateRoute({ children }) {

    const token = localStorage.getItem("token");

    return token ? children : <Navigate to="/" />;

}

function App() {

    return (

        <>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <PrivateRoute>
                            <Dashboard />
                        </PrivateRoute>
                    }
                />

                <Route
                    path="/create"
                    element={
                        <PrivateRoute>
                            <CreateUrl />
                        </PrivateRoute>
                    }
                />

                <Route
                    path="/statistics"
                    element={
                        <PrivateRoute>
                            <Statistics />
                        </PrivateRoute>
                    }
                />

            </Routes>

        </>

    );

}

export default App;