import React, { useEffect, useMemo, useState } from 'react';
import {
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Collapse,
    Divider,
    ListSubheader,
    Toolbar,
    Typography,
    Box,
} from '@mui/material';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import BookIcon from '@mui/icons-material/Book';
import ApiIcon from '@mui/icons-material/Api';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import SpeedIcon from '@mui/icons-material/Speed';
import { NavLink, useLocation } from 'react-router-dom';
import { useDocMode } from '../DocModeContext';
import { devOnlyPages } from '../searchIndex';
import { useTranslation } from 'react-i18next';

interface SubMenuItem {
    textKey: string;
    path: string;
}
interface MenuItem {
    textKey: string;
    icon: JSX.Element;
    subItems: SubMenuItem[];
}
interface SidebarProps {
    onNavigate?: () => void;
}

// Updated menuItems structure with translation keys instead of hardcoded text
const menuItems: { [key: string]: MenuItem } = {
    introduction: {
        textKey: 'sidebar.introduction',
        icon: <BookIcon />,
        subItems: [
            { textKey: 'sidebar.overview', path: '/introduction/overview' },
            { textKey: 'sidebar.localSetup', path: '/introduction/local-setup' },
            { textKey: 'sidebar.authentication', path: '/introduction/authentication' },
        ],
    },
    architecture: {
        textKey: 'sidebar.architecture',
        icon: <SpeedIcon />,
        subItems: [
            { textKey: 'sidebar.projectStructure', path: '/architecture/project-structure' },
            { textKey: 'sidebar.serviceLayer', path: '/architecture/service-layer' },
            { textKey: 'sidebar.apiResponse', path: '/architecture/api-response' },
            { textKey: 'sidebar.permissions', path: '/architecture/permissions' },
            { textKey: 'sidebar.fileUploads', path: '/architecture/file-uploads' },
        ],
    },
    api: {
        textKey: 'sidebar.apiReference',
        icon: <ApiIcon />,
        subItems: [
            { textKey: 'sidebar.apiAdmin', path: '/api/admin' },
            { textKey: 'sidebar.apiUser', path: '/api/user' },
            { textKey: 'sidebar.apiAccounts', path: '/api/accounts' },
            { textKey: 'sidebar.apiMovements', path: '/api/movements' },
            { textKey: 'sidebar.apiProducts', path: '/api/products' },
            { textKey: 'sidebar.apiArt', path: '/api/art' },
            { textKey: 'sidebar.apiOrders', path: '/api/orders' },
            { textKey: 'sidebar.apiDiscounts', path: '/api/discounts-surcharges' },
            { textKey: 'sidebar.apiPrixers', path: '/api/prixers' },
            { textKey: 'sidebar.apiPreferences', path: '/api/preferences' },
            { textKey: 'sidebar.apiOther', path: '/api/other-modules' },
        ],
    },
    guides: {
        textKey: 'sidebar.guides',
        icon: <CodeIcon />,
        subItems: [
            { textKey: 'sidebar.guideOrderLifecycle', path: '/guides/order-lifecycle' },
            { textKey: 'sidebar.guidePrixerWallet', path: '/guides/prixer-wallet' },
            { textKey: 'sidebar.guideOnboarding', path: '/guides/onboarding-prixer' },
            { textKey: 'sidebar.guidePricing', path: '/guides/pricing-engine' },
            { textKey: 'sidebar.guideFileUploads', path: '/guides/file-uploads' },
        ],
    },
    database: {
        textKey: 'sidebar.database',
        icon: <StorageIcon />,
        subItems: [
            { textKey: 'sidebar.dbUsers', path: '/database/users' },
            { textKey: 'sidebar.dbProducts', path: '/database/products' },
            { textKey: 'sidebar.dbOrders', path: '/database/orders-archive' },
            { textKey: 'sidebar.dbArts', path: '/database/arts' },
            { textKey: 'sidebar.dbAdmin', path: '/database/admin-permissions' },
            { textKey: 'sidebar.dbOther', path: '/database/other-collections' },
        ],
    },
};


const Sidebar: React.FC<SidebarProps> = ({ onNavigate }) => {
    const location = useLocation();
    const { docMode } = useDocMode();
    const { t } = useTranslation();

    const visibleMenuItems = useMemo(() => {
        if (docMode === 'business') {
            const businessItems: { [key: string]: MenuItem } = {};
            for (const key in menuItems) {
                const item = menuItems[key];
                const filteredSubItems = item.subItems.filter(sub => !devOnlyPages.includes(sub.path));

                if (filteredSubItems.length > 0) {
                    let newTextKey = item.textKey;
                    if (key === 'api') newTextKey = 'sidebar.apiReference_business';
                    if (key === 'guides') newTextKey = 'sidebar.guides_business';
                    if (key === 'database') continue;

                    businessItems[key] = {
                        ...item,
                        textKey: newTextKey,
                        subItems: filteredSubItems,
                    };
                }
            }
            return businessItems;
        }
        return menuItems;
    }, [docMode]);

    const [open, setOpen] = useState<{ [key: string]: boolean }>({});

    useEffect(() => {
        const initialOpen: { [key: string]: boolean } = {};
        Object.entries(visibleMenuItems).forEach(([key, item]) => {
            initialOpen[key] = item.subItems.some((sub) => location.pathname.startsWith(sub.path));
        });
        setOpen(initialOpen);
    }, [location.pathname, visibleMenuItems]);


    const handleClick = (itemKey: string) => setOpen((p) => ({ ...p, [itemKey]: !p[itemKey] }));

    return (
        <div>
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                    Prixelart
                </Typography>
            </Toolbar>
            <Divider />
            <Box sx={{ p: 1 }}>
                <List
                    component="nav"
                    aria-labelledby="nested-list-subheader"
                    subheader={
                        <ListSubheader component="div" id="nested-list-subheader" sx={{ bgcolor: 'transparent' }}>
                            {t(docMode === 'dev' ? 'sidebar.header' : 'sidebar.header_business')}
                        </ListSubheader>
                    }
                >
                    {Object.entries(visibleMenuItems).map(([key, item]) => (
                        <React.Fragment key={key}>
                            <ListItemButton onClick={() => handleClick(key)} sx={{ my: 0.5 }}>
                                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                                <ListItemText primary={t(item.textKey)} />
                                {open[key] ? <ExpandLess /> : <ExpandMore />}
                            </ListItemButton>
                            <Collapse in={open[key]} timeout="auto" unmountOnExit>
                                <List component="div" disablePadding>
                                    {item.subItems.map((subItem) => (
                                        <ListItemButton
                                            key={subItem.path}
                                            component={NavLink}
                                            to={subItem.path}
                                            onClick={onNavigate}
                                            selected={location.pathname === subItem.path}
                                            sx={{ pl: 4, py: 0.5 }}
                                        >
                                            <ListItemText primary={t(subItem.textKey)} />
                                        </ListItemButton>
                                    ))}
                                </List>
                            </Collapse>
                        </React.Fragment>
                    ))}
                </List>
            </Box>
        </div>
    );
};

export default Sidebar;