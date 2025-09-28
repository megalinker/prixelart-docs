//--- File: src/pages/Database/DbUsers.tsx ---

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
} from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './DbUsers.content';

const DbUsers: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es : content.en;

    // A helper to render table headers from the content file
    const renderTableHeaders = (headers: { [key: string]: string }) => (
        <TableHead>
            <TableRow>
                {Object.values(headers).map((header, index) => (
                    <TableCell key={index}>{header}</TableCell>
                ))}
            </TableRow>
        </TableHead>
    );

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
                <Typography paragraph color="text.secondary">
                    {pageContent.description}
                </Typography>
                <Alert severity="info" sx={{ mb: 3 }}>
                    <Box dangerouslySetInnerHTML={{ __html: pageContent.keyConcept }} />
                </Alert>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="user-document-example">
                        {pageContent.exampleTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.exampleDesc}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.userSchemaExample} language="json" />
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="user-schema-fields">
                        {pageContent.mainSchemaTitle}
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                        <Table sx={{ minWidth: 650 }} aria-label="user schema table">
                            {renderTableHeaders(pageContent.mainSchemaHeaders)}
                            <TableBody>
                                {pageContent.mainSchemaFields.map((row) => (
                                    <TableRow key={row.field}>
                                        <TableCell><code>{row.field}</code></TableCell>
                                        <TableCell>{row.type}</TableCell>
                                        <TableCell>{row.required}</TableCell>
                                        <TableCell>{row.desc}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="prixer-subdocument">
                        {pageContent.prixerSchemaTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.prixerSchemaDesc}
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                        <Table sx={{ minWidth: 650 }} aria-label="prixer schema table">
                            {renderTableHeaders(pageContent.prixerSchemaHeaders)}
                            <TableBody>
                                {pageContent.prixerSchemaFields.map((row) => (
                                    <TableRow key={row.field}>
                                        <TableCell><code>{row.field}</code></TableCell>
                                        <TableCell>{row.type}</TableCell>
                                        <TableCell>
                                            <Box component="span" dangerouslySetInnerHTML={{ __html: row.desc }} />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>

                <Divider sx={{ my: 3 }} />
                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="relationships">
                        {pageContent.relationshipsTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.relationshipsDesc}
                    </Typography>
                    <List component="ul" sx={{ listStyleType: 'disc', pl: 4 }}>
                        {pageContent.relationships.map((item, index) => (
                            <ListItem key={index} sx={{ display: 'list-item', p: 0 }}>
                                <Typography component="span" dangerouslySetInnerHTML={{ __html: item }} />
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Paper>
            <PageNavigation />
        </>
    );
};

export default DbUsers;