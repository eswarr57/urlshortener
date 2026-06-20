import { useEffect, useState } from "react";

import api from "../services/api";

import {
    Container,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    Collapse,
    Box
} from "@mui/material";

function Statistics() {

    const [urls, setUrls] = useState([]);

    const [stats, setStats] = useState({});

    useEffect(() => {

        fetchUrls();

    }, []);

    const fetchUrls = async () => {

        try {

            const response = await api.get("/urls");

            setUrls(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const viewStats = async (shortCode) => {

        try {

            const response = await api.get(
                `/urls/${shortCode}/stats`
            );

            setStats(prev => ({
                ...prev,
                [shortCode]: response.data
            }));

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <Container sx={{ mt: 5 }}>

            <Typography
                variant="h4"
                gutterBottom
            >
                URL Statistics
            </Typography>

            <TableContainer component={Paper}>

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>
                                Original URL
                            </TableCell>

                            <TableCell>
                                Short Code
                            </TableCell>

                            <TableCell>
                                Clicks
                            </TableCell>

                            <TableCell>
                                Expiry
                            </TableCell>

                            <TableCell>
                                Action
                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {urls.map((url) => (

                            <>

                                <TableRow key={url.id}>

                                    <TableCell>

                                        {url.originalUrl}

                                    </TableCell>

                                    <TableCell>

                                        {url.shortCode}

                                    </TableCell>

                                    <TableCell>

                                        {url.clickCount}

                                    </TableCell>

                                    <TableCell>

                                        {
                                            new Date(
                                                url.expiresAt
                                            ).toLocaleString()
                                        }

                                    </TableCell>

                                    <TableCell>

                                        <Button
                                            variant="contained"
                                            onClick={() =>
                                                viewStats(
                                                    url.shortCode
                                                )
                                            }
                                        >
                                            View
                                        </Button>

                                    </TableCell>

                                </TableRow>

                                <TableRow>

                                    <TableCell colSpan={5}>

                                        <Collapse
                                            in={
                                                !!stats[url.shortCode]
                                            }
                                        >

                                            {

                                                stats[url.shortCode] && (

                                                    <Box sx={{ p: 2 }}>

                                                        <Typography>

                                                            Total Clicks :
                                                            {" "}
                                                            {
                                                                stats[url.shortCode].totalClicks
                                                            }

                                                        </Typography>

                                                        <Typography sx={{ mt: 2 }}>

                                                            Click History

                                                        </Typography>

                                                        {

                                                            stats[url.shortCode].clickHistory.map((click) => (

                                                                <Paper
                                                                    key={click.id}
                                                                    sx={{
                                                                        mt: 1,
                                                                        p: 1
                                                                    }}
                                                                >

                                                                    <Typography>

                                                                        {click.timestamp}

                                                                    </Typography>

                                                                    <Typography>

                                                                        {click.ip}

                                                                    </Typography>

                                                                    <Typography>

                                                                        {click.browser}

                                                                    </Typography>

                                                                    <Typography>

                                                                        {click.referrer}

                                                                    </Typography>

                                                                </Paper>

                                                            ))

                                                        }

                                                    </Box>

                                                )

                                            }

                                        </Collapse>

                                    </TableCell>

                                </TableRow>

                            </>

                        ))}

                    </TableBody>

                </Table>

            </TableContainer>

        </Container>

    );

}

export default Statistics;