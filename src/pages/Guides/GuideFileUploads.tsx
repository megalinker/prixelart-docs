//--- File: src/pages/Guides/GuideFileUploads.tsx ---

import React from 'react';
import { Typography, Paper, Divider, Box, Stepper, Step, StepLabel, StepContent, Alert, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import HubIcon from '@mui/icons-material/Hub';
import PhotoFilterIcon from '@mui/icons-material/PhotoFilter';
import PublicIcon from '@mui/icons-material/Public';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './GuideFileUploads.content';

// --- DEV CONTENT COMPONENT ---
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

            <Alert severity="info" sx={{ mb: 3 }}>
                <Typography fontWeight="bold">{pageContent.twoBucketStrategyTitle}</Typography>
                <Typography component="div" sx={{ mt: 1 }}>{pageContent.twoBucketStrategyDesc}</Typography>
                <ul>
                    <li dangerouslySetInnerHTML={{ __html: pageContent.privateBucketDesc }} />
                    <li dangerouslySetInnerHTML={{ __html: pageContent.publicBucketDesc }} />
                </ul>
            </Alert>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="pipeline-diagram">
                    {pageContent.pipelineDiagramTitle}
                </Typography>
                <CodeBlock codeString={codeBlocks.pipelineDiagram} language="plaintext" />
            </Box>

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="workflow-steps">
                    {pageContent.workflowStepsTitle}
                </Typography>
                <Stepper orientation="vertical" activeStep={-1}>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step1Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step1Desc}</Typography>
                            <Typography fontWeight="bold">{pageContent.tusEndpointLabel}</Typography>
                            <CodeBlock codeString={codeBlocks.tusEndpoint} language="bash" />
                            <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.clientMetadataLabel}</Typography>
                            <CodeBlock codeString={codeBlocks.tusClientMetadata} language="javascript" />
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step2Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step2Desc}</Typography>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step3Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step3Desc}</Typography>
                            <Alert severity="warning" sx={{ my: 2 }}>
                                <Typography component="div" dangerouslySetInnerHTML={{ __html: pageContent.conditionalLogicAlert }} />
                            </Alert>
                            <Typography fontWeight="bold">{pageContent.serverLogicLabel}</Typography>
                            <CodeBlock codeString={codeBlocks.onUploadFinishLogic} language="javascript" />
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step4Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step4Desc}</Typography>
                            <Typography fontWeight="bold">{pageContent.criticalHeaderLabel}</Typography>
                            <Typography paragraph>{pageContent.criticalHeaderDesc}</Typography>
                            <CodeBlock codeString={codeBlocks.finalResponseHeader} language="http" />
                            <Typography paragraph sx={{ mt: 2 }}>{pageContent.finalStepDesc}</Typography>
                        </StepContent>
                    </Step>
                </Stepper>
            </Box>
        </Paper>
    );
};

// --- BUSINESS CONTENT COMPONENT ---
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
                <Typography variant="h5" component="h2" gutterBottom id="key-features">
                    {pageContent.keyFeaturesTitle}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemIcon><SecurityIcon color="primary" /></ListItemIcon>
                        <ListItemText primary={pageContent.feature1Title} secondary={pageContent.feature1Desc} />
                    </ListItem>
                    <ListItem>
                        <ListItemIcon><SpeedIcon color="secondary" /></ListItemIcon>
                        <ListItemText primary={pageContent.feature2Title} secondary={pageContent.feature2Desc} />
                    </ListItem>
                    <ListItem>
                        <ListItemIcon><HubIcon color="success" /></ListItemIcon>
                        <ListItemText primary={pageContent.feature3Title} secondary={pageContent.feature3Desc} />
                    </ListItem>
                </List>
            </Box>

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="the-process">
                    {pageContent.processTitle}
                </Typography>
                <Stepper orientation="vertical" activeStep={-1}>
                    <Step expanded>
                        <StepLabel icon={<CloudUploadIcon />}>
                            <Typography variant="h6">{pageContent.processStep1Title}</Typography>
                        </StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.processStep1Desc}</Typography>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel icon={<PhotoFilterIcon />}>
                            <Typography variant="h6">{pageContent.processStep2Title}</Typography>
                        </StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.processStep2Desc}</Typography>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel icon={<PublicIcon />}>
                            <Typography variant="h6">{pageContent.processStep3Title}</Typography>
                        </StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.processStep3Desc}</Typography>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel icon={<CheckCircleOutlineIcon />}>
                            <Typography variant="h6">{pageContent.processStep4Title}</Typography>
                        </StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.processStep4Desc}</Typography>
                        </StepContent>
                    </Step>
                </Stepper>
            </Box>
        </Paper>
    );
};

// --- MAIN COMPONENT ---
const GuideFileUploads: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default GuideFileUploads;