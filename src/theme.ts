import { createTheme } from '@mui/material/styles';
import { red, grey } from '@mui/material/colors';

const sharedThemeOptions = {
    typography: {
        fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
        h4: { fontWeight: 700 },
        h5: { fontWeight: 700 },
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                'kbd': {
                    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
                    borderRadius: 6,
                    border: '1px solid',
                    borderColor: grey[300],
                    padding: '0 6px',
                    fontSize: '0.75rem',
                    lineHeight: '1.6',
                    boxShadow: 'inset 0 -1px 0 rgba(0,0,0,.1)',
                },
                '::selection': {
                    backgroundColor: red[100],
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    boxShadow: 'none',
                    borderBottom: `1px solid ${grey[300]}`,
                },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    '&.Mui-selected': {
                        backgroundColor: red[50],
                        color: red[700],
                        '& .MuiListItemIcon-root': { color: red[700] },
                    },
                },
            },
        },
    },
};

export const lightTheme = createTheme({
    ...sharedThemeOptions,
    palette: {
        mode: 'light',
        primary: { main: red[700] },
        background: { default: grey[100], paper: '#ffffff' },
        text: { primary: grey[900], secondary: grey[700] },
    },
});

export const darkTheme = createTheme({
    ...sharedThemeOptions,
    palette: {
        mode: 'dark',
        primary: { main: red[500] },
        background: { default: '#121212', paper: '#1E1E1E' },
        text: { primary: '#ffffff', secondary: grey[500] },
        divider: 'rgba(255, 255, 255, 0.12)',
    },
    components: {
        ...sharedThemeOptions.components,
        MuiCssBaseline: {
            styleOverrides: {
                ...sharedThemeOptions.components!.MuiCssBaseline!.styleOverrides,
                'kbd': { borderColor: grey[700] },
                '::selection': {
                    backgroundColor: red[900],
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#1E1E1E',
                    backgroundImage: 'none',
                    boxShadow: 'none',
                    borderBottom: `1px solid ${grey[800]}`,
                },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
                    '&.Mui-selected': {
                        backgroundColor: red[900],
                        color: '#ffffff',
                        '& .MuiListItemIcon-root': { color: '#ffffff' },
                    },
                },
            },
        },
    },
});