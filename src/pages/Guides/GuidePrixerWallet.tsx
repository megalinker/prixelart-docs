//--- File: src/pages/Guides/GuidePrixerWallet.tsx ---

import React from 'react';
import { Typography, Paper, Divider, Box, Alert, List, ListItem, ListItemText, Avatar, ListItemIcon, TableContainer, Table, TableBody, TableRow, TableCell } from '@mui/material';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import PlaylistAddCheckIcon from '@mui/icons-material/PlaylistAddCheck';
import HistoryIcon from '@mui/icons-material/History';
import UndoIcon from '@mui/icons-material/Undo';
import GavelIcon from '@mui/icons-material/Gavel';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import SpeedIcon from '@mui/icons-material/Speed';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './GuidePrixerWallet.content';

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
                <Typography variant="h5" component="h2" gutterBottom id="core-concepts">
                    {pageContent.coreConceptsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.coreConceptsDesc}
                </Typography>
                <CodeBlock codeString={codeBlocks.relationshipDiagram} language="plaintext" />
                <List>
                    <ListItem>
                        <ListItemText
                            primaryTypographyProps={{ fontWeight: 'bold' }}
                            primary={pageContent.userRoleTitle}
                            secondary={pageContent.userRoleDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primaryTypographyProps={{ fontWeight: 'bold' }}
                            primary={pageContent.accountTitle}
                            secondary={pageContent.accountDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primaryTypographyProps={{ fontWeight: 'bold' }}
                            primary={pageContent.movementTitle}
                            secondary={pageContent.movementDesc}
                        />
                    </ListItem>
                </List>
                <Alert severity="warning">
                    <span dangerouslySetInnerHTML={{ __html: pageContent.criticalNote }} />
                </Alert>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="workflow-steps">
                    {pageContent.workflowTitle}
                </Typography>

                <Typography variant="h6" component="h3" gutterBottom id="step1-create-wallet" sx={{ mt: 2 }}>
                    {pageContent.step1Title}
                </Typography>
                <Typography paragraph>
                    {pageContent.step1Desc}
                </Typography>
                <CodeBlock codeString={codeBlocks.createAccountRequest} language="http" />
                <Typography fontWeight="bold">Success Response:</Typography>
                <CodeBlock codeString={codeBlocks.createAccountResponse} language="json" />

                <Typography variant="h6" component="h3" gutterBottom id="step2-commission-processing" sx={{ mt: 4 }}>
                    {pageContent.step2Title}
                </Typography>
                <Typography paragraph>
                    {pageContent.step2Desc}
                </Typography>
                <CodeBlock codeString={codeBlocks.commissionWorkflow} language="typescript" />

                <Typography variant="h6" component="h3" gutterBottom id="step3-manual-movements" sx={{ mt: 4 }}>
                    {pageContent.step3Title}
                </Typography>
                <Typography paragraph>
                    {pageContent.step3Desc}
                </Typography>
                <Typography fontWeight="bold">Creating a Movement:</Typography>
                <CodeBlock codeString={codeBlocks.createMovementRequest} language="http" />

                <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.reversingTitle}</Typography>
                <Typography paragraph>
                    {pageContent.reversingDesc}
                </Typography>
                <CodeBlock codeString={codeBlocks.reverseMovementRequest} language="http" />
                <Typography fontWeight="bold">Success Response:</Typography>
                <CodeBlock codeString={codeBlocks.reverseMovementResponse} language="json" />

                <Typography variant="h6" component="h3" gutterBottom id="step4-viewing-history" sx={{ mt: 4 }}>
                    {pageContent.step4Title}
                </Typography>
                <Typography paragraph>
                    {pageContent.step4Desc}
                </Typography>
                <Typography>{pageContent.endpointLabel} `GET /movement/read-all?destinatary=:accountId`</Typography>
                <Typography fontWeight="bold" sx={{ mt: 1 }}>Example Response:</Typography>
                <CodeBlock codeString={codeBlocks.readMovementsResponse} language="json" />
            </Box>
        </Paper>
    );
};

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
                <Typography variant="h5" component="h2" gutterBottom id="key-benefits">
                    {pageContent.keyBenefitsTitle}
                </Typography>
                <List dense>
                    <BenefitItem icon={<CheckCircleOutlineIcon color="success" />} text={pageContent.benefitAccuracy} />
                    <BenefitItem icon={<AutorenewIcon color="primary" />} text={pageContent.benefitEfficiency} />
                    <BenefitItem icon={<SpeedIcon color="secondary" />} text={pageContent.benefitTransparency} />
                    <BenefitItem icon={<FactCheckIcon color="action" />} text={pageContent.benefitAuditability} />
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="workflow-steps">
                    {pageContent.lifecycleTitle}
                </Typography>

                <TableContainer component={Paper} variant="outlined">
                    <Table sx={{ minWidth: 650 }} aria-label="artist payment lifecycle">
                        <TableBody>
                            <BusinessStep
                                phase={pageContent.phase1}
                                action={pageContent.action1}
                                systemRole={pageContent.role1}
                                outcome={pageContent.outcome1}
                                icon={<PlaylistAddCheckIcon />}
                            />
                            <BusinessStep
                                phase={pageContent.phase2}
                                action={pageContent.action2}
                                systemRole={pageContent.role2}
                                outcome={pageContent.outcome2}
                                icon={<PointOfSaleIcon />}
                            />
                            <BusinessStep
                                phase={pageContent.phase3}
                                action={pageContent.action3}
                                systemRole={pageContent.role3}
                                outcome={pageContent.outcome3}
                                icon={<ReceiptLongIcon />}
                            />
                            <BusinessStep
                                phase={pageContent.phase4}
                                action={pageContent.action4}
                                systemRole={pageContent.role4}
                                outcome={pageContent.outcome4}
                                icon={<GavelIcon />}
                            />
                        </TableBody>
                    </Table>
                </TableContainer>

                <Typography variant="h6" component="h3" gutterBottom id="viewing-history" sx={{ mt: 4 }}>
                    {pageContent.transparencyTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.transparencyDesc}
                </Typography>
            </Box>
        </Paper>
    );
};

// Helper components for the business view
const BenefitItem: React.FC<{ icon: React.ReactNode; text: string; }> = ({ icon, text }) => (
    <ListItem>
        <ListItemIcon sx={{ minWidth: 40 }}>{icon}</ListItemIcon>
        <ListItemText primary={text} />
    </ListItem>
);

const BusinessStep: React.FC<{ phase: string; action: string; systemRole: string; outcome: string; icon: React.ReactNode; }> = ({ phase, action, systemRole, outcome, icon }) => (
    <TableRow>
        <TableCell sx={{ width: '5%', textAlign: 'center', borderRight: 1, borderColor: 'divider' }}>
            <Avatar sx={{ bgcolor: 'primary.light', mx: 'auto' }}>{icon}</Avatar>
        </TableCell>
        <TableCell>
            <Typography variant="overline" color="text.secondary">{phase}</Typography>
            <Typography variant="h6" component="h3">{action}</Typography>
            <Typography variant="body2" sx={{ mt: 1 }}><strong>System's Role:</strong> {systemRole}</Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}><strong>Outcome:</strong> {outcome}</Typography>
        </TableCell>
    </TableRow>
);

const GuidePrixerWallet: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default GuidePrixerWallet;