import React from 'react';
import { Typography, Paper, Divider, Box, List, ListItem, ListItemText, Alert, Chip, Table, TableHead, TableRow, TableCell, TableBody, TableContainer } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './Permissions.content';

// --- Developer Content Component ---
const DevContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.dev : content.en.dev;
    const [benefitTitle, benefitText] = pageContent.architectureBenefit.split(':');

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
                <Typography variant="h5" component="h2" gutterBottom id="architecture">
                    {pageContent.architectureTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.architectureDesc}
                </Typography>
                <Alert severity="success" variant="outlined">
                    <Typography>
                        <strong>{benefitTitle}:</strong>{benefitText}
                    </Typography>
                </Alert>
            </Box>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="key-concepts">
                    {pageContent.keyConceptsTitle}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primaryTypographyProps={{ fontWeight: 'bold' }}
                            primary={pageContent.conceptAdminArea}
                            secondary={pageContent.conceptAdminAreaDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primaryTypographyProps={{ fontWeight: 'bold' }}
                            primary={pageContent.conceptPermissionsDoc}
                            secondary={pageContent.conceptPermissionsDocDesc}
                        />
                    </ListItem>
                </List>
            </Box>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="data-models">
                    {pageContent.dataModelsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.dataModelsDesc}
                </Typography>
                <Typography variant="h6" gutterBottom>{pageContent.modelPermissions}</Typography>
                <CodeBlock codeString={codeBlocks.permissionsV2Model} language="typescript" />
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>{pageContent.modelAdmin}</Typography>
                <CodeBlock codeString={codeBlocks.adminModel} language="typescript" />
            </Box>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="the-flow">
                    {pageContent.flowTitle}
                </Typography>
                <List>
                    <ListItem><ListItemText primary={pageContent.flowStep1} secondary={pageContent.flowStep1Desc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.flowStep2} secondary={pageContent.flowStep2Desc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.flowStep3} secondary={pageContent.flowStep3Desc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.flowStep4} secondary={pageContent.flowStep4Desc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.flowStep5} secondary={pageContent.flowStep5Desc} /></ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="code-examples">
                    {pageContent.codeExamplesTitle}
                </Typography>
                <Typography variant="h6" gutterBottom>{pageContent.exampleGetService}</Typography>
                <Typography paragraph>{pageContent.exampleGetServiceDesc}</Typography>
                <CodeBlock codeString={codeBlocks.getPermissionsExample} language="typescript" />

                <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>{pageContent.exampleMiddleware}</Typography>
                <Typography paragraph>{pageContent.exampleMiddlewareDesc}</Typography>
                <CodeBlock codeString={codeBlocks.ensureAuthenticatedExample} language="typescript" />

                <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>{pageContent.exampleControllerCheck}</Typography>
                <Typography paragraph>{pageContent.exampleControllerCheckDesc}</Typography>
                <CodeBlock codeString={codeBlocks.permissionCheckExample} language="typescript" />
            </Box>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="new-permission-guide">
                    {pageContent.newPermissionGuideTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.newPermissionGuideDesc}
                </Typography>
                <List>
                    <ListItem>
                        <Chip label="1" color="primary" variant="outlined" sx={{ mr: 2 }} />
                        <ListItemText primary={pageContent.guideStep1} secondary={pageContent.guideStep1Desc} />
                    </ListItem>
                    <ListItem>
                        <Chip label="2" color="primary" variant="outlined" sx={{ mr: 2 }} />
                        <ListItemText primary={pageContent.guideStep2} secondary={pageContent.guideStep2Desc} />
                    </ListItem>
                    <ListItem>
                        <Chip label="3" color="primary" variant="outlined" sx={{ mr: 2 }} />
                        <ListItemText primary={pageContent.guideStep3} secondary={pageContent.guideStep3Desc} />
                    </ListItem>
                    <ListItem>
                        <Chip label="4" color="primary" variant="outlined" sx={{ mr: 2 }} />
                        <ListItemText primary={pageContent.guideStep4} secondary={pageContent.guideStep4Desc} />
                    </ListItem>
                </List>
            </Box>
        </Paper>
    );
};

// --- Business Content Component ---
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
                <Typography variant="h5" component="h2" gutterBottom id="what-are-roles">
                    {pageContent.whatAreRolesTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.whatAreRolesDesc}
                </Typography>
                <Alert severity="info" variant="outlined">
                    {pageContent.whatAreRolesAlert}
                </Alert>
            </Box>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="available-roles">
                    {pageContent.availableRolesTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.availableRolesDesc}
                </Typography>
                <TableContainer component={Paper} variant="outlined">
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 'bold' }}>{pageContent.roleNameHeader}</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>{pageContent.responsibilitiesHeader}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell>{pageContent.roleMaster}</TableCell>
                                <TableCell>{pageContent.roleMasterDesc}</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>{pageContent.roleSales}</TableCell>
                                <TableCell>{pageContent.roleSalesDesc}</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>{pageContent.roleProduction}</TableCell>
                                <TableCell>{pageContent.roleProductionDesc}</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>{pageContent.roleContent}</TableCell>
                                <TableCell>{pageContent.roleContentDesc}</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>{pageContent.roleFinance}</TableCell>
                                <TableCell>{pageContent.roleFinanceDesc}</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="managing-roles">
                    {pageContent.managingRolesTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.managingRolesDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary={pageContent.managingRolesCreate} secondary={pageContent.managingRolesCreateDesc} />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary={pageContent.managingRolesAssign} secondary={pageContent.managingRolesAssignDesc} />
                    </ListItem>
                </List>
            </Box>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="how-it-works">
                    {pageContent.howItWorksTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.howItWorksDesc}
                </Typography>
            </Box>
        </Paper>
    );
};


// --- Main Component ---
const Permissions: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default Permissions;