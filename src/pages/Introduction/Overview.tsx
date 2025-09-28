//--- File: src/pages/Introduction/Overview.tsx ---

import React from 'react';
import { Typography, Paper, Divider, Box, List, ListItem, ListItemText, ListItemIcon, Link } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import StorefrontIcon from '@mui/icons-material/Storefront';
import BrushIcon from '@mui/icons-material/Brush';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import StorageIcon from '@mui/icons-material/Storage';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PeopleIcon from '@mui/icons-material/People';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './Overview.content';

const DevContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.dev : content.en.dev;

    const moduleIcons: { [key: string]: JSX.Element } = {
        "Admin & Permissions": <AdminPanelSettingsIcon fontSize="small" />,
        "User & Prixer": <PeopleIcon fontSize="small" />,
        "Accounts & Movements": <AccountBalanceWalletIcon fontSize="small" />,
        "Products & Arts": <StorageIcon fontSize="small" />,
        "Orders & Order Archive": <ShoppingCartIcon fontSize="small" />,
        "Discounts & Surcharges": <TrendingUpIcon fontSize="small" />,
        "File Uploads": <CloudUploadIcon fontSize="small" />,
        "Admin y Permisos": <AdminPanelSettingsIcon fontSize="small" />,
        "Usuario y Prixer": <PeopleIcon fontSize="small" />,
        "Cuentas y Movimientos": <AccountBalanceWalletIcon fontSize="small" />,
        "Productos y Artes": <StorageIcon fontSize="small" />,
        "Órdenes y Archivo de Órdenes": <ShoppingCartIcon fontSize="small" />,
        "Descuentos y Recargos": <TrendingUpIcon fontSize="small" />,
        "Carga de Archivos": <CloudUploadIcon fontSize="small" />,
    };

    return (
        <Paper
            elevation={0}
            variant="outlined"
            sx={{ p: { xs: 2, sm: 4 } }}
        >
            <Typography variant="h4" component="h1" gutterBottom>
                {pageContent.title}
            </Typography>
            <Typography paragraph color="text.secondary">
                {pageContent.description}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="overview">
                    {pageContent.coreConceptsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.coreConceptsP1}
                </Typography>
                <Typography paragraph>
                    {pageContent.coreConceptsP2}
                </Typography>
                <List dense>
                    {pageContent.modules.map((module, index) => (
                        <ListItem key={index}>
                            <ListItemIcon>{moduleIcons[module.primary]}</ListItemIcon>
                            <ListItemText primary={module.primary} secondary={module.secondary} />
                        </ListItem>
                    ))}
                </List>
            </Box>

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="local-development-setup">
                    {pageContent.quickStartTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.quickStartP1}
                </Typography>
                <List dense sx={{ mb: 2 }}>
                    {pageContent.prerequisites.map((item, index) => (
                        <ListItem key={index}><ListItemText primary={`• ${item}`} /></ListItem>
                    ))}
                </List>
                <Typography paragraph>
                    {pageContent.quickStartP2}
                </Typography>
                <CodeBlock codeString={codeBlocks.quickStart} language="bash" />
            </Box>
        </Paper>
    );
};

const BusinessContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.business : content.en.business;

    const featureIcons: { [key: string]: JSX.Element } = {
        "E-commerce Storefront": <StorefrontIcon color="primary" />,
        "Artist (Prixer) Portal": <BrushIcon color="primary" />,
        "Admin Dashboard": <AdminPanelSettingsIcon color="primary" />,
        "Wallet & Commission System": <AccountBalanceWalletIcon color="primary" />,
        "Tienda de E-commerce": <StorefrontIcon color="primary" />,
        "Portal del Artista (Prixer)": <BrushIcon color="primary" />,
        "Panel de Administración": <AdminPanelSettingsIcon color="primary" />,
        "Sistema de Billetera y Comisiones": <AccountBalanceWalletIcon color="primary" />,
    };

    return (
        <Paper
            elevation={0}
            variant="outlined"
            sx={{ p: { xs: 2, sm: 4 } }}
        >
            <Typography variant="h4" component="h1" gutterBottom>
                {pageContent.title}
            </Typography>
            <Typography paragraph color="text.secondary">
                {pageContent.description}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="what-is-prixelart">
                    {pageContent.whatIsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.whatIsP1}
                </Typography>
                <Typography paragraph>
                    {pageContent.whatIsP2}
                </Typography>
            </Box>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="key-platform-features">
                    {pageContent.keyFeaturesTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.keyFeaturesP1}
                </Typography>
                <List>
                    {pageContent.features.map((feature, index) => (
                        <ListItem key={index}>
                            <ListItemIcon>{featureIcons[feature.primary]}</ListItemIcon>
                            <ListItemText primary={feature.primary} secondary={feature.secondary} />
                        </ListItem>
                    ))}
                </List>
            </Box>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="core-workflow">
                    {pageContent.coreWorkflowTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.coreWorkflowP1}
                </Typography>
                <List dense>
                    {pageContent.workflowSteps.map((step, index) => (
                        <ListItem key={index}><ListItemText primary={step} /></ListItem>
                    ))}
                </List>
            </Box>

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="next-steps">
                    {pageContent.nextStepsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.nextStepsP1}
                </Typography>
                <List dense>
                    {pageContent.nextStepsLinks.map((link, index) => (
                        <ListItem key={index}>
                            <Link href={link.href} sx={{ color: 'primary.main' }}>{link.text}</Link>
                        </ListItem>
                    ))}
                </List>
            </Box>
        </Paper>
    );
};

const Overview: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default Overview;