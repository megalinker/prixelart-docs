import React, { useMemo } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { searchIndexData } from '../searchIndex';
import { useDocMode } from '../DocModeContext';
import { useTranslation } from 'react-i18next';

const PageNavigation: React.FC = () => {
    const location = useLocation();
    const { docMode } = useDocMode();
    const { t, i18n } = useTranslation();

    // Select the correct search index based on the current language
    const currentLanguageSearchIndex = useMemo(() => {
        const lang = i18n.language.startsWith('es') ? 'es' : 'en';
        return searchIndexData[lang] || searchIndexData['en'];
    }, [i18n.language]);

    // Create a memoized list of pages that are visible in the current mode and language
    const visiblePages = useMemo(() => {
        return currentLanguageSearchIndex.filter(page => page.mode === 'all' || page.mode === docMode);
    }, [docMode, currentLanguageSearchIndex]);

    // Use the filtered list to find the current page's index
    const currentIndex = visiblePages.findIndex(page => page.path === location.pathname);

    if (currentIndex === -1) {
        // Don't show navigation on pages not in the visible index (like 404 or a dev page in business mode)
        return null;
    }

    // Determine the previous and next pages from the filtered list
    const prevPage = currentIndex > 0 ? visiblePages[currentIndex - 1] : null;
    const nextPage = currentIndex < visiblePages.length - 1 ? visiblePages[currentIndex + 1] : null;

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mt: 4,
                pt: 2,
                borderTop: 1,
                borderColor: 'divider',
            }}
        >
            {prevPage ? (
                <Button
                    component={Link}
                    to={prevPage.path}
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                >
                    <Box sx={{ textAlign: 'left', textTransform: 'none' }}>
                        <Typography variant="caption" display="block" color="text.secondary">
                            {t('pageNav.previous')}
                        </Typography>
                        <Typography variant="body1">{prevPage.title}</Typography>
                    </Box>
                </Button>
            ) : <div />}
            {nextPage ? (
                <Button
                    component={Link}
                    to={nextPage.path}
                    variant="outlined"
                    endIcon={<ArrowForwardIcon />}
                >
                    <Box sx={{ textAlign: 'right', textTransform: 'none' }}>
                        <Typography variant="caption" display="block" color="text.secondary">
                            {t('pageNav.next')}
                        </Typography>
                        <Typography variant="body1">{nextPage.title}</Typography>
                    </Box>
                </Button>
            ) : <div />}
        </Box>
    );
};

export default PageNavigation;