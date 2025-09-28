import React from 'react';
import {
    Typography,
    Paper,
    Divider,
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Alert,
    Chip,
    List,
    ListItem,
    ListItemText,
} from '@mui/material';
import PageNavigation from '../../components/PageNavigation';
import CodeBlock from '../../components/CodeBlock';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './DbOtherCollections.content';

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

            {/* ============================================= */}
            {/* accounts Collection */}
            {/* ============================================= */}
            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="accounts-collection">
                    {pageContent.accounts.title}
                </Typography>
                <Typography paragraph>
                    {pageContent.accounts.description}
                </Typography>
                <Alert severity="info" sx={{ mb: 2 }}>
                    <span dangerouslySetInnerHTML={{ __html: pageContent.accounts.alert }} />
                </Alert>
                <TableContainer component={Paper} variant="outlined">
                    <Table sx={{ minWidth: 650 }} aria-label="accounts schema table">
                        <TableHead>
                            <TableRow>
                                <TableCell>{pageContent.tableHeaders.fieldName}</TableCell>
                                <TableCell>{pageContent.tableHeaders.type}</TableCell>
                                <TableCell>{pageContent.tableHeaders.description}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell><code>_id</code></TableCell>
                                <TableCell>String</TableCell>
                                <TableCell>{pageContent.accounts.fields._id}</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell><code>balance</code></TableCell>
                                <TableCell>Number</TableCell>
                                <TableCell>{pageContent.accounts.fields.balance}</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            {/* ============================================= */}
            {/* movements Collection */}
            {/* ============================================= */}
            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="movements-collection">
                    {pageContent.movements.title}
                </Typography>
                <Typography paragraph>
                    {pageContent.movements.description}
                </Typography>
                <Alert severity="info" sx={{ mb: 2 }}>
                    <span dangerouslySetInnerHTML={{ __html: pageContent.movements.alert }} />
                </Alert>
                <TableContainer component={Paper} variant="outlined">
                    <Table sx={{ minWidth: 650 }} aria-label="movements schema table">
                        <TableHead>
                            <TableRow>
                                <TableCell>{pageContent.tableHeaders.fieldName}</TableCell>
                                <TableCell>{pageContent.tableHeaders.type}</TableCell>
                                <TableCell>{pageContent.tableHeaders.description}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow><TableCell><code>_id</code></TableCell><TableCell>ObjectId</TableCell><TableCell>{pageContent.movements.fields._id}</TableCell></TableRow>
                            <TableRow><TableCell><code>date</code></TableCell><TableCell>Date</TableCell><TableCell>{pageContent.movements.fields.date}</TableCell></TableRow>
                            <TableRow><TableCell><code>destinatary</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.movements.fields.destinatary}</TableCell></TableRow>
                            <TableRow><TableCell><code>description</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.movements.fields.description}</TableCell></TableRow>
                            <TableRow><TableCell><code>type</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.movements.fields.type}</TableCell></TableRow>
                            <TableRow><TableCell><code>value</code></TableCell><TableCell>Number</TableCell><TableCell>{pageContent.movements.fields.value}</TableCell></TableRow>
                            <TableRow><TableCell><code>order</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.movements.fields.order}</TableCell></TableRow>
                            <TableRow><TableCell><code>createdBy</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.movements.fields.createdBy}</TableCell></TableRow>
                            <TableRow><TableCell><code>createdOn</code></TableCell><TableCell>Date</TableCell><TableCell>{pageContent.movements.fields.createdOn}</TableCell></TableRow>
                            <TableRow><TableCell><code>item</code></TableCell><TableCell>Object</TableCell><TableCell>{pageContent.movements.fields.item}</TableCell></TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            {/* ============================================= */}
            {/* discounts & surcharges Collections */}
            {/* ============================================= */}
            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="adjustments-collections">
                    {pageContent.adjustments.title}
                </Typography>
                <Typography paragraph>
                    {pageContent.adjustments.description}
                </Typography>
                <Alert severity="info" sx={{ mb: 2 }}>
                    <span dangerouslySetInnerHTML={{ __html: pageContent.adjustments.alert }} />
                    <List dense sx={{ py: 0, listStyle: 'disc', pl: 4 }}>
                        {pageContent.adjustments.alertList.map((item, index) => (
                            <ListItem key={index} sx={{ display: 'list-item', py: 0, px: 1 }}>
                                <ListItemText primary={<span dangerouslySetInnerHTML={{ __html: item }} />} />
                            </ListItem>
                        ))}
                    </List>
                    {pageContent.adjustments.alertSuffix}
                </Alert>
                <TableContainer component={Paper} variant="outlined">
                    <Table sx={{ minWidth: 650 }} aria-label="adjustments schema table">
                        <TableHead>
                             <TableRow>
                                <TableCell>{pageContent.tableHeaders.fieldName}</TableCell>
                                <TableCell>{pageContent.tableHeaders.type}</TableCell>
                                <TableCell>{pageContent.tableHeaders.description}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow><TableCell><code>_id</code></TableCell><TableCell>ObjectId</TableCell><TableCell>{pageContent.adjustments.fields._id}</TableCell></TableRow>
                            <TableRow><TableCell><code>name</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.adjustments.fields.name}</TableCell></TableRow>
                            <TableRow><TableCell><code>description</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.adjustments.fields.description}</TableCell></TableRow>
                            <TableRow><TableCell><code>active</code></TableCell><TableCell>Boolean</TableCell><TableCell>{pageContent.adjustments.fields.active}</TableCell></TableRow>
                            <TableRow><TableCell><code>adjustmentMethod</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.adjustments.fields.adjustmentMethod}</TableCell></TableRow>
                            <TableRow><TableCell><code>defaultValue</code></TableCell><TableCell>Number</TableCell><TableCell>{pageContent.adjustments.fields.defaultValue}</TableCell></TableRow>
                            <TableRow><TableCell><code>applicableProducts</code></TableCell><TableCell>Array of [String, String?]</TableCell><TableCell>{pageContent.adjustments.fields.applicableProducts}</TableCell></TableRow>
                            <TableRow><TableCell><code>applicableArts</code></TableCell><TableCell>Array of String</TableCell><TableCell>{pageContent.adjustments.fields.applicableArts}</TableCell></TableRow>
                            <TableRow><TableCell><code>appliesToAllProducts</code></TableCell><TableCell>Boolean</TableCell><TableCell>{pageContent.adjustments.fields.appliesToAllProducts}</TableCell></TableRow>
                            <TableRow><TableCell><code>appliestoAllArts</code></TableCell><TableCell>Boolean</TableCell><TableCell>{pageContent.adjustments.fields.appliestoAllArts}</TableCell></TableRow>
                            <TableRow><TableCell><code>dateRange</code></TableCell><TableCell>Object</TableCell><TableCell>{pageContent.adjustments.fields.dateRange}</TableCell></TableRow>
                            <TableRow>
                                <TableCell><code>entityOverrides</code></TableCell>
                                <TableCell>Array of Objects</TableCell>
                                <TableCell>
                                    {pageContent.adjustments.fields.entityOverrides}
                                    <CodeBlock codeString={codeBlocks.entityOverrideExample} language="json" />
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell><code>recipients</code></TableCell>
                                <TableCell>Array of Objects</TableCell>
                                <TableCell>
                                    <Chip label="Surcharges Only" size="small" /> {pageContent.adjustments.fields.recipients}
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            {/* ============================================= */}
            {/* testimonials Collection */}
            {/* ============================================= */}
            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="testimonials-collection">
                    {pageContent.testimonials.title}
                </Typography>
                <Typography paragraph>
                    {pageContent.testimonials.description}
                </Typography>
                <TableContainer component={Paper} variant="outlined">
                    <Table sx={{ minWidth: 650 }} aria-label="testimonials schema table">
                        <TableHead>
                             <TableRow>
                                <TableCell>{pageContent.tableHeaders.fieldName}</TableCell>
                                <TableCell>{pageContent.tableHeaders.type}</TableCell>
                                <TableCell>{pageContent.tableHeaders.description}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow><TableCell><code>_id</code></TableCell><TableCell>ObjectId</TableCell><TableCell>{pageContent.testimonials.fields._id}</TableCell></TableRow>
                            <TableRow><TableCell><code>type</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.testimonials.fields.type}</TableCell></TableRow>
                            <TableRow><TableCell><code>name</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.testimonials.fields.name}</TableCell></TableRow>
                            <TableRow><TableCell><code>value</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.testimonials.fields.value}</TableCell></TableRow>
                            <TableRow><TableCell><code>avatar</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.testimonials.fields.avatar}</TableCell></TableRow>
                            <TableRow><TableCell><code>footer</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.testimonials.fields.footer}</TableCell></TableRow>
                            <TableRow><TableCell><code>position</code></TableCell><TableCell>Number</TableCell><TableCell>{pageContent.testimonials.fields.position}</TableCell></TableRow>
                            <TableRow><TableCell><code>status</code></TableCell><TableCell>Boolean</TableCell><TableCell>{pageContent.testimonials.fields.status}</TableCell></TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            {/* ============================================= */}
            {/* carousel Collection */}
            {/* ============================================= */}
            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="carousel-collection">
                    {pageContent.carousel.title}
                </Typography>
                <Typography paragraph>
                    {pageContent.carousel.description}
                </Typography>
                <TableContainer component={Paper} variant="outlined">
                    <Table sx={{ minWidth: 650 }} aria-label="carousel schema table">
                        <TableHead>
                             <TableRow>
                                <TableCell>{pageContent.tableHeaders.fieldName}</TableCell>
                                <TableCell>{pageContent.tableHeaders.type}</TableCell>
                                <TableCell>{pageContent.tableHeaders.description}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow><TableCell><code>_id</code></TableCell><TableCell>ObjectId</TableCell><TableCell>{pageContent.carousel.fields._id}</TableCell></TableRow>
                            <TableRow><TableCell><code>position</code></TableCell><TableCell>Number</TableCell><TableCell>{pageContent.carousel.fields.position}</TableCell></TableRow>
                            <TableRow><TableCell><code>type</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.carousel.fields.type}</TableCell></TableRow>
                            <TableRow><TableCell><code>imageURL</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.carousel.fields.imageURL}</TableCell></TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            {/* ============================================= */}
            {/* termsAndConditions Collection */}
            {/* ============================================= */}
            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="terms-collection">
                    {pageContent.terms.title}
                </Typography>
                <Typography paragraph>
                    {pageContent.terms.description}
                </Typography>
                <Alert severity="warning" sx={{ mb: 2 }}>
                    <span dangerouslySetInnerHTML={{ __html: pageContent.terms.alert }} />
                </Alert>
                <TableContainer component={Paper} variant="outlined">
                    <Table sx={{ minWidth: 650 }} aria-label="terms schema table">
                        <TableHead>
                             <TableRow>
                                <TableCell>{pageContent.tableHeaders.fieldName}</TableCell>
                                <TableCell>{pageContent.tableHeaders.type}</TableCell>
                                <TableCell>{pageContent.tableHeaders.description}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow><TableCell><code>termsAndConditions</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.terms.fields.termsAndConditions}</TableCell></TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            {/* ============================================= */}
            {/* paymentMethod & shippingMethod Collections */}
            {/* ============================================= */}
            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="methods-collections">
                    {pageContent.methods.title}
                </Typography>
                <Typography paragraph>
                    {pageContent.methods.description}
                </Typography>
                <Alert severity="info" sx={{ mb: 2 }}>
                    <span dangerouslySetInnerHTML={{ __html: pageContent.methods.alert }} />
                </Alert>
                {/* Payment Methods */}
                <Typography variant="h6" component="h3" gutterBottom>
                    {pageContent.methods.paymentTitle}
                </Typography>
                <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
                    <Table sx={{ minWidth: 650 }} aria-label="payment methods schema table">
                        <TableHead>
                            <TableRow>
                                <TableCell>{pageContent.tableHeaders.fieldName}</TableCell>
                                <TableCell>{pageContent.tableHeaders.type}</TableCell>
                                <TableCell>{pageContent.tableHeaders.description}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow><TableCell><code>_id</code></TableCell><TableCell>ObjectId</TableCell><TableCell>{pageContent.methods.paymentFields._id}</TableCell></TableRow>
                            <TableRow><TableCell><code>active</code></TableCell><TableCell>Boolean</TableCell><TableCell>{pageContent.methods.paymentFields.active}</TableCell></TableRow>
                            <TableRow><TableCell><code>name</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.methods.paymentFields.name}</TableCell></TableRow>
                            <TableRow><TableCell><code>instructions</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.methods.paymentFields.instructions}</TableCell></TableRow>
                            <TableRow><TableCell><code>createdBy</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.methods.paymentFields.createdBy}</TableCell></TableRow>
                            <TableRow><TableCell><code>createdOn</code></TableCell><TableCell>Date</TableCell><TableCell>{pageContent.methods.paymentFields.createdOn}</TableCell></TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
                {/* Shipping Methods */}
                <Typography variant="h6" component="h3" gutterBottom>
                    {pageContent.methods.shippingTitle}
                </Typography>
                <TableContainer component={Paper} variant="outlined">
                    <Table sx={{ minWidth: 650 }} aria-label="shipping methods schema table">
                        <TableHead>
                            <TableRow>
                                <TableCell>{pageContent.tableHeaders.fieldName}</TableCell>
                                <TableCell>{pageContent.tableHeaders.type}</TableCell>
                                <TableCell>{pageContent.tableHeaders.description}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow><TableCell><code>_id</code></TableCell><TableCell>ObjectId</TableCell><TableCell>{pageContent.methods.shippingFields._id}</TableCell></TableRow>
                            <TableRow><TableCell><code>active</code></TableCell><TableCell>Boolean</TableCell><TableCell>{pageContent.methods.shippingFields.active}</TableCell></TableRow>
                            <TableRow><TableCell><code>name</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.methods.shippingFields.name}</TableCell></TableRow>
                            <TableRow><TableCell><code>price</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.methods.shippingFields.price}</TableCell></TableRow>
                            <TableRow><TableCell><code>createdBy</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.methods.shippingFields.createdBy}</TableCell></TableRow>
                            <TableRow><TableCell><code>createdOn</code></TableCell><TableCell>Date</TableCell><TableCell>{pageContent.methods.shippingFields.createdOn}</TableCell></TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>
        </Paper>
    );
};

const DbOtherCollections: React.FC = () => {
    return (
        <>
            <DevContent />
            <PageNavigation />
        </>
    );
};

export default DbOtherCollections;