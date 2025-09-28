import React, { useState } from 'react';
import { Button, Tooltip } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useTranslation } from 'react-i18next';

interface CopyButtonProps {
    targetId: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({ targetId }) => {
    const [copied, setCopied] = useState(false);
    const { t } = useTranslation();

    const handleCopy = () => {
        const contentElement = document.getElementById(targetId);
        if (contentElement) {
            navigator.clipboard.writeText(contentElement.innerText).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            });
        }
    };

    return (
        <Tooltip title={copied ? t('copyButton.copied') : t('copyButton.tooltip')} placement="top">
            <Button
                variant="outlined"
                size="small"
                onClick={handleCopy}
                startIcon={<ContentCopyIcon />}
                sx={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    textTransform: 'none',
                    color: copied ? 'success.main' : 'primary.main',
                    borderColor: copied ? 'success.main' : 'primary.main',
                }}
            >
                {copied ? t('copyButton.copied') : t('copyButton.copy')}
            </Button>
        </Tooltip>
    );
};

export default CopyButton;