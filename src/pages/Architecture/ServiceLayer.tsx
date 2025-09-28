import React from 'react';
import { Typography, Paper, Divider, Box, List, ListItem, ListItemIcon, ListItemText, Alert, AlertTitle } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ServiceLayer.content';

const ServiceLayer: React.FC = () => {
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
                    <Typography variant="h5" component="h2" gutterBottom id="core-principle">
                        {pageContent.corePrincipleTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.corePrincipleP1}
                    </Typography>
                    <Alert severity="info" variant="outlined" sx={{ my: 2 }}>
                        <Typography>
                            {pageContent.corePrincipleAlert}
                        </Typography>
                    </Alert>
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.responsibilitiesTitle}</Typography>
                    <List dense>
                        {pageContent.responsibilities.map((item, index) => (
                             <ListItem key={index}>
                                <ListItemIcon><CheckCircleOutlineIcon color="success" /></ListItemIcon>
                                <ListItemText primary={item.title} secondary={item.desc} />
                            </ListItem>
                        ))}
                    </List>

                    <Alert severity="warning" sx={{ mt: 2 }}>
                        <AlertTitle>{pageContent.responsibilitiesAlertTitle}</AlertTitle>
                        {pageContent.responsibilitiesAlert}
                    </Alert>
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.returnTypeTitle}</Typography>
                    <Typography paragraph>
                        {pageContent.returnTypeP1}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.prixResponseInterface} language="typescript" />
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box component="section">
                    <Typography variant="h5" component="h2" gutterBottom id="service-in-action">
                        {pageContent.exampleSectionTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.exampleSectionP1}
                    </Typography>

                    <List>
                        {pageContent.exampleSteps.map((step, index) => (
                             <ListItem key={index}>
                                <ListItemText
                                    primaryTypographyProps={{ fontWeight: 'bold' }}
                                    primary={step.title}
                                    secondary={step.desc}
                                />
                            </ListItem>
                        ))}
                    </List>

                    <Typography paragraph sx={{ mt: 2 }}>
                        {pageContent.exampleSectionP2}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.serviceExample} language="typescript" />
                </Box>
            </Paper>
            <PageNavigation />
        </>
    );
};

export default ServiceLayer;