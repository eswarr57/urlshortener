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

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        try {

            const response = await api.post(
                "/auth/register",
                formData
            );

            setSuccess(response.data.message);

            setTimeout(() => {

                navigate("/");

            }, 1500);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Registration Failed"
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
                    Register
                </Typography>

                {error && (

                    <Alert
                        severity="error"
                        sx={{mb:2}}
                    >
                        {error}
                    </Alert>

                )}

                {success && (

                    <Alert
                        severity="success"
                        sx={{mb:2}}
                    >
                        {success}
                    </Alert>

                )}

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                >

                    <TextField
                        fullWidth
                        label="Name"
                        name="name"
                        margin="normal"
                        value={formData.name}
                        onChange={handleChange}
                    />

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
                        Register
                    </Button>

                </Box>

                <Typography
                    align="center"
                    sx={{mt:2}}
                >

                    Already have an account?

                    <Link to="/">

                        Login

                    </Link>

                </Typography>

            </Paper>

        </Container>

    );

}

export default Register;