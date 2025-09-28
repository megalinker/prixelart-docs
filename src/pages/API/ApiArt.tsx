import React from 'react';
import { Typography, Paper, Divider, Box, Chip, List, ListItem, ListItemText, Alert, AlertTitle } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiArt.content';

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
            <Alert severity="info" sx={{ mb: 2 }}>
                <Typography component="div" dangerouslySetInnerHTML={{ __html: pageContent.idNote }} />
            </Alert>

            <Divider sx={{ my: 3 }} />

            {/* Art CRUD */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="art-crud">
                    {pageContent.crudTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.createArtTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/create</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.createArtDesc}</Typography>
                    <Alert severity="warning" variant="outlined" sx={{ mb: 2 }}>
                        <Typography component="div" dangerouslySetInnerHTML={{ __html: pageContent.devNoteCreate }} />
                    </Alert>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authUser}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.createArtBody} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.createArtSuccessResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.updateArtAdminTitle}
                    </Typography>
                    <Alert severity="error" sx={{ mb: 2 }}>
                        <AlertTitle>{pageContent.routeConflictTitle}</AlertTitle>
                        <span dangerouslySetInnerHTML={{ __html: pageContent.routeConflictDesc }} />
                    </Alert>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/update/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateArtAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authAdmin}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>art.updateArt</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.updateArtBody} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.updateArtSuccessResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.updateArtPrixerTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/update/:id</Typography>
                    </Box>
                    <Typography paragraph dangerouslySetInnerHTML={{ __html: pageContent.updateArtPrixerDesc }} />
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authUser}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.deleteArtTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/delete/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteArtDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authAdmin}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>art.deleteArt</Typography>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.deleteArtSuccessResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.disableArtTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/disable/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.disableArtDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authAdmin}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>art.artBan</Typography>
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Art Reading/Querying */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="art-reading">
                    {pageContent.readingTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readAllAdminTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/read-all</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAllAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authAdmin}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>art.readAllArts</Typography>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.readAllAdminSuccessResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readGalleryTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/read-gallery</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readGalleryDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authNone}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.readGalleryBody} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.readGallerySuccessResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readByPrixerTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/read-by-prixer/:username</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readByPrixerDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authNone}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.urlParams}</Typography>
                    <CodeBlock codeString={codeBlocks.readByPrixerParams} language="text" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.readByPrixerSuccessResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readByIdPublicTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/read-by-id/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readByIdPublicDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authNone}</Typography>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.readByIdSuccessResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readByIdAdminTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/read-by-objid/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readByIdAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authAdmin}</Typography>
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Art Utilities */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="art-utils">
                    {pageContent.utilsTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.getLatestTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/get-latest</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.getLatestDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.getRandomTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/random</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.getRandomDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.rankArtTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/rank/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.rankArtDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authAdmin}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>art.updateArt</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.rankArtBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.getBestSellersTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/bestSellers</Typography>
                    </Box>
                    <Alert severity="warning" sx={{ mt: 2 }}>
                        {pageContent.getBestSellersAlert}
                    </Alert>
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Anomalous & Deprecated Endpoints */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="art-anomalies">
                    {pageContent.anomaliesTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.anomalousGetTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="error" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/art/update/:id</Typography>
                    </Box>
                    <Typography paragraph>
                        {pageContent.anomalousGetDesc}
                    </Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>{pageContent.labels.authUser}</Typography>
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

            <Alert severity="info" sx={{ mb: 3 }}>
                <Typography component="div" dangerouslySetInnerHTML={{ __html: pageContent.keyConcept }} />
            </Alert>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="key-features">
                    {pageContent.featuresTitle}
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
                <Typography variant="h5" component="h2" gutterBottom id="discovery-tools">
                    {pageContent.discoveryTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.discoveryDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.discovery1Title}
                            secondary={pageContent.discovery1Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.discovery2Title}
                            secondary={pageContent.discovery2Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.discovery3Title}
                            secondary={pageContent.discovery3Desc}
                        />
                    </ListItem>
                </List>
            </Box>
        </Paper>
    );
};

// --- Main Component ---
const ApiArt: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiArt;