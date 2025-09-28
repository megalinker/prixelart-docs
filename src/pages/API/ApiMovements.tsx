import React from 'react';
import { Typography, Paper, Divider, Box, Chip, Alert, List, ListItem, ListItemText } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiMovements.content';

// --- Developer Documentation Component ---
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

            {/* Create Movement */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="create-movement">
                    {pageContent.createMovementTitle}
                </Typography>
                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/movement/create</Typography>
                    </Box>
                    <Typography paragraph>
                        {pageContent.createMovementDesc}
                    </Typography>
                    <Alert severity="info" sx={{ mb: 2 }}>
                        <span dangerouslySetInnerHTML={{ __html: pageContent.transactionalNote }} />
                    </Alert>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography paragraph>{pageContent.labels.adminRequired}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>movements.createMovement</Typography>

                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary="destinatary" secondary={<span dangerouslySetInnerHTML={{ __html: pageContent.labels.destinatary }} />} /></ListItem>
                        <ListItem><ListItemText primary="description" secondary={<span dangerouslySetInnerHTML={{ __html: pageContent.labels.description }} />} /></ListItem>
                        <ListItem><ListItemText primary="type" secondary={<span dangerouslySetInnerHTML={{ __html: pageContent.labels.type }} />} /></ListItem>
                        <ListItem><ListItemText primary="value" secondary={<span dangerouslySetInnerHTML={{ __html: pageContent.labels.value }} />} /></ListItem>
                        <ListItem><ListItemText primary="order" secondary={<span dangerouslySetInnerHTML={{ __html: pageContent.labels.order }} />} /></ListItem>
                    </List>
                    <CodeBlock codeString={codeBlocks.createMovementBody} language="json" />

                    <Alert severity="warning" sx={{ my: 2 }}>
                        <span dangerouslySetInnerHTML={{ __html: pageContent.fileUploadNote }} />
                    </Alert>

                    <Typography fontWeight="bold">{pageContent.labels.success201}</Typography>
                    <CodeBlock codeString={codeBlocks.createMovementSuccess} language="json" />
                    <Typography fontWeight="bold">{pageContent.labels.responses}</Typography>
                    <CodeBlock codeString={codeBlocks.createMovementError400} language="json" />
                    <CodeBlock codeString={codeBlocks.error403} language="json" />
                </Box>
            </Box>

            {/* Read Movements */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="read-movements">
                    {pageContent.readMovementsTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readByAccountUserTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/movement/readByAccount</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readByAccountUserDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography paragraph>{pageContent.labels.userRequired}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.readByAccountBody} language="json" />
                    <Typography fontWeight="bold">{pageContent.labels.success200}</Typography>
                    <CodeBlock codeString={codeBlocks.readByAccountSuccess} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readByPrixerAdminTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/movement/readByPrixer</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readByPrixerAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography paragraph>{pageContent.labels.adminRequired}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>movements.readMovementsByPrixer</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.readByAccountBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readAllPaginatedTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/movement/read-all</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAllPaginatedDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography paragraph>{pageContent.labels.adminRequired}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>movements.readAllMovements</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.query_params}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary="page" secondary={pageContent.labels.page} /></ListItem>
                        <ListItem><ListItemText primary="limit" secondary={pageContent.labels.limit} /></ListItem>
                        <ListItem><ListItemText primary="sortBy" secondary={pageContent.labels.sortBy} /></ListItem>
                        <ListItem><ListItemText primary="sortOrder" secondary={pageContent.labels.sortOrder} /></ListItem>
                        <ListItem><ListItemText primary="type" secondary={pageContent.labels.filterType} /></ListItem>
                        <ListItem><ListItemText primary="search" secondary={pageContent.labels.search} /></ListItem>
                        <ListItem><ListItemText primary="destinatary" secondary={pageContent.labels.filterDestinatary} /></ListItem>
                    </List>
                    <Typography fontWeight="bold">{pageContent.labels.success200}</Typography>
                    <CodeBlock codeString={codeBlocks.readAllSuccess} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readByIdTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/movement/read-by-id/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readByIdDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography paragraph>{pageContent.labels.adminRequired}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>movements.readAllMovements</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.path_params}</Typography>
                    <List dense><ListItem><ListItemText primary="id" secondary={pageContent.labels.paramId} /></ListItem></List>
                    <Typography fontWeight="bold">{pageContent.labels.responses}</Typography>
                    <CodeBlock codeString={codeBlocks.error404} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Reverse Movement */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="reverse-movement">
                    {pageContent.reverseMovementTitle}
                </Typography>
                <Box sx={{ my: 2, py: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/movement/reverse/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.reverseMovementDesc}</Typography>
                    <Alert severity="info" sx={{ mb: 2 }}>
                        <span dangerouslySetInnerHTML={{ __html: pageContent.transactionalNote }} />
                    </Alert>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography>
                    <Typography paragraph>{pageContent.labels.adminRequired}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>movements.reverseMovement</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.path_params}</Typography>
                    <List dense><ListItem><ListItemText primary="id" secondary={pageContent.labels.paramId} /></ListItem></List>
                    <Typography fontWeight="bold">{pageContent.labels.success200}</Typography>
                    <Typography paragraph>{pageContent.labels.successReverse}</Typography>
                    <CodeBlock codeString={codeBlocks.reverseMovementSuccess} language="json" />
                    <Typography fontWeight="bold">{pageContent.labels.responses}</Typography>
                    <CodeBlock codeString={codeBlocks.error404} language="json" />
                </Box>
            </Box>
        </Paper>
    );
};

// --- Business Documentation Component ---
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
                <Typography variant="h5" component="h2" gutterBottom id="business-value">
                    {pageContent.businessValueTitle}
                </Typography>
                <List>
                    <ListItem><ListItemText primary={pageContent.feature1} secondary={pageContent.feature1Desc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.feature2} secondary={pageContent.feature2Desc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.feature3} secondary={pageContent.feature3Desc} /></ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="core-processes">
                    {pageContent.coreProcessesTitle}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.process1}
                            secondary={pageContent.process1Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.process2}
                            secondary={pageContent.process2Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.process3}
                            secondary={pageContent.process3Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.process4}
                            secondary={pageContent.process4Desc}
                        />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="viewing-history">
                    {pageContent.viewingHistoryTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.viewingHistoryDesc}
                </Typography>
                <ul>
                    <li>{pageContent.historyPoint1}</li>
                    <li>{pageContent.historyPoint2}</li>
                    <li>{pageContent.historyPoint3}</li>
                    <li>{pageContent.historyPoint4}</li>
                </ul>
                <Alert severity="info" sx={{ mt: 2 }}>
                    <span dangerouslySetInnerHTML={{ __html: pageContent.financialIntegrityNote }} />
                </Alert>
            </Box>
        </Paper>
    );
};


// --- Main Component ---
const ApiMovements: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiMovements;