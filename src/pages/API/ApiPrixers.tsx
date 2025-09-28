import React from 'react';
import { Typography, Paper, Divider, Box, Chip, Alert, List, ListItem, ListItemText } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiPrixers.content';

// --- Developer-Focused Content Component ---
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

            <Alert severity="info" sx={{ mb: 3 }}>
                <span dangerouslySetInnerHTML={{ __html: pageContent.keyConcept }} />
            </Alert>
            <CodeBlock codeString={codeBlocks.prixerSubDocument} language="json" />

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="prixer-onboarding">
                    {pageContent.onboardingTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.createProfileTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code">/prixer-registration</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.createProfileDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.authRequired}</Typography>
                    <Typography paragraph sx={{ mb: 1 }}>{pageContent.labels.userCreationAuth}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.registerPrixerBody} language="json" />
                    <Alert severity="warning" sx={{ mt: 2 }}>{pageContent.createProfileAlert}</Alert>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.promoteTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code">/prixer/promote</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.promoteDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }}>users.promoteToPrixer</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.promoteUserBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateProfileTitle}</Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/prixer/update</Typography>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/prixer/admin/update/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateProfileDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.authRequired}</Typography>
                    <Typography paragraph sx={{ mb: 1 }}>{pageContent.labels.adminOrPrixerAuth}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.updatePrixerBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateVisibilityTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/prixer/update-home/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateVisibilityDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }}>users.banPrixer</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.updateVisibilityBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.deleteProfileTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code">/prixers/destroyPrixer</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteProfileDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }}>users.deleteUser</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.deletePrixerBody} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="prixer-retrieval">
                    {pageContent.retrievalTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.getByUsernameTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code">/prixer/get/:username</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.getByUsernameDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.getPrixerSuccess} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readAllAdminTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code">/prixer/read-all</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAllAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }}>users.readAllUsers</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.readAllSuccess} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readAllActiveTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code">/prixer/read-all-active</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAllActiveDesc}</Typography>
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="prixer-stats">
                    {pageContent.dashboardTitle}
                </Typography>
                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.getStatsTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code">/prixer/readStats/:username</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.getStatsDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.authRequired}</Typography>
                    <Typography paragraph sx={{ mb: 1 }}>{pageContent.labels.statsAuth}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.getStatsSuccess} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="prixer-terms">
                    {pageContent.termsTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateTermsIndividualTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/prixer/update-terms/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateTermsIndividualDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.authRequired}</Typography>
                    <Typography paragraph sx={{ mb: 1 }}>{pageContent.labels.prixerAuth}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.updateTermsIndividualBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateTermsGlobalTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/prixer/update-home/updateTermsAgree</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateTermsGlobalDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }}>preferences.updateTermsAndCo</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.updateTermsGlobalBody} language="json" />
                </Box>
            </Box>
        </Paper>
    );
};

// --- Business-Focused Content Component ---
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

            <Alert severity="info" sx={{ mb: 3 }}>
                <span dangerouslySetInnerHTML={{ __html: pageContent.keyConcept }} />
            </Alert>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="core-features">
                    {pageContent.coreFeaturesTitle}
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
                    <ListItem>
                        <ListItemText
                            primary={pageContent.feature5Title}
                            secondary={pageContent.feature5Desc}
                        />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="terms-management">
                    {pageContent.termsManagementTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.termsManagementDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.termsFeature1Title}
                            secondary={pageContent.termsFeature1Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.termsFeature2Title}
                            secondary={pageContent.termsFeature2Desc}
                        />
                    </ListItem>
                </List>
            </Box>
        </Paper>
    );
};

// --- Main Component ---
const ApiPrixers: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiPrixers;