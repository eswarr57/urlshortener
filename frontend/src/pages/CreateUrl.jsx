import { useState } from "react";

import {
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Grid,
    Alert,
    Box
} from "@mui/material";

import api from "../services/api";

function CreateUrl() {

    const [formData, setFormData] = useState([
        {
            originalUrl: "",
            validity: "",
            customCode: ""
        }
    ]);

    const [results, setResults] = useState([]);
    const [error, setError] = useState("");

    const handleChange = (index, e) => {

        const values = [...formData];

        values[index][e.target.name] = e.target.value;

        setFormData(values);

    };

    const addRow = () => {

        if (formData.length >= 5) return;

        setFormData([
            ...formData,
            {
                originalUrl: "",
                validity: "",
                customCode: ""
            }
        ]);

    };

    const copyToClipboard = (text) => {

        navigator.clipboard.writeText(text);

        alert("Copied!");

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        const output = [];

        try {

            for (const item of formData) {

                const response = await api.post(
                    "/urls",
                    item
                );

                output.push(response.data);

            }

            setResults(output);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };

    return (

        <Container maxWidth="md">

            <Paper sx={{ p: 4, mt: 5 }}>

                <Typography
                    variant="h4"
                    gutterBottom
                >
                    Create Short URL
                </Typography>

                {error && (

                    <Alert
                        severity="error"
                        sx={{ mb: 2 }}
                    >
                        {error}
                    </Alert>

                )}

                {formData.map((item, index) => (

                    <Grid
                        container
                        spacing={2}
                        key={index}
                        sx={{ mb: 2 }}
                    >

                        <Grid item xs={12}>

                            <TextField
                                fullWidth
                                label="Original URL"
                                name="originalUrl"
                                value={item.originalUrl}
                                onChange={(e) =>
                                    handleChange(index, e)
                                }
                            />

                        </Grid>

                        <Grid item xs={6}>

                            <TextField
                                fullWidth
                                label="Validity (Minutes)"
                                name="validity"
                                value={item.validity}
                                onChange={(e) =>
                                    handleChange(index, e)
                                }
                            />

                        </Grid>

                        <Grid item xs={6}>

                            <TextField
                                fullWidth
                                label="Custom Short Code"
                                name="customCode"
                                value={item.customCode}
                                onChange={(e) =>
                                    handleChange(index, e)
                                }
                            />

                        </Grid>

                    </Grid>

                ))}

                <Button
                    variant="outlined"
                    onClick={addRow}
                    sx={{ mr: 2 }}
                >
                    Add URL
                </Button>

                <Button
                    variant="contained"
                    onClick={handleSubmit}
                >
                    Generate
                </Button>

                {results.length > 0 && (

                    <Box sx={{ mt: 4 }}>

                        <Typography variant="h5">
                            Generated URLs
                        </Typography>

                        {results.map((item, index) => (

                            <Paper
                                key={index}
                                sx={{
                                    mt: 2,
                                    p: 2
                                }}
                            >

                                <Typography>

                                    {item.shortUrl}

                                </Typography>

                                <Button
                                    sx={{ mt: 1 }}
                                    variant="contained"
                                    onClick={() =>
                                        copyToClipboard(item.shortUrl)
                                    }
                                >
                                    Copy
                                </Button>

                            </Paper>

                        ))}

                    </Box>

                )}

            </Paper>

        </Container>

    );

}

export default CreateUrl;