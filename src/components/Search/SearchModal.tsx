import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
    Dialog,
    DialogContent,
    TextField,
    List,
    ListItemButton,
    ListItemText,
    Typography,
    Box,
    InputAdornment,
    ListSubheader,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import Fuse from 'fuse.js';
import { searchIndexData, SearchableContent } from '../../searchIndex';
import { useNavigate } from 'react-router-dom';
import { visuallyHidden } from '@mui/utils';
import { useDocMode } from '../../DocModeContext';
import { useTranslation } from 'react-i18next';

interface SearchModalProps {
    open: boolean;
    onClose: () => void;
}

type FuseHit<T> = {
    item: T;
    refIndex: number;
    score?: number;
    matches?: Array<{ key: string; indices: [number, number][]; value: string }>;
};

const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<FuseHit<SearchableContent>[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const navigate = useNavigate();
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const liveRef = useRef<HTMLParagraphElement>(null);
    const idFor = (i: number) => `search-option-${i}`;
    const { docMode } = useDocMode();
    const { t, i18n } = useTranslation();

    const currentLanguageSearchIndex = useMemo(() => {
        const lang = i18n.language.startsWith('es') ? 'es' : 'en';
        return searchIndexData[lang] || searchIndexData['en'];
    }, [i18n.language]);

    const availableSearchIndex = useMemo(() => {
        return currentLanguageSearchIndex.filter(item => item.mode === docMode || item.mode === 'all');
    }, [docMode, currentLanguageSearchIndex]);

    const fuse = useMemo(
        () =>
            new Fuse<SearchableContent>(availableSearchIndex, {
                keys: ['title', 'description', 'keywords', 'category'],
                includeScore: true,
                includeMatches: true,
                minMatchCharLength: 2,
                threshold: 0.3,
                distance: 100,
            }),
        [availableSearchIndex]
    );

    useEffect(() => {
        if (open) {
            setTimeout(() => inputRef.current?.focus(), 50);
        } else {
            setQuery('');
            setResults([]);
            setActiveIndex(0);
        }
    }, [open]);

    useEffect(() => {
        if (query.trim() === '') {
            setResults([]);
        } else {
            setResults(fuse.search(query) as unknown as FuseHit<SearchableContent>[]);
        }
        setActiveIndex(0);
    }, [query, fuse]);

    useEffect(() => {
        if (liveRef.current) {
            const count = results.length;
            liveRef.current.textContent = count ? t('search.resultsFound', { count }) : t('search.noResults', { query: '' });
        }
    }, [results, t, query]);

    const handleSelect = (path: string, newTab = false) => {
        if (newTab) {
            window.open(path, '_blank', 'noopener,noreferrer');
        } else {
            navigate(path);
        }
        onClose();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
        } else if (e.key === 'Enter' && results[activeIndex]) {
            e.preventDefault();
            const openInNewTab = e.metaKey || e.ctrlKey;
            handleSelect(results[activeIndex].item.path, openInNewTab);
        }
    };

    const grouped = useMemo(() => {
        return results.reduce<Record<string, FuseHit<SearchableContent>[]>>((acc, r) => {
            const c = r.item.category;
            (acc[c] ??= []).push(r);
            return acc;
        }, {});
    }, [results]);

    const highlight = (text: string, indices: [number, number][]) => {
        if (!indices || indices.length === 0) return text;
        const parts: React.ReactNode[] = [];
        let last = 0;
        indices.forEach(([start, end], idx) => {
            if (start > last) parts.push(text.slice(last, start));
            parts.push(
                <Box component="mark" key={idx} sx={{ bgcolor: 'warning.light', color: 'inherit', p: '1px 2px', borderRadius: 0.5 }}>
                    {text.slice(start, end + 1)}
                </Box>
            );
            last = end + 1;
        });
        if (last < text.length) parts.push(text.slice(last));
        return <>{parts}</>;
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" onKeyDown={handleKeyDown}>
            <DialogContent sx={{ p: 2 }}>
                <TextField
                    inputRef={inputRef}
                    fullWidth
                    variant="outlined"
                    placeholder={t('search.placeholder')}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    role="combobox"
                    aria-expanded={results.length > 0}
                    aria-controls="search-results"
                    aria-activedescendant={results.length ? idFor(activeIndex) : undefined}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon color="action" />
                            </InputAdornment>
                        ),
                    }}
                />

                <Typography
                    component="span"
                    ref={liveRef}
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                    sx={visuallyHidden}
                />

                <Box sx={{ mt: 2, maxHeight: '60vh', overflowY: 'auto' }}>
                    {results.length > 0 ? (
                        <List id="search-results" ref={listRef} role="listbox">
                            {Object.entries(grouped).map(([category, items]) => (
                                <li key={category}>
                                    <ul style={{ padding: 0, margin: 0 }}>
                                        <ListSubheader sx={{ bgcolor: 'background.paper' }}>{category}</ListSubheader>
                                        {items.map((res) => {
                                            const index = results.findIndex((r) => r.refIndex === res.refIndex);

                                            const titleMatch = res.matches?.find((m) => m.key === 'title');
                                            const descMatch = res.matches?.find((m) => m.key === 'description');

                                            return (
                                                <ListItemButton
                                                    key={res.item.path}
                                                    role="option"
                                                    id={idFor(index)}
                                                    aria-selected={index === activeIndex}
                                                    selected={index === activeIndex}
                                                    onClick={() => handleSelect(res.item.path)}
                                                >
                                                    <ListItemText
                                                        primary={
                                                            titleMatch?.indices.length
                                                                ? highlight(res.item.title, titleMatch.indices)
                                                                : res.item.title
                                                        }
                                                        secondary={
                                                            descMatch?.indices.length
                                                                ? highlight(res.item.description, descMatch.indices)
                                                                : res.item.description
                                                        }
                                                    />
                                                </ListItemButton>
                                            );
                                        })}
                                    </ul>
                                </li>
                            ))}
                        </List>
                    ) : (
                        query.trim() && (
                            <Typography align="center" color="text.secondary" sx={{ p: 4 }}>
                                {t('search.noResults', { query })}
                            </Typography>
                        )
                    )}
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default SearchModal;