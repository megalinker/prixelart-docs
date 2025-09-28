import React from 'react';
import { Typography, Paper, Divider, Box, Alert, AlertTitle, List, ListItem, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiResponse.content';

// Helper function to parse simple <strong> tags from translation strings
const renderWithStrong = (text: string) => {
    if (!text || !text.includes('<strong>')) {
        return text;
    }
    // Split by <strong>...</strong>, keeping the captured content
    const parts = text.split(/<strong>(.*?)<\/strong>/g);
    return (
        <>
            {parts.map((part, index) =>
                // Every odd-indexed part is the content of a <strong> tag
                index % 2 === 1 ? (
                    <Box component="span" sx={{ fontWeight: 'bold' }} key={index}>
                        {part}
                    </Box>
                ) : (
                    part
                )
            )}
        </>
    );
};


const ApiResponse: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.dev : content.en.dev;

    return (
        <>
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
                    <Typography variant="h5" component="h2" gutterBottom id="the-prixresponse-interface">
                        {pageContent.interfaceTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.interfaceDesc}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.prixResponseType} language="typescript" />
                    <List sx={{ listStyleType: 'disc', pl: 4 }}>
                        <ListItem sx={{ display: 'list-item' }}>
                            <Typography>
                                {renderWithStrong(pageContent.fieldSuccess)}
                            </Typography>
                        </ListItem>
                        <ListItem sx={{ display: 'list-item' }}>
                            <Typography>
                                {renderWithStrong(pageContent.fieldMessage)}
                            </Typography>
                        </ListItem>
                        <ListItem sx={{ display: 'list-item' }}>
                            <Typography>
                                {renderWithStrong(pageContent.fieldResult)}
                            </Typography>
                        </ListItem>
                    </List>
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="why-this-pattern">
                        {pageContent.benefitsTitle}
                    </Typography>
                    <List>
                        <ListItem>{renderWithStrong(pageContent.benefitConsistency)}</ListItem>
                        <ListItem>{renderWithStrong(pageContent.benefitErrorHandling)}</ListItem>
                        <ListItem>{renderWithStrong(pageContent.benefitCommunication)}</ListItem>
                        <ListItem>{renderWithStrong(pageContent.benefitDecoupling)}</ListItem>
                    </List>
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="implementation-in-services">
                        {pageContent.servicesTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.servicesDesc}
                    </Typography>
                    <Alert severity="info" sx={{ mb: 2 }}>
                        <AlertTitle>{pageContent.servicesAlertTitle}</AlertTitle>
                        {pageContent.servicesAlertDesc}
                    </Alert>
                    <CodeBlock codeString={codeBlocks.successExample} language="typescript" />
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="usage-in-controllers">
                        {pageContent.controllersTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.controllersDesc}
                    </Typography>

                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.statusCodesTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.statusCodesDesc}
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>{pageContent.tableScenario}</TableCell>
                                    <TableCell>{pageContent.tableStatus}</TableCell>
                                    <TableCell>{pageContent.tableDesc}</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell>{pageContent.scenarioGet}</TableCell>
                                    <TableCell>{pageContent.statusGet}</TableCell>
                                    <TableCell>{pageContent.descGet}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>{pageContent.scenarioPost}</TableCell>
                                    <TableCell>{pageContent.statusPost}</TableCell>
                                    <TableCell>{pageContent.descPost}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>{pageContent.scenarioValidation}</TableCell>
                                    <TableCell>{pageContent.statusValidation}</TableCell>
                                    <TableCell>{pageContent.descValidation}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>{pageContent.scenarioAuth}</TableCell>
                                    <TableCell>{pageContent.statusAuth}</TableCell>
                                    <TableCell>{pageContent.descAuth}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>{pageContent.scenarioPermission}</TableCell>
                                    <TableCell>{pageContent.statusPermission}</TableCell>
                                    <TableCell>{pageContent.descPermission}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>{pageContent.scenarioNotFound}</TableCell>
                                    <TableCell>{pageContent.statusNotFound}</TableCell>
                                    <TableCell>{pageContent.descNotFound}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Typography paragraph sx={{ mt: 2 }}>
                        {pageContent.controllerExampleDesc}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.controllerUsageExample} language="typescript" />
                </Box>

                <Box component="section">
                    <Typography variant="h5" component="h2" gutterBottom id="frontend-consumption">
                        {pageContent.frontendTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.frontendDesc}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.frontendExample} language="typescript" />
                </Box>
            </Paper>
            <PageNavigation />
        </>
    );
};

export default ApiResponse;