import {
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    Button
} from "@mui/material";

import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    return (

        <Container sx={{mt:5}}>

            <Typography
                variant="h4"
                gutterBottom
            >
                Welcome {user?.name}
            </Typography>

            <Typography
                sx={{mb:4}}
            >
                {user?.email}
            </Typography>

            <Grid
                container
                spacing={3}
            >

                <Grid
                    item
                    xs={12}
                    md={6}
                >

                    <Card>

                        <CardContent>

                            <Typography
                                variant="h6"
                            >
                                Create Short URL
                            </Typography>

                            <Button
                                variant="contained"
                                sx={{mt:2}}
                                onClick={() =>
                                    navigate("/create")
                                }
                            >
                                Create
                            </Button>

                        </CardContent>

                    </Card>

                </Grid>

                <Grid
                    item
                    xs={12}
                    md={6}
                >

                    <Card>

                        <CardContent>

                            <Typography
                                variant="h6"
                            >
                                URL Statistics
                            </Typography>

                            <Button
                                variant="contained"
                                sx={{mt:2}}
                                onClick={() =>
                                    navigate("/statistics")
                                }
                            >
                                View
                            </Button>

                        </CardContent>

                    </Card>

                </Grid>

            </Grid>

        </Container>

    );

}

export default Dashboard;