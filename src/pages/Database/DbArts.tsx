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
import { content, codeBlocks } from './DbArts.content';

const DbArts: React.FC = () => {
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
                    <span dangerouslySetInnerHTML={{ __html: pageContent.keyConcept }} />
                </Alert>

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="art-document-example">
                        {pageContent.exampleTitle}
                    </Typography>
                    <Typography paragraph>
                        {pageContent.exampleDesc}
                    </Typography>
                    <CodeBlock codeString={codeBlocks.artSchemaExample} language="json" />
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="art-schema-fields">
                        {pageContent.fieldsTitle}
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                        <Table sx={{ minWidth: 650 }} aria-label="art schema table">
                            <TableHead>
                                <TableRow>
                                    <TableCell>{pageContent.labels.fieldName}</TableCell>
                                    <TableCell>{pageContent.labels.type}</TableCell>
                                    <TableCell>{pageContent.labels.description}</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow><TableCell><code>_id</code></TableCell><TableCell>ObjectId</TableCell><TableCell>{pageContent.fields._id}</TableCell></TableRow>
                                <TableRow><TableCell><code>artId</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.artId}</TableCell></TableRow>
                                <TableRow><TableCell><code>title</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.title}</TableCell></TableRow>
                                <TableRow><TableCell><code>description</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.description}</TableCell></TableRow>
                                <TableRow><TableCell><code>prixerUsername</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.prixerUsername}</TableCell></TableRow>
                                <TableRow><TableCell><code>userId</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.userId}</TableCell></TableRow>
                                <TableRow><TableCell><code>owner</code></TableCell><TableCell>String (Optional)</TableCell><TableCell>{pageContent.fields.owner}</TableCell></TableRow>
                                <TableRow><TableCell><code>category</code></TableCell><TableCell>String (Optional)</TableCell><TableCell>{pageContent.fields.category}</TableCell></TableRow>
                                <TableRow><TableCell><code>tags</code></TableCell><TableCell>Array of Strings</TableCell><TableCell>{pageContent.fields.tags}</TableCell></TableRow>
                                <TableRow><TableCell><code>artLocation</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.artLocation}</TableCell></TableRow>
                                <TableRow><TableCell><code>imageUrl</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.imageUrl}</TableCell></TableRow>
                                <TableRow><TableCell><code>small/medium/large/squareThumbUrl</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.thumbUrls}</TableCell></TableRow>
                                <TableRow><TableCell><code>thumbnailUrl</code></TableCell><TableCell>String (Optional)</TableCell><TableCell>{pageContent.fields.thumbnailUrl}</TableCell></TableRow>
                                <TableRow><TableCell><code>publicId</code></TableCell><TableCell>String (Optional)</TableCell><TableCell>{pageContent.fields.publicId}</TableCell></TableRow>
                                <TableRow><TableCell><code>originalPhoto...</code></TableCell><TableCell>String (Optional)</TableCell><TableCell>{pageContent.fields.originalPhoto}</TableCell></TableRow>
                                <TableRow><TableCell><code>artType</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.artType}</TableCell></TableRow>
                                <TableRow><TableCell><code>comission</code></TableCell><TableCell>Number</TableCell><TableCell>{pageContent.fields.comission}</TableCell></TableRow>
                                <TableRow><TableCell><code>discountId</code></TableCell><TableCell>String (Optional)</TableCell><TableCell>{pageContent.fields.discountId}</TableCell></TableRow>
                                <TableRow><TableCell><code>surchargeId</code></TableCell><TableCell>Array of Strings (Optional)</TableCell><TableCell>{pageContent.fields.surchargeId}</TableCell></TableRow>
                                <TableRow><TableCell><code>exclusive</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.exclusive}</TableCell></TableRow>
                                <TableRow><TableCell><code>status</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.fields.status}</TableCell></TableRow>
                                <TableRow><TableCell><code>visible</code></TableCell><TableCell>Boolean</TableCell><TableCell>{pageContent.fields.visible}</TableCell></TableRow>
                                <TableRow><TableCell><code>disabledReason</code></TableCell><TableCell>String (Optional)</TableCell><TableCell>{pageContent.fields.disabledReason}</TableCell></TableRow>
                                <TableRow><TableCell><code>points</code></TableCell><TableCell>Number (Optional)</TableCell><TableCell>{pageContent.fields.points}</TableCell></TableRow>
                                <TableRow><TableCell><code>createdOn</code></TableCell><TableCell>Date (Optional)</TableCell><TableCell>{pageContent.fields.createdOn}</TableCell></TableRow>
                                <TableRow><TableCell><code>crops</code></TableCell><TableCell>Array of Objects (Optional)</TableCell><TableCell>{pageContent.fields.crops}</TableCell></TableRow>
                                <TableRow><TableCell><code>certificate</code></TableCell><TableCell>Object (Optional)</TableCell><TableCell>{pageContent.fields.certificate}</TableCell></TableRow>
                                <TableRow><TableCell><code>selled</code></TableCell><TableCell>Number (Optional)</TableCell><TableCell>{pageContent.fields.selled}</TableCell></TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>

                <Divider sx={{ my: 3 }} />
                <Box component="section" sx={{ mb: 4 }}>
                    <Typography variant="h5" component="h2" gutterBottom id="nested-objects">
                        {pageContent.nestedTitle}
                    </Typography>

                    <Box sx={{ my: 2, py: 2 }}>
                        <Typography variant="h6" component="h3" gutterBottom id="crops-object">
                            {pageContent.crops.title}
                        </Typography>
                        <Typography paragraph>
                            {pageContent.crops.description}
                        </Typography>
                        <TableContainer component={Paper} variant="outlined">
                            <Table size="small">
                                <TableHead><TableRow><TableCell>{pageContent.labels.fieldName}</TableCell><TableCell>{pageContent.labels.type}</TableCell><TableCell>{pageContent.labels.description}</TableCell></TableRow></TableHead>
                                <TableBody>
                                    <TableRow><TableCell><code>name</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.crops.fields.name}</TableCell></TableRow>
                                    <TableRow><TableCell><code>aspect</code></TableCell><TableCell>Number</TableCell><TableCell>{pageContent.crops.fields.aspect}</TableCell></TableRow>
                                    <TableRow><TableCell><code>crop</code></TableCell><TableCell>Object</TableCell><TableCell>{pageContent.crops.fields.crop}</TableCell></TableRow>
                                    <TableRow><TableCell><code>zoom</code></TableCell><TableCell>Number</TableCell><TableCell>{pageContent.crops.fields.zoom}</TableCell></TableRow>
                                    <TableRow><TableCell><code>croppedAreaPixels</code></TableCell><TableCell>Object</TableCell><TableCell>{pageContent.crops.fields.croppedAreaPixels}</TableCell></TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Box>

                    <Box sx={{ my: 2, py: 2 }}>
                        <Typography variant="h6" component="h3" gutterBottom id="certificate-object">
                            {pageContent.certificate.title}
                        </Typography>
                        <Typography paragraph>
                            {pageContent.certificate.description}
                        </Typography>
                        <TableContainer component={Paper} variant="outlined">
                            <Table size="small">
                                <TableHead><TableRow><TableCell>{pageContent.labels.fieldName}</TableCell><TableCell>{pageContent.labels.type}</TableCell><TableCell>{pageContent.labels.description}</TableCell></TableRow></TableHead>
                                <TableBody>
                                    <TableRow><TableCell><code>code</code></TableCell><TableCell>String</TableCell><TableCell>{pageContent.certificate.fields.code}</TableCell></TableRow>
                                    <TableRow><TableCell><code>serial</code></TableCell><TableCell>Number</TableCell><TableCell>{pageContent.certificate.fields.serial}</TableCell></TableRow>
                                    <TableRow><TableCell><code>sequence</code></TableCell><TableCell>Number</TableCell><TableCell>{pageContent.certificate.fields.sequence}</TableCell></TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Box>
                </Box>
            </Paper>
            <PageNavigation />
        </>
    );
};

export default DbArts;