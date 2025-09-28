import React, { useState, useEffect } from 'react';
import {
    AppBar,
    Box,
    Drawer,
    IconButton,
    Toolbar,
    useTheme,
    useMediaQuery,
    Tooltip,
    ToggleButtonGroup,
    ToggleButton,
} from '@mui/material';
import Grid2 from "@mui/material/Grid";
import MenuIcon from '@mui/icons-material/Menu';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import CodeIcon from '@mui/icons-material/Code';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import { useTranslation } from 'react-i18next';
import Sidebar from './components/Sidebar';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Overview from './pages/Introduction/Overview';
import SearchBar from './components/Search/SearchBar';
import SearchModal from './components/Search/SearchModal';
import NotFound from './pages/NotFound';
import OnThisPage from './components/OnThisPage';
import LocalSetup from './pages/Introduction/LocalSetup';
import Authentication from './pages/Introduction/Authentication';
import ProjectStructure from './pages/Architecture/ProjectStructure';
import ServiceLayer from './pages/Architecture/ServiceLayer';
import ApiResponse from './pages/Architecture/ApiResponse';
import Permissions from './pages/Architecture/Permissions';
import FileUploads from './pages/Architecture/FileUploads';
import ApiAdmin from './pages/API/ApiAdmin';
import ApiUser from './pages/API/ApiUser';
import ApiAccounts from './pages/API/ApiAccounts';
import ApiMovements from './pages/API/ApiMovements';
import ApiProducts from './pages/API/ApiProducts';
import ApiArt from './pages/API/ApiArt';
import ApiOrders from './pages/API/ApiOrders';
import ApiDiscountsSurcharges from './pages/API/ApiDiscountsSurcharges';
import ApiPrixers from './pages/API/ApiPrixers';
import ApiPreferences from './pages/API/ApiPreferences';
import ApiOtherModules from './pages/API/ApiOtherModules';
import GuideOrderLifecycle from './pages/Guides/GuideOrderLifecycle';
import GuidePrixerWallet from './pages/Guides/GuidePrixerWallet';
import GuideOnboardingPrixer from './pages/Guides/GuideOnboardingPrixer';
import DbUsers from './pages/Database/DbUsers';
import DbProducts from './pages/Database/DbProducts';
import DbOrdersArchive from './pages/Database/DbOrdersArchive';
import DbArts from './pages/Database/DbArts';
import DbAdminPermissions from './pages/Database/DbAdminPermissions';
import DbOtherCollections from './pages/Database/DbOtherCollections';
import ScrollToTop from './components/ScrollToTop';
import { useDocMode } from './DocModeContext';
import { devOnlyPages } from './searchIndex';
import GuidePricingEngine from './pages/Guides/GuidePricingEngine';
import GuideFileUploads from './pages/Guides/GuideFileUploads';

interface LayoutProps {
    toggleTheme: () => void;
}
const drawerWidth = 280;

const Layout: React.FC<LayoutProps> = ({ toggleTheme }) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const theme = useTheme();
    const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
    const showOnThisPage = useMediaQuery(theme.breakpoints.up('lg'));
    const { t, i18n } = useTranslation();

    const { docMode, setDocMode } = useDocMode();
    const location = useLocation();
    const navigate = useNavigate();

    const handleDrawerToggle = () => setMobileOpen((v) => !v);
    const handleSearchOpen = () => setSearchOpen(true);
    const handleSearchClose = () => setSearchOpen(false);

    const handleDocModeChange = (
        event: React.MouseEvent<HTMLElement>,
        newMode: 'dev' | 'business' | null
    ) => {
        if (newMode !== null) {
            setDocMode(newMode);
        }
    };

    const handleLanguageChange = (
        event: React.MouseEvent<HTMLElement>,
        newLang: 'en' | 'es' | null
    ) => {
        if (newLang !== null) {
            i18n.changeLanguage(newLang);
        }
    };

    // Redirect if user switches to business mode while on a dev-only page
    useEffect(() => {
        if (docMode === 'business' && devOnlyPages.includes(location.pathname)) {
            navigate('/introduction/overview', { replace: true });
        }
    }, [docMode, location.pathname, navigate]);


    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const mod = event.metaKey || event.ctrlKey;
            if ((mod && event.key.toLowerCase() === 'k') || event.key === '/') {
                event.preventDefault();
                setSearchOpen(true);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    const handleNavigate = () => {
        if (!isDesktop) setMobileOpen(false);
    };

    // Wrapper for dev-only routes
    const DevOnlyRoute: React.FC<{ element: React.ReactElement }> = ({ element }) => {
        if (docMode === 'business') {
            return <Navigate to="/introduction/overview" replace />;
        }
        return element;
    };

    return (
        <Box sx={{ display: 'flex' }}>
            {/* Skip link for keyboard users */}
            <a
                href="#main-content"
                className="skip-link"
                style={{
                    position: 'absolute',
                    left: -9999,
                    top: -9999,
                }}
                onFocus={(e) => {
                    e.currentTarget.style.left = '8px';
                    e.currentTarget.style.top = '8px';
                    e.currentTarget.style.zIndex = '2000';
                    e.currentTarget.style.background = theme.palette.background.paper;
                    e.currentTarget.style.padding = '6px 10px';
                    e.currentTarget.style.borderRadius = '8px';
                }}
                onBlur={(e) => {
                    e.currentTarget.style.left = '-9999px';
                    e.currentTarget.style.top = '-9999px';
                }}
            >
                Skip to main content
            </a>

            <AppBar
                position="fixed"
                sx={{
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    ml: { md: `${drawerWidth}px` },
                    zIndex: (t) => t.zIndex.drawer + 1,
                }}
            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open navigation"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { md: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>

                    <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: { xs: 'flex-start', sm: 'center' }, gap: 2 }}>
                        <ToggleButtonGroup
                            value={docMode}
                            exclusive
                            onChange={handleDocModeChange}
                            aria-label="documentation mode"
                            size="small"
                        >
                            <ToggleButton value="dev" aria-label="developer documentation">
                                <CodeIcon sx={{ mr: { xs: 0, sm: 1 } }} fontSize="small" />
                                <Box component="span" sx={{ display: { xs: 'none', sm: 'block' } }}>{t('docMode.dev')}</Box>
                            </ToggleButton>
                            <ToggleButton value="business" aria-label="business documentation">
                                <BusinessCenterIcon sx={{ mr: { xs: 0, sm: 1 } }} fontSize="small" />
                                <Box component="span" sx={{ display: { xs: 'none', sm: 'block' } }}>{t('docMode.business')}</Box>
                            </ToggleButton>
                        </ToggleButtonGroup>

                        <Tooltip title="Change language">
                            <ToggleButtonGroup
                                value={i18n.language.startsWith('es') ? 'es' : 'en'}
                                exclusive
                                onChange={handleLanguageChange}
                                aria-label="language"
                                size="small"
                            >
                                <ToggleButton value="en" aria-label="English">EN</ToggleButton>
                                <ToggleButton value="es" aria-label="Español">ES</ToggleButton>
                            </ToggleButtonGroup>
                        </Tooltip>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                        <SearchBar onClick={handleSearchOpen} />
                        <Tooltip title={t('theme.toggle')}>
                            <IconButton onClick={toggleTheme} color="inherit" aria-label={t('theme.toggle')}>
                                {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Toolbar>
            </AppBar>

            <SearchModal open={searchOpen} onClose={handleSearchClose} />

            <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }} aria-label="documentation sections">
                <Drawer
                    variant={isDesktop ? 'permanent' : 'temporary'}
                    open={isDesktop ? true : mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{ '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}
                >
                    <Sidebar onNavigate={handleNavigate} />
                </Drawer>
            </Box>

            <Box
                component="main"
                id="main-content"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                }}
            >
                <Toolbar />
                <Grid2 container spacing={2}>
                    <Grid2 size={{ xs: 12, lg: showOnThisPage ? 10 : 12 }}>
                        <Routes>
                            <Route path="/" element={<Navigate to="/introduction/overview" replace />} />
                            {/* Dual Content Routes */}
                            <Route path="/introduction/overview" element={<Overview />} />
                            <Route path="/introduction/authentication" element={<Authentication />} />
                            <Route path="/architecture/permissions" element={<Permissions />} />
                            <Route path="/api/admin" element={<ApiAdmin />} />
                            <Route path="/api/user" element={<ApiUser />} />
                            <Route path="/api/accounts" element={<ApiAccounts />} />
                            <Route path="/api/movements" element={<ApiMovements />} />
                            <Route path="/api/products" element={<ApiProducts />} />
                            <Route path="/api/art" element={<ApiArt />} />
                            <Route path="/api/orders" element={<ApiOrders />} />
                            <Route path="/api/discounts-surcharges" element={<ApiDiscountsSurcharges />} />
                            <Route path="/api/prixers" element={<ApiPrixers />} />
                            <Route path="/api/preferences" element={<ApiPreferences />} />
                            <Route path="/api/other-modules" element={<ApiOtherModules />} />
                            <Route path="/guides/pricing-engine" element={<GuidePricingEngine />} />
                            <Route path="/guides/order-lifecycle" element={<GuideOrderLifecycle />} />
                            <Route path="/guides/prixer-wallet" element={<GuidePrixerWallet />} />
                            <Route path="/guides/onboarding-prixer" element={<GuideOnboardingPrixer />} />
                            <Route path="/guides/file-uploads" element={<GuideFileUploads />} />

                            {/* Dev-Only Routes */}
                            <Route path="/introduction/local-setup" element={<DevOnlyRoute element={<LocalSetup />} />} />
                            <Route path="/architecture/project-structure" element={<DevOnlyRoute element={<ProjectStructure />} />} />
                            <Route path="/architecture/service-layer" element={<DevOnlyRoute element={<ServiceLayer />} />} />
                            <Route path="/architecture/api-response" element={<DevOnlyRoute element={<ApiResponse />} />} />
                            <Route path="/architecture/file-uploads" element={<DevOnlyRoute element={<FileUploads />} />} />
                            <Route path="/database/users" element={<DevOnlyRoute element={<DbUsers />} />} />
                            <Route path="/database/products" element={<DevOnlyRoute element={<DbProducts />} />} />
                            <Route path="/database/orders-archive" element={<DevOnlyRoute element={<DbOrdersArchive />} />} />
                            <Route path="/database/arts" element={<DevOnlyRoute element={<DbArts />} />} />
                            <Route path="/database/admin-permissions" element={<DevOnlyRoute element={<DbAdminPermissions />} />} />
                            <Route path="/database/other-collections" element={<DevOnlyRoute element={<DbOtherCollections />} />} />

                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </Grid2>

                    {showOnThisPage && (
                        <Grid2 size={{ xs: 12, lg: 2 }}>
                            <OnThisPage />
                        </Grid2>
                    )}
                </Grid2>
            </Box>
            <ScrollToTop />
        </Box>
    );
};

export default Layout;