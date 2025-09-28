import React from 'react';
import { Typography, Paper, Divider, Box, Chip, Alert, List, ListItem, ListItemText } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiOrders.content';

// --- DEV CONTENT COMPONENT ---
const DevContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.dev : content.en.dev;

    return (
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

            <Alert severity="info" sx={{ mb: 3 }}>
                <span dangerouslySetInnerHTML={{ __html: pageContent.keyConcept }} />
            </Alert>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="order-model-overview">
                    {pageContent.modelTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.modelDesc}
                </Typography>
                <CodeBlock codeString={codeBlocks.orderModelOverview} language="typescript" />
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="order-management">
                    {pageContent.mgmtTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.createAdminTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} /><Typography component="code">/order/create</Typography></Box>
                    <Typography paragraph>{pageContent.createAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>Admin</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>orders.create</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.createOrderBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.createClientTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} /><Typography component="code">/order/createv2</Typography></Box>
                    <Typography paragraph>{pageContent.createClientDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>Public / Authenticated User</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readByIdTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/order/read/:id</Typography></Box>
                    <Typography paragraph>{pageContent.readByIdDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>Public</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readByEmailTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="POST" color="success" size="small" /><Typography component="code">/order/byEmail</Typography></Box>
                    <Typography paragraph>{pageContent.readByEmailDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>Authenticated User</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readAllLegacyTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/order/read-all</Typography></Box>
                    <Typography paragraph>{pageContent.readAllLegacyDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>Admin</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>orders.readAllOrders</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.addVoucherTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="PUT" color="warning" size="small" /><Typography component="code">/order/addVoucher/:id</Typography></Box>
                    <Typography paragraph>{pageContent.addVoucherDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>Admin</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>orders.updatePayDetails</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateOrderTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="PUT" color="warning" size="small" /><Typography component="code">/order/update/:id</Typography></Box>
                    <Typography paragraph>{pageContent.updateOrderDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>Admin</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>orders.updateDetails</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBodyPartial}</Typography>
                    <CodeBlock codeString={codeBlocks.updateOrderBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.deleteOrderTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="DELETE" color="error" size="small" /><Typography component="code">/order/delete/:id</Typography></Box>
                    <Typography paragraph>{pageContent.deleteOrderDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>Admin</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>orders.deleteOrder</Typography>
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="order-analytics">
                    {pageContent.analyticsTitle}
                </Typography>
                <Typography paragraph>{pageContent.analyticsDesc}</Typography>
                <Alert severity="info">{pageContent.analyticsAlert}</Alert>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.getByDateTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/orders</Typography></Box>
                    <Typography paragraph>{pageContent.getByDateDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.getGlobalStatsTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/stats</Typography></Box>
                    <Typography paragraph>{pageContent.getGlobalStatsDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.getStatsSuccess} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.getTopItemsTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/top-items?limit=5</Typography></Box>
                    <Typography paragraph>{pageContent.getTopItemsDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.getPerfDataTitle}</Typography>
                    <Typography paragraph>{pageContent.getPerfDataDesc}</Typography>
                    <Box sx={{ pl: 2 }}>
                        <Box sx={{ my: 1 }}><Typography component="code">/stats/performance/sellers</Typography> - Performance grouped by seller.</Box>
                        <Box sx={{ my: 1 }}><Typography component="code">/stats/performance/prixers</Typography> - Performance grouped by artist (Prixer).</Box>
                        <Box sx={{ my: 1 }}><Typography component="code">/stats/performance/products</Typography> - Performance grouped by product.</Box>
                        <Box sx={{ my: 1 }}><Typography component="code">/stats/performance/production-lines</Typography> - Performance grouped by production line.</Box>
                        <Box sx={{ my: 1 }}><Typography component="code">/stats/performance/arts</Typography> - Performance grouped by individual art piece.</Box>
                    </Box>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse} Example:</Typography>
                    <CodeBlock codeString={codeBlocks.performanceDataExample} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.getAdvancedAnalyticsTitle}</Typography>
                    <Typography paragraph>{pageContent.getAdvancedAnalyticsDesc}</Typography>
                    <Box sx={{ pl: 2 }}>
                        <Box sx={{ my: 1 }}><Typography component="code">/stats/analytics/customers</Typography> - Analyzes and returns data on new vs. returning customers within the date range.</Box>
                        <Box sx={{ my: 1 }}><Typography component="code">/stats/analytics/cycle-time</Typography> - Calculates the average time an order spends in each status, identifying potential bottlenecks in the production pipeline.</Box>
                    </Box>
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="payment-shipping">
                    {pageContent.paymentShippingTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.paymentMethodsTitle}</Typography>
                    <Typography paragraph>{pageContent.paymentMethodsDesc}</Typography>
                    <Box sx={{ pl: 2 }}>
                        <Box sx={{ my: 1 }}><Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} /><Typography component="code">/payment-method/create</Typography> <Typography variant="caption">(Permission: `paymentMethods.createPaymentMethod`)</Typography></Box>
                        <Box sx={{ my: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/payment-method/read/:id</Typography> <Typography variant="caption">(Admin)</Typography></Box>
                        <Box sx={{ my: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/payment-method/read-all-active</Typography> <Typography variant="caption">(Public)</Typography></Box>
                        <Box sx={{ my: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/payment-method/read-all</Typography> <Typography variant="caption">(Admin)</Typography></Box>
                        <Box sx={{ my: 1 }}><Chip label="PUT" color="warning" size="small" /><Typography component="code">/payment-method/update/:id</Typography> <Typography variant="caption">(Permission: `paymentMethods.updatePaymentMethod`)</Typography></Box>
                        <Box sx={{ my: 1 }}><Chip label="DELETE" color="error" size="small" /><Typography component="code">/payment-method/delete/:id</Typography> <Typography variant="caption">(Permission: `paymentMethods.deletePaymentMethod`)</Typography></Box>
                    </Box>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>Request Body for Create/Update:</Typography>
                    <CodeBlock codeString={codeBlocks.createPaymentMethodBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.shippingMethodsTitle}</Typography>
                    <Typography paragraph>{pageContent.shippingMethodsDesc}</Typography>
                    <Box sx={{ pl: 2 }}>
                        <Box sx={{ my: 1 }}><Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} /><Typography component="code">/shipping-method/create</Typography> <Typography variant="caption">(Permission: `shippingMethod.createShippingMethod`)</Typography></Box>
                        <Box sx={{ my: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/shipping-method/read/:id</Typography> <Typography variant="caption">(Admin)</Typography></Box>
                        <Box sx={{ my: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/shipping-method/read-all-active</Typography> <Typography variant="caption">(Public)</Typography></Box>
                        <Box sx={{ my: 1 }}><Chip label="GET" color="success" size="small" /><Typography component="code">/shipping-method/read-all</Typography> <Typography variant="caption">(Admin)</Typography></Box>
                        <Box sx={{ my: 1 }}><Chip label="PUT" color="warning" size="small" /><Typography component="code">/shipping-method/update/:id</Typography> <Typography variant="caption">(Permission: `shippingMethod.updateShippingMethod`)</Typography></Box>
                        <Box sx={{ my: 1 }}><Chip label="DELETE" color="error" size="small" /><Typography component="code">/shipping-method/delete/:id</Typography> <Typography variant="caption">(Permission: `shippingMethod.deleteShippingMethod`)</Typography></Box>
                    </Box>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>Request Body for Create/Update:</Typography>
                    <CodeBlock codeString={codeBlocks.createShippingMethodBody} language="json" />
                </Box>
            </Box>
        </Paper>
    );
};


// --- BUSINESS CONTENT COMPONENT ---
const BusinessContent: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.business : content.en.business;

    return (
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

            <Alert severity="info" sx={{ mb: 3 }}>
                <span dangerouslySetInnerHTML={{ __html: pageContent.keyFeatureAlert }} />
            </Alert>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="order-management">
                    {pageContent.lifecycleTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.lifecycleDesc}
                </Typography>
                <List>
                    <ListItem><ListItemText primary={pageContent.step1Title} secondary={pageContent.step1Desc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.step2Title} secondary={pageContent.step2Desc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.step3Title} secondary={pageContent.step3Desc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.step4Title} secondary={pageContent.step4Desc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.step5Title} secondary={pageContent.step5Desc} /></ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="order-analytics">
                    {pageContent.analyticsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.analyticsDesc}
                </Typography>
                <List>
                    <ListItem><ListItemText primary="Global Dashboard" secondary={pageContent.globalDashboard} /></ListItem>
                    <ListItem><ListItemText primary="Performance Reports" secondary={pageContent.perfReports} /></ListItem>
                    <ListItem><ListItemText primary="Business Insights" secondary={pageContent.bizInsights} /></ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="payment-shipping">
                    {pageContent.configTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.configDesc}
                </Typography>
                <ul>
                    <li><Typography>{pageContent.configItem1}</Typography></li>
                    <li><Typography>{pageContent.configItem2}</Typography></li>
                    <li><Typography>{pageContent.configItem3}</Typography></li>
                    <li><Typography>{pageContent.configItem4}</Typography></li>
                </ul>
            </Box>
        </Paper>
    );
};

// --- MAIN COMPONENT ---
const ApiOrders: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiOrders;