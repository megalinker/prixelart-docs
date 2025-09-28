//--- File: src/pages/Database/DbOrdersArchive.tsx ---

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
    ListItemText
} from '@mui/material';
import CodeBlock from '../../components/CodeBlock';
import PageNavigation from '../../components/PageNavigation';
import { useTranslation } from 'react-i18next';
import { content, codeBlocks } from './DbOrdersArchive.content';

const DbOrdersArchive: React.FC = () => {
    const { i18n } = useTranslation();
    const pageContent = i18n.language.startsWith('es') ? content.es : content.en;
    const labels = pageContent.labels;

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

                <Alert severity="warning" sx={{ mb: 3 }}>
                    {pageContent.warning}
                </Alert>

                {/* ============================================= */}
                {/* 'orders' Collection */}
                {/* ============================================= */}
                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="orders-schema">
                        {pageContent.orders.title}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.orders.description}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.orderSchemaExample} language="json" />

                    <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 3 }}>
                        {pageContent.orders.keyFieldsTitle}
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                        <Table sx={{ minWidth: 650 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>{labels.fieldName}</TableCell>
                                    <TableCell>{labels.type}</TableCell>
                                    <TableCell>{labels.description}</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell><code>_id</code></TableCell>
                                    <TableCell>ObjectId</TableCell>
                                    <TableCell>{pageContent.orders.table.id}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>lines</code></TableCell>
                                    <TableCell>Array of Objects</TableCell>
                                    <TableCell>
                                        <Typography variant="body2">{pageContent.orders.table.lines}</Typography>
                                        <List dense disablePadding sx={{ pl: 2 }}>
                                            <ListItem disableGutters><ListItemText primary={`• ${pageContent.orders.table.linesItem}`} /></ListItem>
                                            <ListItem disableGutters><ListItemText primary={`• ${pageContent.orders.table.linesQuantity}`} /></ListItem>
                                            <ListItem disableGutters><ListItemText primary={`• ${pageContent.orders.table.linesStatus}`} /></ListItem>
                                        </List>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>status</code></TableCell>
                                    <TableCell>Array of Tuples</TableCell>
                                    <TableCell>{pageContent.orders.table.status}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>payment</code></TableCell>
                                    <TableCell>Object</TableCell>
                                    <TableCell>{pageContent.orders.table.payment}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>shipping</code></TableCell>
                                    <TableCell>Object</TableCell>
                                    <TableCell>{pageContent.orders.table.shipping}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>consumerDetails</code></TableCell>
                                    <TableCell>Object</TableCell>
                                    <TableCell>{pageContent.orders.table.consumerDetails}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>total</code></TableCell>
                                    <TableCell>Number</TableCell>
                                    <TableCell>{pageContent.orders.table.total}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>commissionsProcessed</code></TableCell>
                                    <TableCell>Boolean</TableCell>
                                    <TableCell>{pageContent.orders.table.commissionsProcessed}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* OrderStatus Enum Table */}
                    <Box sx={{ mt: 3 }}>
                        <Typography variant="h6" component="h3" gutterBottom>{pageContent.orderStatus.title}</Typography>
                        <TableContainer component={Paper} variant="outlined">
                            <Table size="small">
                                <TableHead><TableRow><TableCell>{labels.enum}</TableCell><TableCell>{labels.name}</TableCell><TableCell>{labels.description}</TableCell></TableRow></TableHead>
                                <TableBody>
                                    <TableRow><TableCell><code>0</code></TableCell><TableCell>Pending</TableCell><TableCell>{pageContent.orderStatus.table.pending}</TableCell></TableRow>
                                    <TableRow><TableCell><code>1</code></TableCell><TableCell>Impression</TableCell><TableCell>{pageContent.orderStatus.table.impression}</TableCell></TableRow>
                                    <TableRow><TableCell><code>2</code></TableCell><TableCell>Production</TableCell><TableCell>{pageContent.orderStatus.table.production}</TableCell></TableRow>
                                    <TableRow><TableCell><code>3</code></TableCell><TableCell>ReadyToShip</TableCell><TableCell>{pageContent.orderStatus.table.readyToShip}</TableCell></TableRow>
                                    <TableRow><TableCell><code>4</code></TableCell><TableCell>Delivered</TableCell><TableCell>{pageContent.orderStatus.table.delivered}</TableCell></TableRow>
                                    <TableRow><TableCell><code>5</code></TableCell><TableCell>Finished</TableCell><TableCell>{pageContent.orderStatus.table.finished}</TableCell></TableRow>
                                    <TableRow><TableCell><code>6</code></TableCell><TableCell>Paused</TableCell><TableCell>{pageContent.orderStatus.table.paused}</TableCell></TableRow>
                                    <TableRow><TableCell><code>7</code></TableCell><TableCell>Canceled</TableCell><TableCell>{pageContent.orderStatus.table.canceled}</TableCell></TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Box>

                    {/* GlobalPaymentStatus Enum Table */}
                    <Box sx={{ mt: 3 }}>
                        <Typography variant="h6" component="h3" gutterBottom>{pageContent.paymentStatus.title}</Typography>
                        <TableContainer component={Paper} variant="outlined">
                            <Table size="small">
                                <TableHead><TableRow><TableCell>{labels.enum}</TableCell><TableCell>{labels.name}</TableCell><TableCell>{labels.description}</TableCell></TableRow></TableHead>
                                <TableBody>
                                    <TableRow><TableCell><code>0</code></TableCell><TableCell>Pending</TableCell><TableCell>{pageContent.paymentStatus.table.pending}</TableCell></TableRow>
                                    <TableRow><TableCell><code>1</code></TableCell><TableCell>Paid</TableCell><TableCell>{pageContent.paymentStatus.table.paid}</TableCell></TableRow>
                                    <TableRow><TableCell><code>2</code></TableCell><TableCell>Credited</TableCell><TableCell>{pageContent.paymentStatus.table.credited}</TableCell></TableRow>
                                    <TableRow><TableCell><code>3</code></TableCell><TableCell>Cancelled</TableCell><TableCell>{pageContent.paymentStatus.table.cancelled}</TableCell></TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Box>

                </Box>

                {/* ============================================= */}
                {/* 'orderArchive' Collection */}
                {/* ============================================= */}
                <Divider sx={{ my: 4 }} />
                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="orderarchive-schema">
                        {pageContent.archive.title}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.archive.description}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.orderArchiveSchemaExample} language="json" />

                    <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 3 }}>
                        {pageContent.archive.keyFieldsTitle}
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                        <Table sx={{ minWidth: 650 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>{labels.fieldName}</TableCell>
                                    <TableCell>{labels.type}</TableCell>
                                    <TableCell>{labels.description}</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell><code>orderId</code></TableCell>
                                    <TableCell>String</TableCell>
                                    <TableCell>{pageContent.archive.table.orderId}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>requests</code></TableCell>
                                    <TableCell>Array of Objects</TableCell>
                                    <TableCell>{pageContent.archive.table.requests}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>status</code></TableCell>
                                    <TableCell>String</TableCell>
                                    <TableCell>{pageContent.archive.table.status}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>payStatus</code></TableCell>
                                    <TableCell>String</TableCell>
                                    <TableCell>{pageContent.archive.table.payStatus}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>basicData</code></TableCell>
                                    <TableCell>Object</TableCell>
                                    <TableCell>{pageContent.archive.table.basicData}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell><code>dollarValue</code></TableCell>
                                    <TableCell>Number</TableCell>
                                    <TableCell>{pageContent.archive.table.dollarValue}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Paper>
            <PageNavigation />
        </>
    );
};

export default DbOrdersArchive;