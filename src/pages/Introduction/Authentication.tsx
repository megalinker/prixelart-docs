//--- File: src/pages/Introduction/Authentication.tsx ---

import React from 'react';
import { Typography, Paper, Divider, Box, Alert, List, ListItem, ListItemText, AlertTitle } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './Authentication.content';

// --- Developer-Focused Content Component ---
const DevContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.dev : content.en.dev;

    return (
        <Paper elevation={0} variant="outlined" sx={{ p: { xs: 2, sm: 4 } }}>
            <Typography variant="h4" component="h1" gutterBottom>
                {pageContent.title}
            </Typography>
            <Typography paragraph color="text.secondary">
                {pageContent.description}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="user-authentication">
                    {pageContent.userAuthSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.userAuthDesc}
                </Typography>

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 3 }}>
                    {pageContent.userLoginReqTitle}
                </Typography>
                <CodeBlock codeString={codeBlocks.userLoginRequest} language="http" />

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 3 }}>
                    {pageContent.userLoginSuccessTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.userLoginSuccessDesc}
                </Typography>
                <CodeBlock codeString={codeBlocks.userLoginResponse} language="json" />
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="admin-authentication">
                    {pageContent.adminAuthSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.adminAuthDesc}
                </Typography>

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 3 }}>
                    {pageContent.adminLoginReqTitle}
                </Typography>
                <CodeBlock codeString={codeBlocks.adminLoginRequest} language="http" />

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 3 }}>
                    {pageContent.adminLoginSuccessTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.adminLoginSuccessDesc}
                </Typography>
                <CodeBlock codeString={codeBlocks.adminLoginResponse} language="json" />
            </Box>

            <Divider sx={{ my: 4 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="logout">
                    {pageContent.logoutSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.logoutDesc}
                </Typography>
                <CodeBlock codeString={codeBlocks.logoutRequest} language="http" />
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="middleware-and-session-management">
                    {pageContent.middlewareSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.middlewareDesc}
                </Typography>

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 3 }}>
                    {pageContent.unauthAccessTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.unauthAccessDesc}
                </Typography>
                <CodeBlock codeString={codeBlocks.unauthenticatedResponse} language="json" />

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 3 }}>
                    {pageContent.middlewareExampleTitle}
                </Typography>
                <CodeBlock codeString={codeBlocks.ensureAuthMiddleware} language="typescript" />
            </Box>

            <Divider sx={{ my: 4 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="password-recovery">
                    {pageContent.passwordRecoverySectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.passwordRecoveryDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary={pageContent.passwordRecoveryStep1} secondary={pageContent.passwordRecoveryStep1Desc} />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary={pageContent.passwordRecoveryStep2} secondary={pageContent.passwordRecoveryStep2Desc} />
                    </ListItem>
                </List>

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 3 }}>
                    {pageContent.forgotPasswordReqTitle}
                </Typography>
                <CodeBlock codeString={codeBlocks.forgotPasswordRequest} language="http" />

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 3 }}>
                    {pageContent.resetPasswordReqTitle}
                </Typography>
                <CodeBlock codeString={codeBlocks.resetPasswordRequest} language="http" />
            </Box>

            <Alert severity="info" sx={{ mt: 4 }}>
                <AlertTitle>{pageContent.cookieSecurityAlertTitle}</AlertTitle>
                {pageContent.cookieSecurityAlertDesc}
            </Alert>
        </Paper>
    );
};

// --- Business-Focused Content Component ---
const BusinessContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.business : content.en.business;

    return (
        <Paper elevation={0} variant="outlined" sx={{ p: { xs: 2, sm: 4 } }}>
            <Typography variant="h4" component="h1" gutterBottom>
                {pageContent.title}
            </Typography>
            <Typography paragraph color="text.secondary">
                {pageContent.description}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="user-access">
                    {pageContent.userAccessSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.userAccessDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary={pageContent.feature1Title} secondary={pageContent.feature1Desc} />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary={pageContent.feature2Title} secondary={pageContent.feature2Desc} />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary={pageContent.feature3Title} secondary={pageContent.feature3Desc} />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary={pageContent.feature4Title} secondary={pageContent.feature4Desc} />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="admin-access">
                    {pageContent.adminAccessSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.adminAccessDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary={pageContent.feature5Title} secondary={pageContent.feature5Desc} />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary={pageContent.feature6Title} secondary={pageContent.feature6Desc} />
                    </ListItem>
                </List>
                <Alert severity="info" sx={{ mt: 2 }}>
                    {pageContent.securityAlert}
                </Alert>
            </Box>
        </Paper>
    );
};

// --- Main Component ---
const Authentication: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default Authentication;