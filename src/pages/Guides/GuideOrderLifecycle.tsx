//--- File: src/pages/Guides/GuideOrderLifecycle.tsx ---

import React from 'react';
import { Typography, Paper, Divider, Box, Stepper, Step, StepLabel, StepContent, Alert, AlertTitle, List, ListItem } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './GuideOrderLifecycle.content';

// --- Developer-Focused Component ---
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
                <Typography variant="h5" component="h2" gutterBottom id="overview">
                    {pageContent.overviewTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.overviewDesc1}
                </Typography>
                <ol>
                    <li><Typography dangerouslySetInnerHTML={{ __html: pageContent.overviewList1 }} /></li>
                    <li><Typography dangerouslySetInnerHTML={{ __html: pageContent.overviewList2 }} /></li>
                    <li><Typography dangerouslySetInnerHTML={{ __html: pageContent.overviewList3 }} /></li>
                </ol>
                <Typography paragraph>
                    {pageContent.overviewDesc2}
                </Typography>
            </Box>

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="workflow-steps">
                    {pageContent.workflowStepsTitle}
                </Typography>
                <Stepper orientation="vertical" activeStep={-1}>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step1Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step1Desc1}</Typography>
                            <CodeBlock codeString={codeBlocks.orderCreationRequest} language="json" />
                            <Typography paragraph sx={{ mt: 2 }}>{pageContent.step1Desc2}</Typography>
                            <ul>
                                <li><Typography>{pageContent.step1BackendAction1}</Typography></li>
                                <li><Typography>{pageContent.step1BackendAction2}</Typography></li>
                                <li><Typography>{pageContent.step1BackendAction3}</Typography></li>
                                <li><Typography>{pageContent.step1BackendAction4}</Typography></li>
                                <li><Typography>{pageContent.step1BackendAction5}</Typography></li>
                                <li><Typography>{pageContent.step1BackendAction6}</Typography></li>
                            </ul>
                            <Typography fontWeight="bold">{pageContent.step1ResultingDoc}</Typography>
                            <CodeBlock codeString={codeBlocks.initialOrderDocument} language="json" />
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step2Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step2Desc1}</Typography>
                            <CodeBlock codeString={codeBlocks.updatePaymentStatus} language="json" />
                            <Alert severity="info" sx={{ mt: 2 }}>{pageContent.step2Alert}</Alert>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step3Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step3Desc1}</Typography>
                            <CodeBlock codeString={codeBlocks.updateItemAndOrderStatus} language="json" />
                            <Typography paragraph sx={{ mt: 2 }}>{pageContent.step3Desc2}</Typography>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step4Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step4Desc1}</Typography>
                            <CodeBlock codeString={codeBlocks.finalUpdateForCommission} language="json" />
                            <Alert severity="warning" sx={{ my: 2 }}>
                                <AlertTitle>{pageContent.step4AlertTitle}</AlertTitle>
                                {pageContent.step4AlertDesc}
                            </Alert>
                            <Typography paragraph>{pageContent.step4Desc2}</Typography>
                            <ol>
                                <li><Typography>{pageContent.step4CommissionAction1}</Typography></li>
                                <li><Typography>{pageContent.step4CommissionAction2}</Typography></li>
                                <li><Typography>{pageContent.step4CommissionAction3}</Typography></li>
                                <li><Typography>{pageContent.step4CommissionAction4}</Typography></li>
                                <li><Typography>{pageContent.step4CommissionAction5}</Typography></li>
                                <li><Typography>{pageContent.step4CommissionAction6}</Typography></li>
                                <li><Typography>{pageContent.step4CommissionAction7}</Typography></li>
                                <li><Typography>{pageContent.step4CommissionAction8}</Typography></li>
                            </ol>
                            <Typography paragraph>{pageContent.step4Desc3}</Typography>
                        </StepContent>
                    </Step>
                </Stepper>
            </Box>
        </Paper>
    );
};

// --- Business-Focused Component ---
const BusinessContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.business : content.en.business;
    
    // Helper function to render the alert description with styled components
    const renderAlertDescription = () => (
        <Typography>
            {pageContent.step4AlertDesc.split('<Box')[0]}
            <Box component="span" sx={{ fontWeight: 'bold' }}>"Finished"</Box>
            {pageContent.step4AlertDesc.split('</Box>')[1].split('<Box')[0]}
            <Box component="span" sx={{ fontWeight: 'bold' }}>"Paid"</Box>
            {pageContent.step4AlertDesc.split('</Box>')[2]}
        </Typography>
    );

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
                <Typography variant="h5" component="h2" gutterBottom id="overview">
                    {pageContent.overviewTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.overviewDesc1}
                </Typography>
                <ol>
                    <li><Typography dangerouslySetInnerHTML={{ __html: pageContent.overviewList1 }} /></li>
                    <li><Typography dangerouslySetInnerHTML={{ __html: pageContent.overviewList2 }} /></li>
                    <li><Typography dangerouslySetInnerHTML={{ __html: pageContent.overviewList3 }} /></li>
                </ol>
                <Typography paragraph>
                    {pageContent.overviewDesc2}
                </Typography>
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
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step4Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step4Desc1}</Typography>
                            <Alert severity="info" sx={{ my: 2 }}>
                                <AlertTitle>{pageContent.step4AlertTitle}</AlertTitle>
                                {renderAlertDescription()}
                            </Alert>
                            <Typography paragraph>{pageContent.step4Desc2}</Typography>
                            <ol>
                                <li><Typography>{pageContent.step4FinancialAction1}</Typography></li>
                                <li><Typography>{pageContent.step4FinancialAction2}</Typography></li>
                                <li><Typography>{pageContent.step4FinancialAction3}</Typography></li>
                                <li><Typography>{pageContent.step4FinancialAction4}</Typography></li>
                            </ol>
                            <Typography paragraph>{pageContent.step4Desc3}</Typography>
                        </StepContent>
                    </Step>
                </Stepper>
            </Box>
        </Paper>
    );
};


const GuideOrderLifecycle: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default GuideOrderLifecycle;