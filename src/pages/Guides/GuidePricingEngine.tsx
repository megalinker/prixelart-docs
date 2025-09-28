import React from 'react';
import { Typography, Paper, Divider, Box, Stepper, Step, StepLabel, StepContent, Alert, AlertTitle, List, ListItem, ListItemText, Chip } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './GuidePricingEngine.content';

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
                <Typography dangerouslySetInnerHTML={{ __html: pageContent.keyConcept }} />
            </Alert>

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="calculation-pipeline">
                    {pageContent.pipelineTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.pipelineDesc}
                </Typography>

                <Stepper orientation="vertical" activeStep={-1}>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step1Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>{pageContent.step1Desc}</Typography>
                            <CodeBlock codeString={codeBlocks.productVariantExample} language="json" />
                            <ul>
                                <li><Typography>{pageContent.step1ListItem1}</Typography></li>
                                <li><Typography>{pageContent.step1ListItem2}</Typography></li>
                            </ul>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step2Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>
                                {pageContent.step2Desc1}
                            </Typography>
                            <CodeBlock codeString={codeBlocks.artExample} language="json" />
                            <Typography paragraph sx={{ mt: 2 }}>{pageContent.step2Desc2}</Typography>
                            <ol>
                                <li><Typography>{pageContent.step2ListItem1}</Typography></li>
                                <li><Typography>{pageContent.step2ListItem2}</Typography></li>
                                <li><Typography>{pageContent.step2ListItem3}</Typography></li>
                            </ol>
                            <Alert severity="warning">{pageContent.step2Alert}</Alert>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step3Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>
                                {pageContent.step3Desc1}
                            </Typography>
                            <CodeBlock codeString={codeBlocks.surchargeExample} language="json" />
                            <Typography paragraph sx={{ mt: 2 }}>{pageContent.step3Desc2}</Typography>
                            <ul>
                                <li><Typography>{pageContent.step3ListItem1}</Typography></li>
                                <li><Typography>{pageContent.step3ListItem2}</Typography></li>
                                <li><Typography>{pageContent.step3ListItem3}</Typography></li>
                                <li><Typography>{pageContent.step3ListItem4}</Typography></li>
                            </ul>
                            <Typography paragraph>{pageContent.step3Desc3}</Typography>
                            <Typography fontWeight="bold">{pageContent.step3Result}</Typography>
                        </StepContent>
                    </Step>
                    <Step expanded>
                        <StepLabel><Typography variant="h6">{pageContent.step4Title}</Typography></StepLabel>
                        <StepContent>
                            <Typography paragraph>
                                {pageContent.step4Desc1}
                            </Typography>
                            <CodeBlock codeString={codeBlocks.discountExample} language="json" />
                            <Alert severity="error" sx={{ my: 2 }}>
                                <AlertTitle>{pageContent.step4AlertTitle}</AlertTitle>
                                <Typography dangerouslySetInnerHTML={{ __html: pageContent.step4AlertContent }} />
                            </Alert>
                            <Typography paragraph>{pageContent.step4Desc2}</Typography>
                            <Typography fontWeight="bold">{pageContent.step4Result}</Typography>
                        </StepContent>
                    </Step>
                </Stepper>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="api-endpoint">
                    {pageContent.apiSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.apiSectionDesc}
                </Typography>
                <Typography fontWeight="bold">{pageContent.apiRequestLabel}</Typography>
                <CodeBlock codeString={codeBlocks.getVariantPriceRequest} language="http" />
                <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.apiResponseLabel}</Typography>
                <CodeBlock codeString={codeBlocks.getVariantPriceResponse} language="json" />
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
                <Typography variant="h5" component="h2" gutterBottom id="pricing-formula">
                    {pageContent.formulaTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.formulaDesc}
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 3, p: 2, border: '1px dashed', borderColor: 'divider', borderRadius: 2 }}>
                    <Chip label={pageContent.formulaChip1} color="default" sx={{ mb: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>+</Typography>
                    <Chip label={pageContent.formulaChip2} color="info" sx={{ my: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>+</Typography>
                    <Chip label={pageContent.formulaChip3} color="warning" sx={{ my: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'error.main' }}>-</Typography>
                    <Chip label={pageContent.formulaChip4} color="success" sx={{ mt: 1 }} />
                    <Typography variant="h4" sx={{ mt: 2, fontWeight: 'bold' }}>=</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{pageContent.formulaResult}</Typography>
                </Box>
            </Box>

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="components-explained">
                    {pageContent.componentsTitle}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.component1Title}
                            secondary={pageContent.component1Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.component2Title}
                            secondary={pageContent.component2Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.component3Title}
                            secondary={pageContent.component3Desc}
                        />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section">
                <Typography variant="h5" component="h2" gutterBottom id="example-scenario">
                    {pageContent.scenarioTitle}
                </Typography>
                <Typography paragraph>{pageContent.scenarioDesc}</Typography>
                <ol>
                    <li><Typography dangerouslySetInnerHTML={{ __html: pageContent.scenarioListItem1 }} /></li>
                    <li><Typography dangerouslySetInnerHTML={{ __html: pageContent.scenarioListItem2 }} /></li>
                    <li><Typography dangerouslySetInnerHTML={{ __html: pageContent.scenarioListItem3 }} /></li>
                    <li><Typography dangerouslySetInnerHTML={{ __html: pageContent.scenarioListItem4 }} /></li>
                </ol>
                <Alert severity="success" icon={false} sx={{ mt: 2 }}>
                    <AlertTitle sx={{ fontWeight: 'bold' }}>{pageContent.scenarioAlertTitle}</AlertTitle>
                    {pageContent.scenarioAlertContent}
                </Alert>
            </Box>
        </Paper>
    );
};


// --- Main Component ---
const GuidePricingEngine: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default GuidePricingEngine;