import {
    AppBar,
    Toolbar,
    Typography,
    Button
} from "@mui/material";

import {
    Link,
    useNavigate
} from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        navigate("/");

    };

    return (

        <AppBar position="static">

            <Toolbar>

                <Typography
                    variant="h6"
                    sx={{ flexGrow: 1 }}
                >
                    URL Shortener
                </Typography>

                {

                    !token &&

                    <>

                        <Button
                            color="inherit"
                            component={Link}
                            to="/"
                        >
                            Login
                        </Button>

                        <Button
                            color="inherit"
                            component={Link}
                            to="/register"
                        >
                            Register
                        </Button>

                    </>

                }

                {

                    token &&

                    <>

                        <Button
                            color="inherit"
                            component={Link}
                            to="/dashboard"
                        >
                            Dashboard
                        </Button>

                        <Button
                            color="inherit"
                            component={Link}
                            to="/create"
                        >
                            Create URL
                        </Button>

                        <Button
                            color="inherit"
                            component={Link}
                            to="/statistics"
                        >
                            Statistics
                        </Button>

                        <Button
                            color="inherit"
                            onClick={logout}
                        >
                            Logout
                        </Button>

                    </>

                }

            </Toolbar>

        </AppBar>

    );

}

export default Navbar;