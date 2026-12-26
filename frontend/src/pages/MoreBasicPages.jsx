import { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronRight, X, Search, Tag } from 'lucide-react';
import api from '../api/client';

function PageHeader({ title, subtitle }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
    </div>
  );
}

/* 1. Multiple Tabs */
export function TabsPage() {
  const [active, setActive] = useState(0);
  const tabs = [
    {
      label: 'Plan to Succeed',
      heading: 'Plan to Succeed',
      body: 'Congratulations! You are in the best place to learn the technologies for job readiness. Building real full-stack applications with strong business logic, clean APIs, and database persistence is the fastest path to cracking technical interviews.',
      points: [
        'Write clean, modular backend services with validation and error handling.',
        'Practice CRUD flows end-to-end: UI form → REST API → Database → UI refresh.',
        'Always verify your features manually and document your repository with a clear README.',
      ],
    },
    {
      label: 'UnLearning',
      heading: 'The Power of UnLearning',
      body: 'Modern software engineering evolves quickly. Unlearning outdated shortcuts and embracing modern standards like React hooks, parameterized ORM queries, JWT auth, and automated validation makes your codebase production-ready.',
      points: [
        'Move away from hardcoded arrays to real relational databases.',
        'Separate API logic, middleware, and presentation layers cleanly.',
        'Treat every form and API endpoint as untrusted input that needs validation.',
      ],
    },
    {
      label: 'Ways of Unlearning',
      heading: 'Ways of Unlearning',
      body: 'Consistent daily practice beats passive video watching. Build small working features, break them intentionally, inspect browser DevTools and server logs, and refactor until the code feels simple and obvious.',
      points: [
        'Read error stack traces carefully instead of guessing.',
        'Test edge cases: empty inputs, duplicate emails, pagination limits, and 401 responses.',
        'Commit working milestones to Git regularly with descriptive commit messages.',
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Multiple Tabs" subtitle="Dynamic tab switching without page reloads." />
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-wrap border-b border-slate-200 bg-slate-50 px-4 pt-3 gap-1">
          {tabs.map((tab, idx) => (
            <button
              key={tab.label}
              onClick={() => setActive(idx)}
              className={`px-5 py-2.5 text-sm font-semibold rounded-t-xl transition-all border border-b-0 ${
                active === idx
                  ? 'bg-white text-indigo-600 border-slate-200 -mb-px pb-[11px]'
                  : 'bg-transparent text-slate-500 border-transparent hover:text-slate-800 hover:bg-slate-100/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="p-6 sm:p-8 space-y-4 animate-fade-in" key={active}>
          <h3 className="text-xl font-bold text-slate-900">{tabs[active].heading}</h3>
          <p className="text-slate-600 leading-relaxed">{tabs[active].body}</p>
          <ul className="space-y-2 pt-2">
            {tabs[active].points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* 2. Menu (Single & Sub Menus) */
export function MenuPage() {
  const [tab, setTab] = useState('single');
  const [selected, setSelected] = useState('Select any menu item to see the selection here.');
  const [openParent, setOpenParent] = useState('Testing');

  const singleItems = ['Testing', 'JAVA', '.Net', 'Data Base'];
  const subMenuTree = {
    Testing: ['Selenium', 'Manual Testing', 'DB Testing', 'Unit Testing'],
    JAVA: ['Adv Java', 'Core Java', 'Spring', 'Hibernate'],
    '.Net': ['C#', 'ASP.NET', 'ADO.NET', 'MVC'],
    'Data Base': ['SQL', 'My Sql', 'Oracle', 'H2'],
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Menu" subtitle="Interactive single-level menus and nested multi-level sub-menus." />
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex gap-2 border-b border-slate-200 bg-slate-50 p-3">
          <button
            onClick={() => setTab('single')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              tab === 'single' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            Single Menus
          </button>
          <button
            onClick={() => setTab('sub')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              tab === 'sub' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            Sub Menus
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            {tab === 'single'
              ? singleItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => setSelected(`You Have Selected ${item} Menu Option.`)}
                    className="w-full text-left px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200 hover:border-indigo-300 text-sm font-semibold text-slate-700 transition-all"
                  >
                    {item}
                  </button>
                ))
              : Object.entries(subMenuTree).map(([parent, children]) => {
                  const isOpen = openParent === parent;
                  return (
                    <div key={parent} className="rounded-xl border border-slate-200 overflow-hidden">
                      <button
                        onClick={() => setOpenParent(isOpen ? '' : parent)}
                        className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-50 hover:bg-slate-100 text-sm font-semibold text-slate-800"
                      >
                        <span>{parent}</span>
                        {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>
                      {isOpen && (
                        <div className="p-2 bg-white space-y-1 border-t border-slate-100">
                          {children.map((child) => (
                            <button
                              key={child}
                              onClick={() => setSelected(`You Have Selected ${child} Menu Option.`)}
                              className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 font-medium transition-colors"
                            >
                              {child}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
          </div>

          <div className="md:col-span-2 flex items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-8 text-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">Selection Output</p>
              <p className="text-lg font-semibold text-slate-800">{selected}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Autocomplete (API-backed) */
export function AutocompletePage() {
  const [tab, setTab] = useState('single');
  const [singleQuery, setSingleQuery] = useState('');
  const [singleSuggestions, setSingleSuggestions] = useState([]);
  const [showSingle, setShowSingle] = useState(false);

  const [multiQuery, setMultiQuery] = useState('');
  const [multiSuggestions, setMultiSuggestions] = useState([]);
  const [selectedTags, setSelectedTags] = useState(['React', 'Node.js']);
  const [showMulti, setShowMulti] = useState(false);

  const singleRef = useRef(null);
  const multiRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      api
        .get('/more/tags', { params: { q: singleQuery } })
        .then((res) => setSingleSuggestions(res.data.tags))
        .catch(() => {});
    }, 150);
    return () => clearTimeout(timer);
  }, [singleQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      api
        .get('/more/tags', { params: { q: multiQuery } })
        .then((res) =>
          setMultiSuggestions(res.data.tags.filter((t) => !selectedTags.includes(t)))
        )
        .catch(() => {});
    }, 150);
    return () => clearTimeout(timer);
  }, [multiQuery, selectedTags]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (singleRef.current && !singleRef.current.contains(e.target)) setShowSingle(false);
      if (multiRef.current && !multiRef.current.contains(e.target)) setShowMulti(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Autocomplete"
        subtitle="Live server-backed tag search (/api/more/tags) with single and multi-value selection."
      />
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-visible">
        <div className="flex gap-2 border-b border-slate-200 bg-slate-50 p-3 rounded-t-2xl">
          <button
            onClick={() => setTab('single')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              tab === 'single' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            Single Values
          </button>
          <button
            onClick={() => setTab('multi')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              tab === 'multi' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            Multiple Values
          </button>
        </div>

        <div className="p-6 sm:p-8 min-h-[260px]">
          {tab === 'single' ? (
            <div className="max-w-md relative" ref={singleRef}>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Tags</label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={singleQuery}
                  onFocus={() => setShowSingle(true)}
                  onChange={(e) => {
                    setSingleQuery(e.target.value);
                    setShowSingle(true);
                  }}
                  placeholder="Type a language or skill (e.g. Java, React, AWS)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                />
              </div>
              {showSingle && singleSuggestions.length > 0 && (
                <ul className="absolute z-20 w-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl max-h-56 overflow-y-auto py-1">
                  {singleSuggestions.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => {
                          setSingleQuery(item);
                          setShowSingle(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 flex items-center gap-2"
                      >
                        <Tag className="w-3.5 h-3.5 text-slate-400" />
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {singleQuery && (
                <p className="text-xs text-slate-500 mt-3">
                  Current value: <span className="font-bold text-indigo-600">{singleQuery}</span>
                </p>
              )}
            </div>
          ) : (
            <div className="max-w-lg relative" ref={multiRef}>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Multiple Tags</label>
              <div
                className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-indigo-500/30 focus-within:border-indigo-500"
                onClick={() => setShowMulti(true)}
              >
                {selectedTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTags((prev) => prev.filter((t) => t !== tag));
                      }}
                      className="hover:text-indigo-900"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={multiQuery}
                  onFocus={() => setShowMulti(true)}
                  onChange={(e) => {
                    setMultiQuery(e.target.value);
                    setShowMulti(true);
                  }}
                  placeholder="Add more tags..."
                  className="flex-1 min-w-[140px] py-1 px-1 text-sm focus:outline-none"
                />
              </div>
              {showMulti && multiSuggestions.length > 0 && (
                <ul className="absolute z-20 w-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl max-h-56 overflow-y-auto py-1">
                  {multiSuggestions.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTags((prev) => [...prev, item]);
                          setMultiQuery('');
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* 4. Collapsible Content */
export function CollapsiblePage() {
  const [mode, setMode] = useState('single');
  const [singleOpen, setSingleOpen] = useState(0);
  const [multiOpen, setMultiOpen] = useState([0]);

  const sections = [
    {
      title: 'Know your goals and Prioritize Wisely',
      content:
        'What are your priorities for the day? Make a list of your priorities and plan your day. The tasks of the day must be outlined with the most important and urgent ones on top.',
    },
    {
      title: 'Be focused and Eliminate Distractions',
      content:
        'Are you really present physically and mentally? Try to block out all distractions so that you can focus deeply on solving the core problem at hand.',
    },
    {
      title: 'Chose the right mentor to Succeed in career',
      content:
        'There is a big difference between a mentor and a coach. Mentoring is a long-term process based on mutual trust, feedback, and real-world engineering guidance.',
    },
    {
      title: 'Teach what you have learned',
      content:
        'The fastest way to solidify your understanding of a framework or system design concept is to explain it clearly to someone else or document it cleanly.',
    },
  ];

  const toggleMulti = (idx) => {
    setMultiOpen((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Collapsible Content"
        subtitle="Single-open accordion mode and multi-open independent collapse mode."
      />
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex gap-2 border-b border-slate-200 bg-slate-50 p-3">
          <button
            onClick={() => setMode('single')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              mode === 'single' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            Single Collapse
          </button>
          <button
            onClick={() => setMode('multiple')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              mode === 'multiple' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            Multiple Collapse
          </button>
        </div>
        <div className="p-6 space-y-3">
          {sections.map((sec, idx) => {
            const isOpen = mode === 'single' ? singleOpen === idx : multiOpen.includes(idx);
            return (
              <div key={sec.title} className="rounded-xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() =>
                    mode === 'single' ? setSingleOpen(isOpen ? -1 : idx) : toggleMulti(idx)
                  }
                  className={`w-full flex items-center justify-between px-5 py-3.5 text-left text-sm font-semibold transition-colors ${
                    isOpen ? 'bg-indigo-50 text-indigo-800' : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span>{sec.title}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 py-4 text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-100 animate-fade-in">
                    {sec.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

