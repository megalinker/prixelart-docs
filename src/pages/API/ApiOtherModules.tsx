import React from 'react';
import { Typography, Paper, Divider, Box, Chip, Alert, List, ListItem, ListItemText } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiOtherModules.content';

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

            <Divider sx={{ my: 3 }} />
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="testimonials-api">
                    {pageContent.apiSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.apiSectionDesc}
                </Typography>

                <Box sx={{ my: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.generalInfoTitle}</Typography>
                    <List dense>
                        <ListItem>
                            <ListItemText primary="Authentication" secondary={pageContent.authInfo} />
                        </ListItem>
                        <ListItem>
                            <ListItemText primary="Error Responses" secondary={pageContent.errorInfo} />
                        </ListItem>
                    </List>
                </Box>

                <Alert severity="info" sx={{ mb: 2 }}>
                    <Typography component="div" dangerouslySetInnerHTML={{ __html: pageContent.fileUploadAlert }} />
                </Alert>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.modelTitle}</Typography>
                    <CodeBlock codeString={codeBlocks.testimonialModel} language="typescript" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.createTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code">/testimonial/create</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.createDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 2 }}>testimonials.createTestimonial</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.createTestimonialBody} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success201}</Typography>
                    <CodeBlock codeString={codeBlocks.createTestimonialResponse} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.potentialErrors}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary="400 Bad Request" secondary={pageContent.labels.error400} /></ListItem>
                        <ListItem><ListItemText primary="403 Forbidden" secondary={pageContent.labels.error403} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readAllTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code">/testimonial</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAllDesc}</Typography>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success200}</Typography>
                    <CodeBlock codeString={codeBlocks.readAllResponse} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.readByIdTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code">/testimonial/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readByIdDesc}</Typography>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success200}</Typography>
                    <Typography paragraph>Returns a standard response object where the `result` key contains the full testimonial object.</Typography>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.potentialErrors}</Typography>
                    <List dense><ListItem><ListItemText primary="404 Not Found" secondary={pageContent.labels.error404} /></ListItem></List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/testimonial/update/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 2 }}>testimonials.updateTestimonial</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBodyPartial}</Typography>
                    <CodeBlock codeString={codeBlocks.updateTestimonialBody} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success200}</Typography>
                    <Typography paragraph>Returns a standard response object where the `result` key contains the complete, updated testimonial object.</Typography>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.potentialErrors}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary="403 Forbidden" secondary={pageContent.labels.error403} /></ListItem>
                        <ListItem><ListItemText primary="404 Not Found" secondary={pageContent.labels.error404} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.updateOrderTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code">/testimonial/order</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateOrderDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 2 }}>testimonials.updateTestimonial</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.reorderTestimonialsBody} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success200}</Typography>
                    <CodeBlock codeString={codeBlocks.updateOrderResponse} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.potentialErrors}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary="400 Bad Request" secondary={pageContent.labels.error400Order} /></ListItem>
                        <ListItem><ListItemText primary="403 Forbidden" secondary={pageContent.labels.error403} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>{pageContent.deleteTitle}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code">/testimonial/delete/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ display: 'block', mb: 2 }}>testimonials.deleteTestimonial</Typography>
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.success200}</Typography>
                    <CodeBlock codeString={codeBlocks.deleteResponse} language="json" />
                    <Typography fontWeight="bold" sx={{ mt: 2 }}>{pageContent.labels.potentialErrors}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary="403 Forbidden" secondary={pageContent.labels.error403} /></ListItem>
                        <ListItem><ListItemText primary="404 Not Found" secondary={pageContent.labels.error404} /></ListItem>
                    </List>
                </Box>
            </Box>
        </Paper>
    );
};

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
                <Typography variant="h5" component="h2" gutterBottom id="managing-testimonials">
                    {pageContent.manageSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.manageSectionDesc}
                </Typography>

                <List>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.addTitle}
                            secondary={pageContent.addDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.editTitle}
                            secondary={pageContent.editDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.orderTitle}
                            secondary={pageContent.orderDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.hideTitle}
                            secondary={pageContent.hideDesc}
                        />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="testimonial-fields">
                    {pageContent.infoSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.infoSectionDesc}
                </Typography>
                <List>
                    <ListItem><ListItemText primary={pageContent.infoType} secondary={pageContent.infoTypeDesc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.infoName} secondary={pageContent.infoNameDesc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.infoQuote} secondary={pageContent.infoQuoteDesc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.infoAvatar} secondary={pageContent.infoAvatarDesc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.infoFooter} secondary={pageContent.infoFooterDesc} /></ListItem>
                    <ListItem><ListItemText primary={pageContent.infoVisibility} secondary={pageContent.infoVisibilityDesc} /></ListItem>
                </List>
                <Alert severity="info" sx={{ mt: 2 }}>
                    {pageContent.infoAlert}
                </Alert>
            </Box>
        </Paper>
    );
};

const ApiOtherModules: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiOtherModules;