import React from 'react';
import { Typography, Paper, Divider, Box, Chip, Alert, List, ListItem, ListItemText, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiAccounts.content';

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
                <Typography dangerouslySetInnerHTML={{ __html: pageContent.interchangeableNote }} />
            </Alert>

            <Divider sx={{ my: 3 }} />

            {/* Data Model */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="data-model">
                    {pageContent.dataModelTitle}
                </Typography>
                <Typography paragraph>{pageContent.dataModelDesc}</Typography>
                <CodeBlock codeString={codeBlocks.accountModel} language="json" />
            </Box>

            {/* Create Account */}
            <Box component="section" sx={{ mb: 4, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="h5" component="h2" gutterBottom id="create-account">
                    {pageContent.createAccountTitle}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                    <Typography component="code" sx={{ fontFamily: 'monospace' }}>/account/create</Typography>
                </Box>
                <Typography paragraph>
                    {pageContent.createAccountDesc}
                </Typography>
                <Typography variant="h6" component="h3" gutterBottom>{pageContent.labels.auth}</Typography>
                <Typography paragraph>{pageContent.labels.adminRequired}</Typography>
                <Typography variant="h6" component="h3" gutterBottom>{pageContent.labels.permissionRequired}</Typography>
                <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>movement.createWallet</Typography>

                <Typography variant="h6" component="h3" gutterBottom>{pageContent.labels.reqBody}</Typography>
                <TableContainer component={Paper} variant="outlined" sx={{ mb: 2 }}>
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>{pageContent.labels.tableField}</TableCell>
                                <TableCell>{pageContent.labels.tableType}</TableCell>
                                <TableCell>{pageContent.labels.tableDesc}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell><code>email</code></TableCell>
                                <TableCell>string</TableCell>
                                <TableCell dangerouslySetInnerHTML={{ __html: pageContent.labels.emailDesc }} />
                            </TableRow>
                            <TableRow>
                                <TableCell><code>balance</code></TableCell>
                                <TableCell>number</TableCell>
                                <TableCell dangerouslySetInnerHTML={{ __html: pageContent.labels.balanceDesc }} />
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
                <CodeBlock codeString={codeBlocks.createAccountBody} language="json" />

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 2 }}>{pageContent.labels.responses}</Typography>
                <Typography fontWeight="bold">{pageContent.labels.success201}</Typography>
                <CodeBlock codeString={codeBlocks.createAccountSuccess} language="json" />
                <Typography fontWeight="bold" sx={{ mt: 1 }}>{pageContent.labels.error400}</Typography>
                <Typography paragraph>{pageContent.labels.error400Desc}</Typography>
                <CodeBlock codeString={codeBlocks.createAccountError} language="json" />
            </Box>

            {/* Check Balance (Admin) */}
            <Box component="section" sx={{ mb: 4, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="h5" component="h2" gutterBottom id="check-balance-admin">
                    {pageContent.checkBalanceAdminTitle}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Chip label="GET" color="success" size="small" />
                    <Typography component="code" sx={{ fontFamily: 'monospace' }}>/account/readById/:id</Typography>
                </Box>
                <Typography paragraph>
                    {pageContent.checkBalanceAdminDesc}
                </Typography>
                <Typography variant="h6" component="h3" gutterBottom>{pageContent.labels.auth}</Typography>
                <Typography paragraph>{pageContent.labels.adminRequired}</Typography>

                <Typography variant="h6" component="h3" gutterBottom>{pageContent.labels.urlParams}</Typography>
                <Typography paragraph dangerouslySetInnerHTML={{ __html: pageContent.labels.paramId }} />

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 2 }}>{pageContent.labels.responses}</Typography>
                <Typography fontWeight="bold">{pageContent.labels.success200}</Typography>
                <CodeBlock codeString={codeBlocks.checkBalanceSuccess} language="json" />
                <Typography fontWeight="bold" sx={{ mt: 1 }}>{pageContent.labels.error404}</Typography>
                <CodeBlock codeString={codeBlocks.checkBalanceError} language="json" />
            </Box>

            {/* Check Balance (User) */}
            <Box component="section" sx={{ mb: 4, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="h5" component="h2" gutterBottom id="check-balance-user">
                    {pageContent.checkBalanceUserTitle}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Chip label="GET" color="success" size="small" />
                    <Typography component="code" sx={{ fontFamily: 'monospace' }}>/account/readMyAccount/:id</Typography>
                </Box>
                <Typography paragraph>
                    {pageContent.checkBalanceUserDesc}
                </Typography>
                <Alert severity="warning" sx={{ mb: 2 }}>
                    <Typography dangerouslySetInnerHTML={{ __html: pageContent.securityVulnerabilityNote }} />
                </Alert>
                <Typography variant="h6" component="h3" gutterBottom>{pageContent.labels.auth}</Typography>
                <Typography paragraph>{pageContent.labels.userRequired}</Typography>

                <Typography variant="h6" component="h3" gutterBottom>{pageContent.labels.urlParams}</Typography>
                <Typography paragraph dangerouslySetInnerHTML={{ __html: pageContent.labels.paramUserId }} />

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 2 }}>{pageContent.labels.responses}</Typography>
                <Typography fontWeight="bold">{pageContent.labels.success200}</Typography>
                <CodeBlock codeString={codeBlocks.checkBalanceSuccess} language="json" />
                <Typography fontWeight="bold" sx={{ mt: 1 }}>{pageContent.labels.error404}</Typography>
                <CodeBlock codeString={codeBlocks.checkBalanceError} language="json" />
            </Box>

            {/* Read All Accounts */}
            <Box component="section" sx={{ mb: 4, py: 2 }}>
                <Typography variant="h5" component="h2" gutterBottom id="read-all-accounts">
                    {pageContent.readAllTitle}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                    <Typography component="code" sx={{ fontFamily: 'monospace' }}>/account/readAll</Typography>
                </Box>
                <Typography paragraph>
                    {pageContent.readAllDesc}
                </Typography>
                <Alert severity="info" sx={{ mb: 2 }}>
                    {pageContent.postForGetNote}
                </Alert>
                <Typography variant="h6" component="h3" gutterBottom>{pageContent.labels.auth}</Typography>
                <Typography paragraph>{pageContent.labels.adminRequired}</Typography>
                <Typography variant="h6" component="h3" gutterBottom>{pageContent.labels.permissionRequired}</Typography>
                <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>users.readPrixerBalance</Typography>

                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 2 }}>{pageContent.labels.responses}</Typography>
                <Typography fontWeight="bold">{pageContent.labels.success200}</Typography>
                <CodeBlock codeString={codeBlocks.readAllSuccess} language="json" />
            </Box>
        </Paper>
    );
};

// --- Business-Focused Component ---
const BusinessContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.business : content.en.business;
    const workflowSteps = [
        pageContent.workflowStep1,
        pageContent.workflowStep2,
        pageContent.workflowStep3,
        pageContent.workflowStep4,
    ];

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
                <Typography variant="h5" component="h2" gutterBottom id="operational-workflow">
                    {pageContent.workflowTitle}
                </Typography>
                <Alert severity="info" sx={{ mt: 2 }}>
                    <Typography>
                        {pageContent.workflowAlert}
                    </Typography>
                    <ol>
                        {workflowSteps.map((step, index) => (
                            <li key={index}>
                                <Typography dangerouslySetInnerHTML={{ __html: step }} />
                            </li>
                        ))}
                    </ol>
                </Alert>
            </Box>
        </Paper>
    );
};

// --- Main Component ---
const ApiAccounts: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiAccounts;