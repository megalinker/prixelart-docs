import React from 'react';
import { Typography, Paper, Divider, Box, Chip, Alert, List, ListItem, ListItemText } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import PriceCheckIcon from '@mui/icons-material/PriceCheck';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiDiscountsSurcharges.content';

// --- Developer-focused Content Component ---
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
                <span dangerouslySetInnerHTML={{ __html: pageContent.coreConcept }} />
            </Alert>

            <Typography variant="h6" component="h3" gutterBottom>{pageContent.sharedModelTitle}</Typography>
            <Typography paragraph>{pageContent.sharedModelDesc}</Typography>
            <CodeBlock codeString={codeBlocks.applicableEntityModel} language="typescript" />

            {/* ============================================= */}
            {/* Discounts */}
            {/* ============================================= */}
            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="discounts">
                    {pageContent.discountsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.discountsDesc}
                </Typography>
                <CodeBlock codeString={codeBlocks.discountModel} language="typescript" />

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.createDiscountTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code">/discount/create</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.createDiscountDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="p" sx={{ mb: 1 }}>{pageContent.labels.adminJwt}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>discounts.createDiscount</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.createDiscountBody} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse201}</Typography>
                    <CodeBlock codeString={codeBlocks.successfulDiscountResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readDiscountsTitle}</Typography>
                    <List dense>
                        <ListItem>
                            <ListItemText primary={<><Chip label="GET" color="success" size="small" sx={{ mr: 1 }} /><Typography component="code">/discount/read-all-active</Typography></>} secondary={pageContent.readAllActiveDiscountsDesc} />
                        </ListItem>
                        <ListItem>
                            <ListItemText primary={<><Chip label="GET" color="success" size="small" sx={{ mr: 1 }} /><Typography component="code">/discount/read-all</Typography></>} secondary={pageContent.readAllDiscountsDesc} />
                        </ListItem>
                        <ListItem>
                            <ListItemText primary={<><Chip label="GET" color="success" size="small" sx={{ mr: 1 }} /><Typography component="code">/discount/read-by-id/:id</Typography></>} secondary={pageContent.readDiscountByIdDesc} />
                        </ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateDiscountTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/discount/update/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateDiscountDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="p" sx={{ mb: 1 }}>{pageContent.labels.adminJwt}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>discounts.updateDiscount</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.pathParams}</Typography>
                    <Typography component="p" sx={{ mb: 1 }}><code style={{ fontFamily: 'monospace' }}>{pageContent.labels.paramId}</code> - {pageContent.labels.paramIdDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.deleteDiscountTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code">/discount/delete/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteDiscountDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="p" sx={{ mb: 1 }}>{pageContent.labels.adminJwt}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>discounts.deleteDiscount</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.pathParams}</Typography>
                    <Typography component="p" sx={{ mb: 1 }}><code style={{ fontFamily: 'monospace' }}>{pageContent.labels.paramId}</code> - {pageContent.labels.paramIdDesc}</Typography>
                </Box>
            </Box>

            {/* ============================================= */}
            {/* Surcharges */}
            {/* ============================================= */}
            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="surcharges">
                    {pageContent.surchargesTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.surchargesDesc}
                </Typography>
                <CodeBlock codeString={codeBlocks.surchargeModel} language="typescript" />

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.createSurchargeTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code">/surcharge/create</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.createSurchargeDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="p" sx={{ mb: 1 }}>{pageContent.labels.adminJwt}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>surcharges.createSurcharge</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.createSurchargeBody} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.successResponse201}</Typography>
                    <CodeBlock codeString={codeBlocks.successfulSurchargeResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readSurchargesTitle}</Typography>
                    <List dense>
                        <ListItem>
                            <ListItemText primary={<><Chip label="GET" color="success" size="small" sx={{ mr: 1 }} /><Typography component="code">/surcharge/read-all-active</Typography></>} secondary={pageContent.readAllActiveSurchargesDesc} />
                        </ListItem>
                        <ListItem>
                            <ListItemText primary={<><Chip label="GET" color="success" size="small" sx={{ mr: 1 }} /><Typography component="code">/surcharge/read-all</Typography></>} secondary={pageContent.readAllSurchargesDesc} />
                        </ListItem>
                        <ListItem>
                            <ListItemText primary={<><Chip label="GET" color="success" size="small" sx={{ mr: 1 }} /><Typography component="code">/surcharge/read-by-id/:id</Typography></>} secondary={pageContent.readSurchargeByIdDesc} />
                        </ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateSurchargeTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/surcharge/update/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateSurchargeDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="p" sx={{ mb: 1 }}>{pageContent.labels.adminJwt}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>surcharges.updateSurcharge</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.pathParams}</Typography>
                    <Typography component="p" sx={{ mb: 1 }}><code style={{ fontFamily: 'monospace' }}>{pageContent.labels.paramId}</code> - {pageContent.labels.paramIdDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.deleteSurchargeTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code">/surcharge/delete/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteSurchargeDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.auth}</Typography><Typography component="p" sx={{ mb: 1 }}>{pageContent.labels.adminJwt}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permission}</Typography><Typography component="code" sx={{ display: 'block', mb: 1 }}>surcharges.deleteSurcharge</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.pathParams}</Typography>
                    <Typography component="p" sx={{ mb: 1 }}><code style={{ fontFamily: 'monospace' }}>{pageContent.labels.paramId}</code> - {pageContent.labels.paramIdDesc}</Typography>
                </Box>
            </Box>
        </Paper>
    );
};

// --- Business-focused Content Component ---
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

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="what-are-adjustments">
                    {pageContent.whatAreAdjustmentsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.whatAreAdjustmentsDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={<Box sx={{ display: 'flex', alignItems: 'center' }}><TrendingDownIcon color="success" sx={{ mr: 1 }} /> <Typography fontWeight="bold">{pageContent.discountTitle}</Typography></Box>}
                            secondary={pageContent.discountDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={<Box sx={{ display: 'flex', alignItems: 'center' }}><TrendingUpIcon color="error" sx={{ mr: 1 }} /> <Typography fontWeight="bold">{pageContent.surchargeTitle}</Typography></Box>}
                            secondary={pageContent.surchargeDesc}
                        />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="key-features">
                    {pageContent.keyFeaturesTitle}
                </Typography>
                <List sx={{ listStyleType: 'disc', pl: 2 }}>
                    <ListItem sx={{ display: 'list-item' }}>
                        <ListItemText primary={pageContent.feature1Title} secondary={pageContent.feature1Desc} />
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <ListItemText primary={pageContent.feature2Title} secondary={pageContent.feature2Desc} />
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <ListItemText primary={pageContent.feature3Title} secondary={pageContent.feature3Desc} />
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <ListItemText primary={pageContent.feature4Title} secondary={pageContent.feature4Desc} />
                    </ListItem>
                </List>
                <Alert severity="info" sx={{ mt: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}><PriceCheckIcon sx={{ mr: 1 }} /> <Typography fontWeight="bold">{pageContent.autoCalcAlertTitle}</Typography></Box>
                    {pageContent.autoCalcAlertDesc}
                </Alert>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="use-cases">
                    {pageContent.useCasesTitle}
                </Typography>

                <Box sx={{ my: 2, p: 2, border: 1, borderColor: 'divider', borderRadius: 2 }}>
                    <Typography variant="h6" component="h3">{pageContent.useCase1Title}</Typography>
                    <Typography paragraph>
                        {pageContent.useCase1Desc}
                    </Typography>
                </Box>

                <Box sx={{ my: 2, p: 2, border: 1, borderColor: 'divider', borderRadius: 2 }}>
                    <Typography variant="h6" component="h3">{pageContent.useCase2Title}</Typography>
                    <Typography paragraph>
                        {pageContent.useCase2Desc}
                    </Typography>
                </Box>

                <Box sx={{ my: 2, p: 2, border: 1, borderColor: 'divider', borderRadius: 2 }}>
                    <Typography variant="h6" component="h3">{pageContent.useCase3Title}</Typography>
                    <Typography paragraph>
                        {pageContent.useCase3Desc}
                    </Typography>
                </Box>
            </Box>
        </Paper>
    );
};

// --- Main Component ---
const ApiDiscountsSurcharges: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiDiscountsSurcharges;