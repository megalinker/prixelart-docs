import React from 'react';
import { Typography, Paper, Divider, Box, Chip, Alert, List, ListItem, ListItemText } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiPreferences.content';

// --- Developer-Focused Component ---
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

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="authentication">
                    {pageContent.authSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.authNote}
                </Typography>
                <Typography fontWeight="bold" gutterBottom>Common Error Responses:</Typography>
                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography component="code">401 Unauthorized</Typography>
                    <Typography paragraph sx={{ mt: 1 }}>{pageContent.error401Desc}</Typography>
                    <CodeBlock codeString={codeBlocks.error401Unauthorized} language="json" />
                </Box>
                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography component="code">403 Forbidden</Typography>
                    <Typography paragraph sx={{ mt: 1 }}>{pageContent.error403Desc}</Typography>
                    <CodeBlock codeString={codeBlocks.error403Forbidden} language="json" />
                </Box>
                <Box sx={{ my: 2, py: 2 }}>
                    <Typography component="code">404 Not Found</Typography>
                    <Typography paragraph sx={{ mt: 1 }}>{pageContent.error404Desc}</Typography>
                    <CodeBlock codeString={codeBlocks.error404NotFound} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="carousel-management">
                    {pageContent.carouselTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.carouselDesc}
                </Typography>

                <Typography fontWeight="bold">{pageContent.carouselModelTitle}</Typography>
                <List dense>
                    <ListItem><ListItemText primary="_id: ObjectId" secondary={pageContent.carouselModelId} /></ListItem>
                    <ListItem><ListItemText primary="type: string" secondary={pageContent.carouselModelType} /></ListItem>
                    <ListItem><ListItemText primary="imageURL: string" secondary={pageContent.carouselModelUrl} /></ListItem>
                    <ListItem><ListItemText primary="position: number" secondary={pageContent.carouselModelPosition} /></ListItem>
                </List>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readCarouselTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code">/carousel</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readCarouselDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.createCarouselTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code">/carousel</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.createCarouselDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }}>preferences.createBanner</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.createCarouselItemBody} language="json" />
                    <Typography fontWeight="bold">{pageContent.labels.success201}</Typography>
                    <CodeBlock codeString={codeBlocks.createCarouselItemSuccess} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.deleteCarouselTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code">/carousel/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteCarouselDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.urlParam}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }} dangerouslySetInnerHTML={{ __html: pageContent.labels.paramIdDesc }} />
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }}>preferences.deleteBanner</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateOrderTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/carousel/order/:type</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateOrderDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }}>preferences.updateBanner</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.urlParam}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }} dangerouslySetInnerHTML={{ __html: pageContent.labels.paramTypeDesc }} />
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.updateCarouselOrderBody} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="terms-and-conditions">
                    {pageContent.termsTitle}
                </Typography>
                <Typography fontWeight="bold">{pageContent.termsModelTitle}</Typography>
                <List dense>
                    <ListItem><ListItemText primary="termsAndConditions: string" secondary={pageContent.termsModelContent} /></ListItem>
                </List>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readTermsTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code">/termsAndConditions/read</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readTermsDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateTermsTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/termsAndConditions/update</Typography>
                    </Box>
                    <Typography paragraph>
                        {pageContent.updateTermsDesc}
                        <Alert severity="warning" sx={{ mt: 1 }}>
                            <span dangerouslySetInnerHTML={{ __html: pageContent.updateTermsAlert }} />
                        </Alert>
                    </Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 1 }}>preferences.updateTermsAndCo</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.updateTermsBody} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="utility-endpoints">
                    {pageContent.utilityTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readDollarTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code">/dollarValue/read</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readDollarDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.success200}</Typography>
                    <CodeBlock codeString={codeBlocks.readDollarValueSuccess} language="json" />
                </Box>
            </Box>
        </Paper>
    );
};

// --- Business-Focused Component ---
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
                <Typography variant="h5" component="h2" gutterBottom id="typical-users">
                    {pageContent.usersTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.usersDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Marketing Team" secondary={pageContent.marketingRole} />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Legal / Operations Team" secondary={pageContent.legalRole} />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="homepage-banners">
                    {pageContent.bannersTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.bannersDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Separate Banners for Desktop & Mobile" secondary={pageContent.bannersFeature1} />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Full Control Over Content" secondary={pageContent.bannersFeature2} />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="legal-documents">
                    {pageContent.legalTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.legalDesc}
                </Typography>
                <Alert severity="warning">
                    <span dangerouslySetInnerHTML={{ __html: pageContent.legalAlert }} />
                </Alert>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="utility-settings">
                    {pageContent.utilityTitle_business}
                </Typography>
                <Typography paragraph>
                    {pageContent.utilityDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Live Exchange Rate" secondary={pageContent.utilityFeature1} />
                    </ListItem>
                </List>
            </Box>
        </Paper>
    );
};

// --- Main Component ---
const ApiPreferences: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiPreferences;