import React from 'react';
import { Typography, Paper, Divider, Box, Chip, Alert, List, ListItem, ListItemText } from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './ApiAdmin.content';

// --- Developer-Focused Component ---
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
            <Alert severity="info" sx={{ mb: 2 }}>
                {pageContent.authNote}
            </Alert>

            <Divider sx={{ my: 3 }} />

            {/* Admin Authentication */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="admin-auth">
                    {pageContent.authSectionTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.loginTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/admin/login</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.loginDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.adminLoginBody} language="json" />
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.adminLoginSuccess} language="json" />
                    <Typography fontWeight="bold" mt={1}>{pageContent.labels.errorResponses}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary={pageContent.labels.error400Login} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.checkAuthTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/admin/check-auth</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.checkAuthDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.adminLoginSuccess} language="json" />
                    <Typography fontWeight="bold" mt={1}>{pageContent.labels.errorResponses}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary={pageContent.labels.error401Auth} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.logoutTitle}
                    </Typography>
                    <Alert severity="warning" sx={{ mb: 2 }}>{pageContent.logoutAlert}</Alert>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/admin/logout</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.logoutDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.adminLogoutSuccess} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Admin CRUD */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="admin-crud">
                    {pageContent.crudSectionTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.createAdminTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/admin/create</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.createAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>admins.createAdmin</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBody}</Typography>
                    <CodeBlock codeString={codeBlocks.createAdminBody} language="json" />
                    <Typography fontWeight="bold">{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.createAdminSuccess} language="json" />
                    <Typography fontWeight="bold" mt={1}>{pageContent.labels.errorResponses}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary={pageContent.labels.error403} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.labels.error400Exists} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readAllAdminTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/admin/read-all</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAllAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>admins.readAdmins</Typography>
                    <Typography fontWeight="bold" mt={1}>{pageContent.labels.errorResponses}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary={pageContent.labels.error403} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readByUsernameTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/admin/read/:username</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readByUsernameDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>admins.readAdmins</Typography>
                    <Typography fontWeight="bold" mt={1}>{pageContent.labels.errorResponses}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary={pageContent.labels.error403} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.labels.error404NotFound} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.updateAdminTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/admin/update/:username</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>admins.updateAdmin</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBodyPartial}</Typography>
                    <CodeBlock codeString={codeBlocks.updateAdminBody} language="json" />
                    <Typography fontWeight="bold" mt={1}>{pageContent.labels.errorResponses}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary={pageContent.labels.error403} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.labels.error404NotFound} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.deleteAdminTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/admin/delete/:username</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteAdminDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>admins.deleteAdmin</Typography>
                    <Typography fontWeight="bold" mt={1}>{pageContent.labels.errorResponses}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary={pageContent.labels.error403} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.labels.error404NotFound} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.getSellersTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/admin/getSellers</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.getSellersDesc}</Typography>
                    <Alert severity="info">{pageContent.getSellersAlert}</Alert>
                    <Typography fontWeight="bold" mt={1}>{pageContent.labels.successResponse}</Typography>
                    <CodeBlock codeString={codeBlocks.getSellersSuccess} language="json" />
                </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Permissions CRUD */}
            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="permissions-crud">
                    {pageContent.permissionsSectionTitle}
                </Typography>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.createPermissionTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="POST" color="primary" size="small" sx={{ color: 'white' }} />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/permissions/create</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.createPermissionDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>admins.createAdminRole</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.reqBodyFull}</Typography>
                    <CodeBlock codeString={codeBlocks.createPermissionsBody} language="json" />
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readAllRolesTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/admin/read-roles</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readAllRolesDesc}</Typography>
                    <Alert severity="info">
                        {pageContent.readAllRolesAlert}
                    </Alert>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.readRoleByIdTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="GET" color="success" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/permissions/read/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.readRoleByIdDesc}</Typography>
                    <Alert severity="info">
                        {pageContent.readAllRolesAlert}
                    </Alert>
                    <Typography fontWeight="bold" mt={1}>{pageContent.labels.errorResponses}</Typography>
                    <List dense>
                        <ListItem><ListItemText primary={pageContent.labels.error400InvalidId} /></ListItem>
                        <ListItem><ListItemText primary={pageContent.labels.error404RoleNotFound} /></ListItem>
                    </List>
                </Box>

                <Box sx={{ my: 2, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.updateRoleTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="PUT" color="warning" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/permissions/update/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.updateRoleDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>admins.updateAdminRole</Typography>
                </Box>

                <Box sx={{ my: 2, py: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        {pageContent.deleteRoleTitle}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip label="DELETE" color="error" size="small" />
                        <Typography component="code" sx={{ fontFamily: 'monospace' }}>/permissions/delete/:id</Typography>
                    </Box>
                    <Typography paragraph>{pageContent.deleteRoleDesc}</Typography>
                    <Typography fontWeight="bold">{pageContent.labels.permissionRequired}</Typography>
                    <Typography component="code" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>admins.deleteAdminRole</Typography>
                </Box>
            </Box>
        </Paper>
    );
};

// --- Business-Focused Component ---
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
                <Typography variant="h5" component="h2" gutterBottom id="staff-accounts">
                    {pageContent.staffSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.staffSectionDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.addStaffTitle}
                            secondary={pageContent.addStaffDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.updateStaffTitle}
                            secondary={pageContent.updateStaffDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.manageSellersTitle}
                            secondary={pageContent.manageSellersDesc}
                        />
                    </ListItem>
                </List>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box component="section" sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom id="role-management">
                    {pageContent.roleSectionTitle}
                </Typography>
                <Typography paragraph>
                    {pageContent.roleSectionDesc}
                </Typography>
                <Alert severity="info" sx={{ mb: 2 }}>
                    <strong>{pageContent.roleAlert.split(':')[0]}:</strong>{pageContent.roleAlert.split(':')[1]}
                </Alert>
                <Typography paragraph>
                    {pageContent.roleExampleDesc}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.salesRoleTitle}
                            secondary={pageContent.salesRoleDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.productionRoleTitle}
                            secondary={pageContent.productionRoleDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.contentRoleTitle}
                            secondary={pageContent.contentRoleDesc}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={pageContent.masterRoleTitle}
                            secondary={pageContent.masterRoleDesc}
                        />
                    </ListItem>
                </List>
            </Box>
        </Paper>
    );
};

const ApiAdmin: React.FC = () => {
    const { docMode } = useDocMode();

    return (
        <>
            {docMode === 'dev' ? <DevContent /> : <BusinessContent />}
            <PageNavigation />
        </>
    );
};

export default ApiAdmin;