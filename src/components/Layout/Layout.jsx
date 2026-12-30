import { NavLink, Outlet } from "react-router";
import { AppBar, Toolbar, Button, Box } from "@mui/material";

function Layout({ mode, onToggleMode }){
    const getLinkStyle = ({ isActive }) => ({
        color: 'white',
        textDecoration: 'none',
        fontWeight: isActive ? 'bold' : 'normal',
        borderBottom: isActive ? '2px solid white' : 'none',
        borderRadius: 0,
    });

    return(
        <>
            <title>מדריך טיולים</title>
            <Box>
                 <AppBar position="static">
                    <Toolbar sx={{ gap: 1}}>
                        <Button color="inherit" component={NavLink} to="/" end style={getLinkStyle}>בית</Button>
                        <Button color="inherit" component={NavLink} to="/sites" style={getLinkStyle}>אתרים</Button>
                        <Button color="inherit" onClick={onToggleMode}>{mode === 'light' ? 'מצב כהה' : 'מצב בהיר'}</Button>
                    </Toolbar>
                </AppBar>

                <Box component="main" sx={{p:3}}>
                    <Outlet/>
                </Box>
            </Box>
        </>
    );
}

export default Layout;