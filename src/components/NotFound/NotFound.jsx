import { Link } from "react-router";
import { Alert, Button, Stack, Box, Typography } from '@mui/material';

function NotFound(){

    <title>404</title>

    return(
        <>
            <title>404 - מדריך טיולים</title>
            <Stack spacing={2} alignItems="flex-start">
                <Alert severity="warning">העמוד לא נמצא (404)</Alert>
                <Button component={Link} to="/sites" variant="outlined">
                    חזרה לרשימת האתרים
                </Button>
            </Stack>
        </>
    );
}

export default NotFound