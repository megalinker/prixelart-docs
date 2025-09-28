import React, { useMemo } from 'react';
import { Box, Typography, useTheme, ButtonBase } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useTranslation } from 'react-i18next';

interface SearchBarProps {
    onClick: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onClick }) => {
    const theme = useTheme();
    const { t } = useTranslation();
    const shortcut = useMemo(() => {
        const isMac = /mac/i.test(navigator.platform);
        return isMac ? '⌘K' : 'Ctrl K';
    }, []);

    return (
        <ButtonBase
            onClick={onClick}
            aria-label={t('search.label')}
            sx={{
                display: 'flex',
                alignItems: 'center',
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 1,
                p: '4px 12px',
                backgroundColor: 'background.paper',
                minWidth: 200,
                '&:hover': { borderColor: 'primary.main' },
            }}
        >
            <SearchIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1, flexGrow: 1 }}>
                {t('search.placeholder')}
            </Typography>
            <Box
                component="kbd"
                sx={{
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 1,
                    px: 0.5,
                    fontSize: '0.75rem',
                    color: 'text.secondary',
                    display: { xs: 'none', sm: 'inline' },
                }}
            >
                {shortcut}
            </Box>
        </ButtonBase>
    );
};

export default SearchBar;