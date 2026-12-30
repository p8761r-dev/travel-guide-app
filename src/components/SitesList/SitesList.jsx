import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Box, Button, List, ListItem, TextField, Typography, CircularProgress, Alert, ListItemButton, ListItemText } from "@mui/material";

function SitesList(){
    const [sites, setSites] = useState([]);
    const [status, setStatus] = useState('loading');
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const query = searchParams.get('q') ?? '';

    useEffect(() => {
        let isCancelled = false;

        async function loadSites(){
            try {
                const response = await fetch('https://adi-teacher-api.onrender.com/sites');
                if (!response.ok){
                    throw new Error('Request failed');
                }
                const data = await response.json();
                if(!isCancelled){
                    setSites(Array.isArray(data) ? data : []);
                    setStatus('success');
                }
            }
            catch {
                if(!isCancelled){
                    setStatus('error');
                }
            }
        }
        
        loadSites();

        return () => {
            isCancelled = true;
        };
    }, []);

    function handleSearch(event){
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const value = String(formData.get('q') ?? '').trim();

        if (value === ''){
            setSearchParams({});
        }
        else{
            setSearchParams({q: value});
        }
    }

    function handleRandomSite(){
        if (sites.length === 0) return;
        const randomIndex = Math.floor(Math.random()*sites.length);
        const randomSite = sites[randomIndex];
        navigate(`/sites/${randomSite.id}`);
    }
    
    const normalizedQuery = query.trim().toLowerCase();
    const filteredSites = normalizedQuery
        ? sites.filter((site) => site.name.toLowerCase().includes(normalizedQuery))
        : sites;


    return(
        <>
            <title>כל האתרים - מדריך טיולים</title>
            <Box>
                <Box component="form" onSubmit={handleSearch}>
                    <Button variant="outlined" onClick={handleRandomSite}>אתר אקראי</Button>
                    <TextField name="q" label="חיפוש" size="small" defaultValue={query} key={query}/>
                    <Button type="submit" variant="contained">חיפוש</Button>
                </Box>


                {status === 'loading' && <CircularProgress size={20}/>}
                {status === 'loading' && <span>טוען...</span>}
                {status === 'error' && <Alert severity="error">הטעינה נכשלה</Alert>}
                {status === 'success' && filteredSites.length === 0 && <Alert severity="info">לא נמצאו אתרים</Alert>}
                <List>
                    {filteredSites.map((site) => (
                        <ListItem key={site.id} disablePadding>
                            <Link to={`/sites/${site.id}`}>{site.name}</Link>
                        </ListItem>
                    ))}
                </List>
            </Box>
        </>
    );
}

export default SitesList;