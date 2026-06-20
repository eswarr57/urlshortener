import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Box,
    Alert
} from "@mui/material";

import api from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        try {

            const response = await api.post(
                "/auth/login",
                formData
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            navigate("/dashboard");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    return (

        <Container maxWidth="sm">

            <Paper
                elevation={4}
                sx={{
                    padding:4,
                    marginTop:8
                }}
            >

                <Typography
                    variant="h4"
                    align="center"
                    gutterBottom
                >
                    Login
                </Typography>

                {error && (

                    <Alert
                        severity="error"
                        sx={{mb:2}}
                    >
                        {error}
                    </Alert>

                )}

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                >

                    <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        margin="normal"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        name="password"
                        margin="normal"
                        value={formData.password}
                        onChange={handleChange}
                    />

                    <Button
                        fullWidth
                        variant="contained"
                        type="submit"
                        sx={{mt:3}}
                    >
                        Login
                    </Button>

                </Box>

                <Typography
                    align="center"
                    sx={{mt:2}}
                >

                    Don't have an account?

                    <Link to="/register">

                        Register

                    </Link>

                </Typography>

            </Paper>

        </Container>

    );

}

export default Login;