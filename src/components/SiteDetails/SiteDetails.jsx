import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Alert, Button, Card, CardContent, Chip, CircularProgress, Stack, Typography } from "@mui/material";

function SiteDetails(){
    const { id } = useParams();
    const navigate = useNavigate();

    const [site, setSite] = useState(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        setLoading(true);
        setNotFound(false);
        setError(false);

        fetch(`https://adi-teacher-api.onrender.com/sites/${id}`)
            .then((res) => {
                if (res.status === 404){
                    setNotFound(true);
                    setLoading(false);
                    return null;
                }
                if(!res.ok){
                    throw new Error('Request failed');
                }
                return res.json();
            })
            .then((data) => {
                if(data !== null){
                    setSite(data);
                    setLoading(false);
                }
            })
            .catch(() => {
                setError(true);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <Stack direction="row" spacing={1} alignItems="center">
                <CircularProgress size={20} />
                <Typography>טוען...</Typography>
            </Stack>
        );
    }

    if (notFound) {
        return(
            <>
                <title>אתר לא נמצא - מדריך טיולים</title>
                <Stack spacing={2} alignItems="flex_start">
                    <Alert severity="warning">האתר לא נמצא</Alert>
                    <Button component={Link} to="/sites" variant="outlined">
                        חזרה לרשימת האתרים
                    </Button>
                </Stack>
            </>
        );
    }

    if (error) return <Alert severity="error">הטעינה נכשלה</Alert>
    if (!site) return null;

    return(
        <>
            <title>{`${site.name} - מדריך טיולים`}</title>
            <Card>
                <CardContent>
                    <Typography variant="h4" gutterBottom>{site.name}</Typography>
                    <Chip label={site.area} sx={{mb: 2}}/>
                    <Typography variant="body1" sx={{mb: 2}}>{site.description}</Typography>
                    <button variant="outlined" onClick={() => navigate(-1)}>
                        חזרה
                    </button>
                </CardContent>
            </Card>
        </>
    );
}

export default SiteDetails;