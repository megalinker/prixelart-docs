import React from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import { Link } from 'react-router-dom';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import { useTranslation } from 'react-i18next';

const NotFound: React.FC = () => {
    const { t } = useTranslation();

    return (
        <Paper elevation={0} variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
            <Box sx={{ my: 4 }}>
                <ReportProblemOutlinedIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h4" component="h1" gutterBottom>
                    {t('notFound.title')}
                </Typography>
                <Typography paragraph color="text.secondary">
                    {t('notFound.body')}
                </Typography>
                <Button
                    component={Link}
                    to="/introduction/overview"
                    variant="contained"
                    sx={{ mt: 2 }}
                >
                    {t('notFound.button')}
                </Button>
            </Box>
        </Paper>
    );
};

export default NotFound;