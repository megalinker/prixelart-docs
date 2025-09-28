import React, { useState, useEffect } from 'react';
import { Box, Typography, Link, List, ListItem } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface Heading {
    id: string;
    text: string;
    level: number;
}

const OnThisPage: React.FC = () => {
    const [headings, setHeadings] = useState<Heading[]>([]);
    const [activeId, setActiveId] = useState('');
    const location = useLocation();
    const { t } = useTranslation();

    useEffect(() => {
        const SCROLL_OFFSET = 80;

        const collect = () => {
            const els = Array.from(document.querySelectorAll('main h2[id], main h3[id]')) as HTMLElement[];
            const hs = els.map((el) => ({
                id: el.id,
                text: el.innerText,
                level: Number(el.tagName.substring(1)),
            }));
            setHeadings(hs);
            return els;
        };

        const headingElements = collect();

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveId(entry.target.id);
                });
            },
            // Shrink the "top" of the viewport by our offset to ignore the AppBar.
            // Keep the bottom shrink to ensure only the top-most heading is active.
            { rootMargin: `-${SCROLL_OFFSET}px 0px -80% 0px` }
        );
        headingElements.forEach((el) => io.observe(el));

        // also watch DOM mutations (e.g., async content)
        const mo = new MutationObserver(() => {
            headingElements.forEach((el) => io.unobserve(el));
            const newEls = collect();
            newEls.forEach((el) => io.observe(el));
        });
        mo.observe(document.querySelector('main')!, { childList: true, subtree: true });

        // set active from hash on first load
        if (location.hash) setActiveId(location.hash.slice(1));

        return () => {
            mo.disconnect();
            headingElements.forEach((el) => io.unobserve(el));
            io.disconnect();
        };
    }, [location.pathname]); // rerun when route changes

    const handleLinkClick = (e: React.MouseEvent, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const SCROLL_OFFSET = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - SCROLL_OFFSET;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Update URL hash without causing a page jump
            window.history.pushState(null, '', `#${id}`);
        }
    };

    if (headings.length === 0) return null;

    return (
        <Box
            component="nav"
            aria-label={t('onThisPage.title')}
            sx={{ position: 'sticky', top: '80px', maxHeight: 'calc(100vh - 100px)', overflowY: 'auto', pl: 2 }}
        >
            <Typography variant="overline" display="block" sx={{ mb: 1, color: 'text.secondary' }}>
                {t('onThisPage.title')}
            </Typography>
            <List dense>
                {headings.map((h) => (
                    <ListItem key={h.id} sx={{ p: 0 }}>
                        <Link
                            href={`#${h.id}`}
                            onClick={(e) => handleLinkClick(e, h.id)}
                            underline="none"
                            aria-current={activeId === h.id ? 'location' : undefined}
                            sx={{
                                display: 'block',
                                py: 0.5,
                                pl: h.level === 3 ? 2 : 0,
                                fontSize: '0.875rem',
                                fontWeight: activeId === h.id ? 'bold' : 'normal',
                                color: activeId === h.id ? 'primary.main' : 'text.secondary',
                                '&:hover': { color: 'text.primary' },
                            }}
                        >
                            {h.text}
                        </Link>
                    </ListItem>
                ))}
            </List>
        </Box>
    );
};

export default OnThisPage;