import React, { useState, useRef } from 'react';
import { Box, IconButton, Tooltip, Typography, useTheme } from '@mui/material';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useTranslation } from 'react-i18next';

interface CodeBlockProps {
    codeString: string;
    language: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ codeString, language }) => {
    const theme = useTheme();
    const { t } = useTranslation();
    const [copied, setCopied] = useState(false);
    const liveRef = useRef<HTMLSpanElement>(null);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(codeString);
            setCopied(true);
            if (liveRef.current) liveRef.current.textContent = t('codeBlock.copiedSR');
            setTimeout(() => {
                setCopied(false);
                if (liveRef.current) liveRef.current.textContent = '';
            }, 2000);
        } catch {
            // noop
        }
    };

    return (
        <Box sx={{ position: 'relative', my: 2 }}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.200',
                    px: 2,
                    py: 1,
                    borderTopLeftRadius: theme.shape.borderRadius,
                    borderTopRightRadius: theme.shape.borderRadius,
                }}
            >
                <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase' }}>
                    {language}
                </Typography>
                <Tooltip title={copied ? t('codeBlock.copied') : t('codeBlock.copy')}>
                    <IconButton onClick={handleCopy} size="small" aria-label="Copy code to clipboard">
                        <ContentCopyIcon fontSize="small" sx={{ color: copied ? 'success.main' : 'text.secondary' }} />
                    </IconButton>
                </Tooltip>
                <span aria-live="polite" ref={liveRef} style={{ position: 'absolute', left: -9999 }} />
            </Box>
            <SyntaxHighlighter
                language={language}
                style={theme.palette.mode === 'dark' ? oneDark : oneLight}
                customStyle={{
                    margin: 0,
                    borderBottomLeftRadius: theme.shape.borderRadius + 'px',
                    borderBottomRightRadius: theme.shape.borderRadius + 'px',
                    overflowX: 'auto',
                }}
                codeTagProps={{ style: { fontFamily: '"Fira Code", "monospace"' } }}
            >
                {codeString}
            </SyntaxHighlighter>
        </Box>
    );
};

export default CodeBlock;