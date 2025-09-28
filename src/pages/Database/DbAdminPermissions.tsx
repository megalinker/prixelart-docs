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
    List,
    ListItem,
    ListItemText,
    Chip
} from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './DbAdminPermissions.content';

const DbAdminPermissions: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es.dev : content.en.dev;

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
                <Typography paragraph color="text.secondary" dangerouslySetInnerHTML={{ __html: pageContent.description }} />

                <Alert severity="info" sx={{ mb: 3 }}>
                    <span dangerouslySetInnerHTML={{ __html: pageContent.keyRelationship }} />
                </Alert>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="admin-collection">
                        {pageContent.adminCollectionTitle}
                    </Typography>
                    <Typography paragraph dangerouslySetInnerHTML={{ __html: pageContent.adminCollectionDesc }} />
                    <TableContainer component={Paper} variant="outlined">
                        <Table sx={{ minWidth: 650 }} aria-label="admin schema table">
                            <TableHead>
                                <TableRow>
                                    <TableCell>{pageContent.labels.field}</TableCell>
                                    <TableCell>{pageContent.labels.type}</TableCell>
                                    <TableCell>{pageContent.labels.required}</TableCell>
                                    <TableCell>{pageContent.labels.example}</TableCell>
                                    <TableCell>{pageContent.labels.description}</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell><code>_id</code></TableCell>
                                    <TableCell>ObjectId</TableCell>
                                    <TableCell>Yes</TableCell>
                                    <TableCell><code>ObjectId("...")</code></TableCell>
                                    <TableCell>{pageContent.adminSchema.id}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>firstname</code></TableCell>
                                    <TableCell>String</TableCell>
                                    <TableCell>Yes</TableCell>
                                    <TableCell>"Juan"</TableCell>
                                    <TableCell>{pageContent.adminSchema.firstname}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>lastname</code></TableCell>
                                    <TableCell>String</TableCell>
                                    <TableCell>Yes</TableCell>
                                    <TableCell>"Perez"</TableCell>
                                    <TableCell>{pageContent.adminSchema.lastname}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>username</code></TableCell>
                                    <TableCell>String</TableCell>
                                    <TableCell>Yes</TableCell>
                                    <TableCell>"jperez"</TableCell>
                                    <TableCell>{pageContent.adminSchema.username}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>email</code></TableCell>
                                    <TableCell>String</TableCell>
                                    <TableCell>Yes</TableCell>
                                    <TableCell>"jperez@example.com"</TableCell>
                                    <TableCell>{pageContent.adminSchema.email}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>password</code></TableCell>
                                    <TableCell>String</TableCell>
                                    <TableCell>Yes</TableCell>
                                    <TableCell><code>"$2b$..."</code></TableCell>
                                    <TableCell>{pageContent.adminSchema.password}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>area</code></TableCell>
                                    <TableCell>String</TableCell>
                                    <TableCell>Yes</TableCell>
                                    <TableCell>"Master"</TableCell>
                                    <TableCell dangerouslySetInnerHTML={{ __html: pageContent.adminSchema.area }} />
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>isSeller</code></TableCell>
                                    <TableCell>Boolean</TableCell>
                                    <TableCell>Yes</TableCell>
                                    <TableCell><code>true</code></TableCell>
                                    <TableCell>{pageContent.adminSchema.isSeller}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>phone</code></TableCell>
                                    <TableCell>String</TableCell>
                                    <TableCell>Yes</TableCell>
                                    <TableCell>"+584121234567"</TableCell>
                                    <TableCell>{pageContent.adminSchema.phone}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>

                <Divider sx={{ my: 4 }} />

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="permissions-collection">
                        {pageContent.permissionsCollectionTitle}
                    </Typography>
                    <Typography paragraph dangerouslySetInnerHTML={{ __html: pageContent.permissionsCollectionDesc }} />

                    <details>
                        <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>
                            {pageContent.viewSchema}
                        </summary>
                        <CodeBlock codeString={codeBlocks.fullPermissionsV2Schema} language="typescript" />
                    </details>
                </Box>

                <Divider sx={{ my: 4 }} />

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="implementation">
                        {pageContent.implementationTitle}
                    </Typography>
                    <Typography paragraph>{pageContent.implementationDesc}</Typography>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.authFlowTitle}
                    </Typography>
                    <List dense>
                        <ListItem><ListItemText primary={pageContent.authFlowStep1} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.authFlowStep2} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.authFlowStep3} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.authFlowStep4} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.authFlowStep5} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.authFlowStep6} /></ListItem>
                    </List>

                    <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 2 }}>
                        {pageContent.controllerCheckTitle}
                    </Typography>
                    <Typography paragraph>{pageContent.controllerCheckDesc}</Typography>
                    <CodeBlock codeString={codeBlocks.permissionCheckExample} language="typescript" />
                </Box>

                <Divider sx={{ my: 4 }} />

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="endpoints">
                        {pageContent.endpointsTitle}
                    </Typography>
                    <Typography paragraph>{pageContent.endpointsDesc}</Typography>
                    <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        <Box>
                            <Typography fontWeight="bold">{pageContent.adminManagementTitle}</Typography>
                            <List dense>
                                <ListItem><Chip component="span" label="POST /admin/create" size="small" /> - Create a new admin.</ListItem>
                                <ListItem><Chip component="span" label="GET /admin/read-all" size="small" /> - Read all admins.</ListItem>
                                <ListItem><Chip component="span" label="PUT /admin/update/:username" size="small" /> - Update an admin's profile.</ListItem>
                                <ListItem><Chip component="span" label="DELETE /admin/delete/:username" size="small" /> - Delete an admin.</ListItem>
                            </List>
                        </Box>
                        <Box>
                            <Typography fontWeight="bold">{pageContent.permissionManagementTitle}</Typography>
                            <List dense>
                                <ListItem><Chip component="span" label="POST /permissions/create" size="small" /> - Create a new role.</ListItem>
                                <ListItem><Chip component="span" label="GET /admin/read-roles" size="small" /> - Read all available roles.</ListItem>
                                <ListItem><Chip component="span" label="PUT /permissions/update/:id" size="small" /> - Update a role's permissions.</ListItem>
                                <ListItem><Chip component="span" label="DELETE /permissions/delete/:id" size="small" /> - Delete a role.</ListItem>
                            </List>
                        </Box>
                    </Box>
                </Box>
            </Paper>
            <PageNavigation />
        </>
    );
};

export default DbAdminPermissions;