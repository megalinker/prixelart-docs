//--- File: src/pages/Guides/GuideOnboardingPrixer.tsx ---

import React from 'react';
import { Typography, Paper, Divider, Box, Stepper, Step, StepLabel, StepContent, Alert, List, ListItem, ListItemText } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './GuideOnboardingPrixer.content';

// --- Dev Content Component ---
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
                <span dangerouslySetInnerHTML={{ __html: pageContent.keyConcept }} />
            </Alert>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="onboarding-flow">
                    {pageContent.onboardingFlowsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.onboardingFlowsDesc}
                </Typography>

                {/* --- ADMIN-LED FLOW --- */}
                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 4, mb: 2 }}>
                    {pageContent.flowATitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.flowADesc}
                </Typography>
                <Stepper orientation="vertical" activeStep={-1}>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.flowAStep1Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.flowAStep1Desc}</Typography>
                            <Typography fontWeight="bold">{pageContent.labels.apiEndpoint}</Typography>
                            <CodeBlock codeString="POST /user/create" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.adminPermission}</Typography>
                            <CodeBlock codeString="users.createConsumer" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                            <CodeBlock codeString={codeBlocks.createUserBody} language="json" />
                            <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse}</Typography>
                            <CodeBlock codeString={codeBlocks.createUserResponse} language="json" />
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.flowAStep2Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.flowAStep2Desc}</Typography>
                            <Typography fontWeight="bold">{pageContent.labels.apiEndpoint}</Typography>
                            <CodeBlock codeString="POST /prixer/promote" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.adminPermission}</Typography>
                            <CodeBlock codeString="users.promoteToPrixer" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                            <CodeBlock codeString={codeBlocks.promoteUserBody} language="json" />
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.flowAStep3Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.flowAStep3Desc}</Typography>
                            <Typography fontWeight="bold">{pageContent.labels.apiEndpoint}</Typography>
                            <CodeBlock codeString="PUT /prixer/admin/update/:id" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.adminPermission}</Typography>
                            <CodeBlock codeString="users.updateUser" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                            <CodeBlock codeString={codeBlocks.updatePrixerProfileBody} language="json" />
                            <Alert severity="warning" sx={{ my: 2 }}>
                                <span dangerouslySetInnerHTML={{ __html: pageContent.flowAStep3Alert }} />
                            </Alert>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.flowAStep4Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.flowAStep4Desc}</Typography>
                            <Typography fontWeight="bold">{pageContent.labels.apiEndpoint}</Typography>
                            <CodeBlock codeString="POST /account/create" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.adminPermission}</Typography>
                            <CodeBlock codeString="movement.createWallet" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                            <CodeBlock codeString={codeBlocks.createWalletBody} language="json" />
                        </StepContent>
                    </Step>
                </Stepper>

                {/* --- USER-LED FLOW --- */}
                <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 4, mb: 2 }}>
                    {pageContent.flowBTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.flowBDesc}
                </Typography>
                <Stepper orientation="vertical" activeStep={-1}>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.flowBStep1Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.flowBStep1Desc}</Typography>
                            <Typography fontWeight="bold">{pageContent.labels.apiEndpoint}</Typography>
                            <CodeBlock codeString="POST /register" language="bash" />
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.flowBStep2Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.flowBStep2Desc}</Typography>
                            <Typography fontWeight="bold">{pageContent.labels.apiEndpoint}</Typography>
                            <CodeBlock codeString="POST /prixer-registration/:userId" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.authRequired}</Typography>
                            <Typography paragraph>{pageContent.labels.userAuth}</Typography>
                            <Typography fontWeight="bold">{pageContent.labels.reqBodyMultipart}</Typography>
                            <CodeBlock codeString={codeBlocks.createPrixerProfileBody} language="json" />
                            <Alert severity="warning" sx={{ my: 2 }}>
                                <span dangerouslySetInnerHTML={{ __html: pageContent.flowBStep2Alert }} />
                            </Alert>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.flowBStep3Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.flowBStep3Desc}</Typography>
                            <Typography fontWeight="bold">{pageContent.labels.apiEndpoint}</Typography>
                            <CodeBlock codeString="POST /account/create" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.adminPermission}</Typography>
                            <CodeBlock codeString="movement.createWallet" language="bash" />
                            <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                            <CodeBlock codeString={codeBlocks.createWalletBody} language="json" />
                        </StepContent>
                    </Step>
                </Stepper>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="final-result">
                    {pageContent.finalResultTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.finalResultDesc}
                </Typography>
                <CodeBlock codeString={codeBlocks.finalUserDocument} language="json" />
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

            <Alert severity="info" sx={{ mb: 3 }}>
                <span dangerouslySetInnerHTML={{ __html: pageContent.keyConcept }} />
            </Alert>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="onboarding-process">
                    {pageContent.processTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.processDesc}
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
                            <ul>
                                <li><Typography>{pageContent.step3Item1}</Typography></li>
                                <li><Typography>{pageContent.step3Item2}</Typography></li>
                                <li><Typography>{pageContent.step3Item3}</Typography></li>
                                <li><Typography>{pageContent.step3Item4}</Typography></li>
                            </ul>
                        </StepContent>
                    </Step>

                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step4Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step4Desc}</Typography>
                        </StepContent>
                    </Step>
                </Stepper>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="final-outcome">
                    {pageContent.outcomeTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.outcomeDesc}
                </Typography>
            </Box>
        </Paper>
    );
};

// --- Main Component ---
const GuideOnboardingPrixer: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default GuideOnboardingPrixer;