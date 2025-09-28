//--- File: src/pages/Introduction/LocalSetup.tsx ---

import React from 'react';
import { Typography, Paper, Divider, Box, List, ListItem, ListItemIcon, ListItemText, Alert } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './LocalSetup.content';

const LocalSetup: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es : content.en;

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
                    <Typography variant="h5" component="h2" gutterBottom id="prerequisites">
                        {pageContent.prerequisitesTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.prerequisitesDesc}
                    </Typography>
                    <List dense>
                        {pageContent.prerequisitesItems.map((item, index) => (
                            <ListItem key={index} disableGutters>
                                <ListItemIcon sx={{ minWidth: 32 }}>
                                    <CheckCircleOutlineIcon color="primary" fontSize="small" />
                                </ListItemIcon>
                                <ListItemText primary={item} />
                            </ListItem>
                        ))}
                    </List>
                    <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 2 }}>
                        {pageContent.toolsTitle}
                    </Typography>
                    <List dense>
                        {pageContent.toolsItems.map((item, index) => (
                            <ListItem key={index} disableGutters>
                                <ListItemIcon sx={{ minWidth: 32 }}>
                                    <InfoOutlinedIcon color="action" fontSize="small" />
                                </ListItemIcon>
                                <ListItemText primary={item} />
                            </ListItem>
                        ))}
                    </List>
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="installation">
                        {pageContent.installationTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.installationDesc}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.installation} language="bash" />
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="local-storage">
                        {pageContent.storageTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.storageDesc1}
                    </Typography>
                    <Alert severity="warning" sx={{ mb: 2 }}>
                        {pageContent.storageAlert}
                    </Alert>
                    <Typography paragraph>
                        {pageContent.storageStep1}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.minioSetup} language="bash" />
                    <Typography paragraph sx={{ mt: 2 }}>
                        {pageContent.storageStep2}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.storageStep3}
                        <ul>
                            {pageContent.storageBuckets.map((bucket, index) => (
                                <li key={index}><Typography component="span" dangerouslySetInnerHTML={{ __html: bucket }} /></li>
                            ))}
                        </ul>
                    </Typography>
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="environment-variables">
                        {pageContent.envTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.envDesc1}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.envSetup} language="bash" />
                    <Typography paragraph sx={{ mt: 2 }}>
                        {pageContent.envDesc2}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.envVariables} language="bash" />
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="database-seeding">
                        {pageContent.seedingTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.seedingDesc}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.seedDatabase} language="bash" />
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="running-the-server">
                        {pageContent.runningTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.runningDesc1}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.runServer} language="bash" />
                    <Typography paragraph sx={{ mt: 2 }}>
                        {pageContent.runningDesc2}
                    </Typography>
                </Box>

                <Box component="section">
                    <Typography variant="h5" component="h2" gutterBottom id="verifying-setup">
                        {pageContent.verifyingTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.verifyingDesc1}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.verifyServer} language="bash" />
                    <Typography paragraph sx={{ mt: 2 }}>
                        {pageContent.verifyingDesc2}
                    </Typography>
                </Box>
            </Paper>
            <PageNavigation />
        </>
    );
};

export default LocalSetup;