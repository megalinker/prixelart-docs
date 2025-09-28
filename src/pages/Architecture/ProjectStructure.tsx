import React from 'react';
import { Typography, Paper, Divider, Box, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import DescriptionIcon from '@mui/icons-material/Description';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ProjectStructure.content';

const ProjectStructure: React.FC = () => {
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
                    <Typography variant="h5" component="h2" gutterBottom id="high-level-structure">
                        {pageContent.highLevel.title}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.highLevel.description}
                    </Typography>
                    <List>
                        <ListItem>
                            <ListItemIcon><FolderIcon color="primary" /></ListItemIcon>
                            <ListItemText primary={pageContent.highLevel.featureModules} secondary={pageContent.highLevel.featureModulesDesc} />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><FolderIcon color="primary" /></ListItemIcon>
                            <ListItemText primary={pageContent.highLevel.coreShared} secondary={pageContent.highLevel.coreSharedDesc} />
                        </ListItem>
                    </List>
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="module-anatomy">
                        {pageContent.moduleAnatomy.title}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.moduleAnatomy.description}
                    </Typography>
                    <Box sx={{ bgcolor: 'action.hover', p: 2, borderRadius: 1, mb: 2, fontFamily: 'monospace' }}>
                        <CodeBlock codeString={codeBlocks.directoryStructure} language="bash" />
                    </Box>
                    <List>
                        <ListItem>
                            <ListItemIcon><DescriptionIcon color="primary" /></ListItemIcon>
                            <ListItemText
                                primaryTypographyProps={{ component: 'div' }}
                                primary={<Typography fontWeight="bold">{pageContent.moduleAnatomy.modelTitle}</Typography>}
                                secondary={pageContent.moduleAnatomy.modelDesc}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><DescriptionIcon color="primary" /></ListItemIcon>
                            <ListItemText
                                primaryTypographyProps={{ component: 'div' }}
                                primary={<Typography fontWeight="bold">{pageContent.moduleAnatomy.servicesTitle}</Typography>}
                                secondary={pageContent.moduleAnatomy.servicesDesc}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><DescriptionIcon color="primary" /></ListItemIcon>
                            <ListItemText
                                primaryTypographyProps={{ component: 'div' }}
                                primary={<Typography fontWeight="bold">{pageContent.moduleAnatomy.controllersTitle}</Typography>}
                                secondary={pageContent.moduleAnatomy.controllersDesc}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><DescriptionIcon color="primary" /></ListItemIcon>
                            <ListItemText
                                primaryTypographyProps={{ component: 'div' }}
                                primary={<Typography fontWeight="bold">{pageContent.moduleAnatomy.routesTitle}</Typography>}
                                secondary={pageContent.moduleAnatomy.routesDesc}
                            />
                        </ListItem>
                    </List>
                </Box>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="core-files">
                        {pageContent.coreFiles.title}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.coreFiles.description}
                    </Typography>
                    <List>
                        <ListItem>
                            <ListItemIcon><DescriptionIcon color="secondary" /></ListItemIcon>
                            <ListItemText primary={pageContent.coreFiles.serverTitle} secondary={pageContent.coreFiles.serverDesc} />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><DescriptionIcon color="secondary" /></ListItemIcon>
                            <ListItemText primary={pageContent.coreFiles.mongoTitle} secondary={pageContent.coreFiles.mongoDesc} />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon><FolderIcon color="secondary" /></ListItemIcon>
                            <ListItemText primary={pageContent.coreFiles.typesTitle} secondary={pageContent.coreFiles.typesDesc} />
                        </ListItem>
                    </List>
                </Box>

                <Box component="section">
                    <Typography variant="h5" component="h2" gutterBottom id="data-flow">
                        {pageContent.dataFlow.title}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.dataFlow.description}
                    </Typography>
                    <Typography sx={{ fontFamily: 'monospace', textAlign: 'center', my: 3, wordBreak: 'break-word' }}>
                        {pageContent.dataFlow.flowDiagram}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.dataFlow.separationIntro}
                    </Typography>
                    <List dense>
                        <ListItem><ListItemText primary={pageContent.dataFlow.routesConcern} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.dataFlow.controllersConcern} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.dataFlow.servicesConcern} /></ListItem>
                    </List>
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="controller-example">
                        {pageContent.controllerExample.title}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.controllerExample.description}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.controllerExample} language="typescript" />
                </Box>

                <Box component="section">
                    <Typography variant="h5" component="h2" gutterBottom id="service-example">
                        {pageContent.serviceExample.title}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.serviceExample.description}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.serviceExample} language="typescript" />
                </Box>

            </Paper>
            <PageNavigation />
        </>
    );
};

export default ProjectStructure;