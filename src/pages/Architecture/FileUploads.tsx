import React from 'react';
import { Typography, Paper, Divider, Box, List, ListItem, ListItemIcon, ListItemText, Alert } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import SecurityIcon from '@mui/icons-material/Security';
import PublicIcon from '@mui/icons-material/Public';
import SyncIcon from '@mui/icons-material/Sync';
import PhotoFilterIcon from '@mui/icons-material/PhotoFilter';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import Grid2 from "@mui/material/Grid";
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './FileUploads.content';

const FileUploads: React.FC = () => {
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
                    <Typography variant="h5" component="h2" gutterBottom id="technologies-used">
                        {pageContent.techTitle}
                    </Typography>
                    <Grid2 container spacing={2}>
                        <Grid2 size={{ xs: 12, md: 6 }}>
                            <Typography fontWeight="bold">{pageContent.tech1Title}</Typography>
                            <Typography variant="body2">{pageContent.tech1Desc}</Typography>
                        </Grid2>
                        <Grid2 size={{ xs: 12, md: 6 }}>
                            <Typography fontWeight="bold">{pageContent.tech2Title}</Typography>
                            <Typography variant="body2">{pageContent.tech2Desc}</Typography>
                        </Grid2>
                        <Grid2 size={{ xs: 12, md: 6 }}>
                            <Typography fontWeight="bold">{pageContent.tech3Title}</Typography>
                            <Typography variant="body2">{pageContent.tech3Desc}</Typography>
                        </Grid2>
                    </Grid2>
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="the-upload-flow">
                        {pageContent.flowTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.flowDesc}
                    </Typography>
                    <List>
                        <ListItem>
                            <ListItemIcon><CloudUploadIcon color="primary" /></ListItemIcon>
                            <ListItemText
                                primary={pageContent.step1Title}
                                secondary={pageContent.step1Desc}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><VpnKeyIcon color="primary" /></ListItemIcon>
                            <ListItemText
                                primary={pageContent.step2Title}
                                secondary={pageContent.step2Desc}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><SecurityIcon color="primary" /></ListItemIcon>
                            <ListItemText
                                primary={pageContent.step3Title}
                                secondary={pageContent.step3Desc}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><SyncIcon color="primary" /></ListItemIcon>
                            <ListItemText
                                primary={pageContent.step4Title}
                                secondary={pageContent.step4Desc}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><PhotoFilterIcon color="primary" /></ListItemIcon>
                            <ListItemText
                                primary={pageContent.step5Title}
                                secondary={pageContent.step5Desc}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><PublicIcon color="primary" /></ListItemIcon>
                            <ListItemText
                                primary={pageContent.step6Title}
                                secondary={pageContent.step6Desc}
                            />
                        </ListItem>
                    </List>
                    <Alert severity="info" sx={{ mt: 2 }}>
                        {pageContent.twoBucketNote}
                    </Alert>
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="client-side-integration">
                        {pageContent.clientIntegrationTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.clientIntegrationDesc1}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.clientIntegrationDesc2}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.clientSideExample} language="javascript" />
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="implementation-details">
                        {pageContent.implDetailsTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.implDetailsDesc}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.onUploadFinishExample} language="typescript" />
                </Box>

                <Box component="section">
                    <Typography variant="h5" component="h2" gutterBottom id="key-considerations">
                        {pageContent.considerationsTitle}
                    </Typography>
                    <Alert severity="warning">
                        <Typography fontWeight="bold" gutterBottom>{pageContent.cleanupTitle}</Typography>
                        <Typography
                            variant="body2"
                            dangerouslySetInnerHTML={{ __html: pageContent.cleanupDesc }}
                        />
                    </Alert>
                </Box>

            </Paper>
            <PageNavigation />
        </>
    );
};

export default FileUploads;