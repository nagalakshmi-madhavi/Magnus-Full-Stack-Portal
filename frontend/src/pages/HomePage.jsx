import { Link } from 'react-router-dom';
import { UserPlus, Search, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome, {user?.name || 'Admin'}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Manage Employee records (Create, Read/Search, Update, Delete) and explore all 11 options in the More Menu.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/employees/create"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30 transition-all"
            >
              <UserPlus className="w-4 h-4" />
              <span>Create Employee</span>
            </Link>
            <Link
              to="/employees/search"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/15 transition-all"
            >
              <Search className="w-4 h-4" />
              <span>Search Employees</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-5 h-5 text-indigo-600" />
          <h3 className="text-base font-bold text-slate-900">More Menu Options</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {[
            ['Multiple Tabs', '/more/tabs'],
            ['Menu', '/more/menu'],
            ['Autocomplete', '/more/autocomplete'],
            ['Collapsible Content', '/more/collapsible'],
            ['Images', '/more/images'],
            ['Slider', '/more/slider'],
            ['Tooltips', '/more/tooltips'],
            ['Popups', '/more/popups'],
            ['Links', '/more/links'],
            ['CSS Properties', '/more/css-properties'],
            ['iFrames', '/more/iframes'],
          ].map(([label, path]) => (
            <Link
              key={path}
              to={path}
              className="px-4 py-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-sm font-medium text-slate-700 hover:text-indigo-700 text-center transition-all"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
