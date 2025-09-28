import React from 'react';
import {
    Typography,
    Paper,
    Divider,
    Box,
    Chip,
    Alert,
    List,
    ListItem,
    ListItemText,
    ListItemIcon
} from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import CategoryIcon from '@mui/icons-material/Category';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import StarIcon from '@mui/icons-material/Star';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiProducts.content';


// --- DEV CONTENT COMPONENT (IMPROVED) ---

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

            <Alert severity="info" sx={{ my: 2 }}>
                <span dangerouslySetInnerHTML={{ __html: pageContent.authNote }} />
            </Alert>

            <Divider sx={{ my: 3 }} />

            {/* Product CRUD */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="product-crud">
                    {pageContent.crudSectionTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.createTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/create</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.createDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>products.createProduct</Typography>

                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <Typography paragraph>{pageContent.createBodyDesc}</Typography>
                    <CodeBlock codeString={codeBlocks.createProduct} language="json" />

                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success201}</Typography>
                    <Typography paragraph>{pageContent.createSuccessDesc}</Typography>

                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.errorResponses}</Typography>
                    <ul>
                        <li><span dangerouslySetInnerHTML={{ __html: pageContent.labels.error400 }} /></li>
                        <li><span dangerouslySetInnerHTML={{ __html: pageContent.labels.error403 }} /></li>
                    </ul>
                    <CodeBlock codeString={codeBlocks.errorResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readAdminTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/read/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>products.readAllProducts</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.urlParams}</Typography>
                    <ul><li><span dangerouslySetInnerHTML={{ __html: pageContent.labels.paramId }} /></li></ul>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success200}</Typography>
                    <Typography paragraph>{pageContent.readAdminSuccessDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readPublicTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/read-active/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readPublicDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.urlParams}</Typography>
                    <ul><li><span dangerouslySetInnerHTML={{ __html: pageContent.labels.paramId }} /></li></ul>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readAllAdminTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/read-all</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAllAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>products.readAllProducts</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.success200}</Typography>
                    <Typography paragraph>{pageContent.readAllAdminSuccessDesc}</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readAllPublicTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/read-all-active</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAllPublicDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.queryParams}</Typography>
                    <ul><li><span dangerouslySetInnerHTML={{ __html: pageContent.labels.querySort }} /></li></ul>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.updateTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/update/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>products.updateProduct</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.updateManyTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/update-many-products</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateManyDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>products.updateProduct</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <Typography paragraph>{pageContent.updateManyBodyDesc}</Typography>
                    <CodeBlock codeString={codeBlocks.updateManyProducts} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success200}</Typography>
                    <Typography paragraph>{pageContent.updateManySuccessDesc}</Typography>
                    <CodeBlock codeString={codeBlocks.updateManySuccess} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.deleteTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/delete/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>products.deleteProduct</Typography>
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Variant & Price Management */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="variant-pricing">
                    {pageContent.variantSectionTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.getVariantPriceTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/getVariantPrice</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.getVariantPriceDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.queryParams}</Typography>
                    <ul>
                        <li><span dangerouslySetInnerHTML={{ __html: pageContent.labels.queryProductId }} /></li>
                        <li><span dangerouslySetInnerHTML={{ __html: pageContent.labels.queryVariantId }} /></li>
                        <li><span dangerouslySetInnerHTML={{ __html: pageContent.labels.queryArtId }} /></li>
                    </ul>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success200}</Typography>
                    <Typography paragraph>{pageContent.getVariantPriceSuccessDesc}</Typography>
                    <CodeBlock codeString={codeBlocks.getVariantPriceSuccess} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.getAllVariantPricesTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/getAllVariantPrices</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.getAllVariantPricesDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.queryParams}</Typography>
                    <ul>
                        <li><span dangerouslySetInnerHTML={{ __html: pageContent.labels.queryProductId }} /></li>
                    </ul>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success200}</Typography>
                    <Typography paragraph>
                        {pageContent.getAllVariantPricesSuccessDesc}
                    </Typography>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.deleteVariantTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/deleteVariant</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteVariantDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 2 }}>products.deleteVariant</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.deleteVariant} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Other Endpoints */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="other-endpoints">
                    {pageContent.otherSectionTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.uniqueLinesTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/unique-production-lines</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.uniqueLinesDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>products.readAllProducts</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.bestSellersTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/product/bestSellers</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.bestSellersDesc}</Typography>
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

            <Alert severity="info" sx={{ my: 3 }}>
                <span dangerouslySetInnerHTML={{ __html: pageContent.variantConcept }} />
            </Alert>

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="product-features">
                    {pageContent.featuresTitle}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemIcon><AddCircleOutlineIcon color="primary" /></ListItemIcon>
                        <ListItemText
                            primary={pageContent.feature1Title}
                            secondary={pageContent.feature1Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemIcon><CategoryIcon color="primary" /></ListItemIcon>
                        <ListItemText
                            primary={pageContent.feature2Title}
                            secondary={pageContent.feature2Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemIcon><EditIcon color="primary" /></ListItemIcon>
                        <ListItemText
                            primary={pageContent.feature3Title}
                            secondary={pageContent.feature3Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemIcon><VisibilityIcon color="primary" /></ListItemIcon>
                        <ListItemText
                            primary={pageContent.feature4Title}
                            secondary={pageContent.feature4Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemIcon><AttachMoneyIcon color="primary" /></ListItemIcon>
                        <ListItemText
                            primary={pageContent.feature5Title}
                            secondary={pageContent.feature5Desc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemIcon><StarIcon color="primary" /></ListItemIcon>
                        <ListItemText
                            primary={pageContent.feature6Title}
                            secondary={pageContent.feature6Desc}
                        />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="bulk-operations">
                    {pageContent.bulkOpsTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.bulkOpsDesc}
                </Typography>
            </Box>
        </Paper>
    );
};

// --- MAIN COMPONENT ---

const ApiProducts: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiProducts;