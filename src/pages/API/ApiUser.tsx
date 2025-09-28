//--- File: src/pages/API/ApiUser.tsx ---

import React from 'react';
import { Typography, Paper, Divider, Box, Chip, List, ListItem, ListItemText, Alert } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiUser.content';

// --- Developer Content Component ---
const DevContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.dev : content.en.dev;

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

            {/* Public Authentication */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="user-auth">
                    {pageContent.publicAuthTitle}
                </Typography>
                <Alert severity="info" sx={{ mb: 2 }}>{pageContent.publicAuthAlert}</Alert>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.registerTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/register</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.registerDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.registerBody} language="json" />
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.registerSuccess} language="json" />
                    <Typography fontWeight="bold">{pageContent.labels.failureResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.registerFailure} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.loginTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/login</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.loginDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.loginBody} language="json" />
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.loginSuccess} language="json" />
                    <Typography fontWeight="bold">{pageContent.labels.failureResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.loginFailure} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.forgotPasswordTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/forgot-password</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.forgotPasswordDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.forgotPasswordBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.resetPasswordTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/reset-password</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.resetPasswordDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.resetPasswordBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.checkTokenTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/pw-token-check</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.checkTokenDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.checkTokenBody} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* User Authenticated Endpoints */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="user-authenticated">
                    {pageContent.userAuthTitle}
                </Typography>
                <Alert severity="info" sx={{ mb: 2 }}>{pageContent.userAuthAlert}</Alert>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.getCurrentUserTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/me</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.getCurrentUserDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.loginSuccess} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.logoutTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/logout</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.logoutDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.changePasswordTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/password-change</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.changePasswordDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.changePasswordBody} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Prixer-Specific Endpoints */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="prixer-endpoints">
                    {pageContent.prixerEndpointsTitle}
                </Typography>
                <Alert severity="info" sx={{ mb: 2 }}>{pageContent.prixerEndpointsAlert}</Alert>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readPrixerStatsTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/prixer/readStats/:username</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readPrixerStatsDesc}</Typography>
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Administrative User Management */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="admin-user-crud">
                    {pageContent.adminCrudTitle}
                </Typography>
                <Alert severity="warning" sx={{ mb: 2 }}>
                    <Typography component="div" dangerouslySetInnerHTML={{ __html: pageContent.adminCrudAlert }} />
                </Alert>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.createUserTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/user/create</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.createUserDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>users.createConsumer</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.registerBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readAllUsersTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/user/read-all</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAllUsersDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>users.readAllUsers</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readUserByIdTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/user/read/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readUserByIdDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>users.readAllUsers</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readUsersByIdsTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/users/by-ids</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readUsersByIdsDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>users.readAllUsers</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.usersByIdsBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readUserByAccountTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/user/getByAccount</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readUserByAccountDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>users.readPrixerBalance</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.userByAccountBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateUserTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/user/update/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateUserDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>users.updateUser</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBodyPartial}</Typography>
                    <CodeBlock codeString={codeBlocks.updateUserBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.changePrixerPasswordTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/change-prixer-password</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.changePrixerPasswordDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>users.updateUser</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.deleteUserTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/user/delete/:username</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteUserDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>users.deleteUser</Typography>
                </Box>
            </Box>
        </Paper>
    );
};

// --- Business Content Component ---
const BusinessContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.business : content.en.business;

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
                <Typography variant="h5" component="h2" gutterBottom id="key-features">
                    {pageContent.keyFeaturesTitle}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.feature1Title}
                            secondary={pageContent.feature1Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.feature2Title}
                            secondary={pageContent.feature2Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.feature3Title}
                            secondary={pageContent.feature3Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.feature4Title}
                            secondary={pageContent.feature4Desc}
                        />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="user-prixer-relationship">
                    {pageContent.relationshipTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.relationshipDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.relationship1Title}
                            secondary={pageContent.relationship1Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.relationship2Title}
                            secondary={pageContent.relationship2Desc}
                        />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="admin-capabilities">
                    {pageContent.adminCapsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.adminCapsDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.adminCap1Title}
                            secondary={pageContent.adminCap1Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.adminCap2Title}
                            secondary={pageContent.adminCap2Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.adminCap3Title}
                            secondary={pageContent.adminCap3Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.adminCap4Title}
                            secondary={pageContent.adminCap4Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.adminCap5Title}
                            secondary={pageContent.adminCap5Desc}
                        />
                    </ListItem>
                </List>
                <Alert severity="info" sx={{ mt: 2 }}>
                    <Typography component="div" dangerouslySetInnerHTML={{ __html: pageContent.securityAlert }} />
                </Alert>
            </Box>
        </Paper>
    );
};

// --- Main Component ---
const ApiUser: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiUser;