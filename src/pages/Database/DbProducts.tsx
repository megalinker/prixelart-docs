//--- File: src/pages/Database/DbProducts.tsx ---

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
  Alert
} from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './DbProducts.content';

const DbProducts: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es : content.en;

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
                    <span dangerouslySetInnerHTML={{ __html: pageContent.keyConceptAlert }} />
                </Alert>

                <Alert severity="warning" sx={{ mb: 3 }}>
                    <span dangerouslySetInnerHTML={{ __html: pageContent.dynamicPricingAlert }} />
                </Alert>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="product-document-example">
                        {pageContent.exampleDocTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.exampleDocDesc}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.productSchemaExample} language="json" />
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="product-schema-fields">
                        {pageContent.mainSchemaTitle}
                    </Typography>

                    <Alert severity="info" variant="outlined" sx={{ my: 2 }}>
                        <span dangerouslySetInnerHTML={{ __html: pageContent.dataTypeAlert }} />
                    </Alert>

                    <TableContainer component={Paper} variant="outlined">
                        <Table sx={{ minWidth: 650 }} aria-label="product schema table">
                            <TableHead>
                                <TableRow>
                                    <TableCell>{pageContent.tableHeaderField}</TableCell>
                                    <TableCell>{pageContent.tableHeaderType}</TableCell>
                                    <TableCell>{pageContent.tableHeaderRequired}</TableCell>
                                    <TableCell>{pageContent.tableHeaderDesc}</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {pageContent.mainTableRows.map((row) => (
                                    <TableRow key={row.name}>
                                        <TableCell><code>{row.name}</code></TableCell>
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
                    <Typography variant="h5" component="h2" gutterBottom id="variant-subdocument">
                        {pageContent.variantSchemaTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.variantSchemaDesc}
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                        <Table sx={{ minWidth: 650 }} aria-label="variant schema table">
                            <TableHead>
                                <TableRow>
                                    <TableCell>{pageContent.tableHeaderField}</TableCell>
                                    <TableCell>{pageContent.tableHeaderType}</TableCell>
                                    <TableCell>{pageContent.tableHeaderDesc}</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {pageContent.variantTableRows.map((row) => (
                                     <TableRow key={row.name}>
                                        <TableCell><code>{row.name}</code></TableCell>
                                        <TableCell>{row.type}</TableCell>
                                        <TableCell dangerouslySetInnerHTML={{ __html: row.desc }} />
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Paper>
            <PageNavigation />
        </>
    );
};

export default DbProducts;