import { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Users,
  UserPlus,
  Search,
  Layers,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu as MenuIcon,
  X,
  AppWindow,
  ListTree,
  TextCursorInput,
  ChevronsUpDown,
  Image as ImageIcon,
  SlidersHorizontal,
  MessageSquareText,
  ExternalLink,
  Link2,
  Palette,
  Frame,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const MORE_ITEMS = [
  { to: '/more/tabs', label: 'Multiple Tabs', icon: AppWindow },
  { to: '/more/menu', label: 'Menu', icon: ListTree },
  { to: '/more/autocomplete', label: 'Autocomplete', icon: TextCursorInput },
  { to: '/more/collapsible', label: 'Collapsible Content', icon: ChevronsUpDown },
  { to: '/more/images', label: 'Images', icon: ImageIcon },
  { to: '/more/slider', label: 'Slider', icon: SlidersHorizontal },
  { to: '/more/tooltips', label: 'Tooltips', icon: MessageSquareText },
  { to: '/more/popups', label: 'Popups', icon: ExternalLink },
  { to: '/more/links', label: 'Links', icon: Link2 },
  { to: '/more/css-properties', label: 'CSS Properties', icon: Palette },
  { to: '/more/iframes', label: 'iFrames', icon: Frame },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [empOpen, setEmpOpen] = useState(true);
  const [moreOpen, setMoreOpen] = useState(location.pathname.startsWith('/more') || true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
      isActive
        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`;

  const subLinkClass = ({ isActive }) =>
    `flex items-center gap-2.5 pl-10 pr-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-150 ${
      isActive
        ? 'bg-indigo-500/20 text-indigo-300 border-l-2 border-indigo-400'
        : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
    }`;

  const SidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 text-white">
      {/* Brand */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-slate-800 shrink-0">
        <NavLink to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight">Magnus</span>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest leading-none">
              Full-Stack Portal
            </p>
          </div>
        </NavLink>
        <button
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <NavLink to="/" end className={navLinkClass} onClick={() => setMobileOpen(false)}>
          <Home className="w-4 h-4 shrink-0" />
          <span>Home</span>
        </NavLink>

        {/* Employee Accordion */}
        <div>
          <button
            onClick={() => setEmpOpen((o) => !o)}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-3">
              <Users className="w-4 h-4 shrink-0" />
              <span>Employee</span>
            </span>
            {empOpen ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
          </button>
          {empOpen && (
            <div className="mt-1 space-y-0.5">
              <NavLink
                to="/employees/create"
                className={subLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                <UserPlus className="w-3.5 h-3.5 shrink-0" />
                <span>Create</span>
              </NavLink>
              <NavLink
                to="/employees/search"
                className={subLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span>Search</span>
              </NavLink>
            </div>
          )}
        </div>

        {/* More Accordion */}
        <div>
          <button
            onClick={() => setMoreOpen((o) => !o)}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-3">
              <Layers className="w-4 h-4 shrink-0" />
              <span>More</span>
            </span>
            {moreOpen ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
          </button>
          {moreOpen && (
            <div className="mt-1 space-y-0.5">
              {MORE_ITEMS.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={subLinkClass}
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* User Footer */}
      <div className="p-3 border-t border-slate-800 shrink-0">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-800/70">
          <div className="w-9 h-9 rounded-full bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300 font-bold text-sm shrink-0">
            {(user?.name || user?.email || 'U').charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white truncate">{user?.name || 'Admin'}</p>
            <p className="text-xs text-slate-400 truncate">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-700/70 transition-colors"
            title="Logout"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 fixed inset-y-0 left-0 z-30">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/85 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Open menu"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-800 tracking-tight">
                Magnus Management Portal
              </h1>
              <p className="hidden sm:block text-xs text-slate-500">
                Full-Stack CRUD &amp; Interactive UI Suite
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              API Connected
            </span>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white px-6 py-4 text-center text-xs text-slate-500">
          Built with React, Vite, Tailwind CSS, Node.js, Express, Prisma &amp; SQLite — Magnus Clone Full-Stack Task
        </footer>
      </div>
    </div>
  );
}

