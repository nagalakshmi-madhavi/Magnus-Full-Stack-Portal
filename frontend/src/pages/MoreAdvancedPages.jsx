import { useState, useEffect } from 'react';
import { Upload, Trash2, ExternalLink, AlertCircle, CheckCircle2, Info, X, RefreshCw } from 'lucide-react';
import api from '../api/client';
import { useToast } from '../context/ToastContext';

function PageHeader({ title, subtitle }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
    </div>
  );
}

/* 5. Images Upload & Gallery (Real Backend Multer + SQLite) */
export function ImagesPage() {
  const { showToast } = useToast();
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [uploading, setUploading] = useState(false);

  const loadImages = () => {
    api
      .get('/more/images')
      .then((res) => setImages(res.data.data))
      .catch(() => {});
  };

  useEffect(() => {
    loadImages();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      showToast('Please select an image file first.', 'error');
      return;
    }
    const formData = new FormData();
    formData.append('image', file);
    formData.append('title', title || file.name);

    setUploading(true);
    try {
      await api.post('/more/images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      showToast('Image uploaded successfully!');
      setFile(null);
      setTitle('');
      const fileInput = document.getElementById('magnus-image-input');
      if (fileInput) fileInput.value = '';
      loadImages();
    } catch (err) {
      showToast(err.response?.data?.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/more/images/${id}`);
      showToast('Image deleted.');
      loadImages();
    } catch {
      showToast('Failed to delete image', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Uploading / Downloading Images"
        subtitle="Real multipart file upload stored on the Express backend with SQLite metadata."
      />
      <form
        onSubmit={handleUpload}
        className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4 items-end"
      >
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Select File</label>
          <input
            id="magnus-image-input"
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full text-sm text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-indigo-50 file:text-indigo-700 file:font-semibold hover:file:bg-indigo-100"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">File Name / Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Profile Banner"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          disabled={uploading}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold disabled:opacity-60 transition-colors"
        >
          <Upload className="w-4 h-4" />
          {uploading ? 'Uploading...' : 'Upload Image'}
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 mb-4">Uploaded Images ({images.length})</h3>
        {images.length === 0 ? (
          <div className="py-12 text-center border-2 border-dashed border-slate-200 rounded-2xl text-sm text-slate-400">
            No images uploaded yet. Upload a PNG, JPG, GIF, WebP, or SVG above!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((img) => (
              <div
                key={img.id}
                className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col"
              >
                <div className="h-44 bg-white flex items-center justify-center overflow-hidden">
                  <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{img.title}</p>
                    <p className="text-xs text-slate-400">{(img.size / 1024).toFixed(1)} KB</p>
                  </div>
                  <button
                    onClick={() => handleDelete(img.id)}
                    className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                    title="Delete image"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* 6. Slider */
export function SliderPage() {
  const [value, setValue] = useState(45);
  return (
    <div className="space-y-6">
      <PageHeader title="Slider" subtitle="Interactive range slider with live value readout and presets." />
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-2xl space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">Current Slider Value</span>
          <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-lg">
            {value}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
        <div className="flex justify-between text-xs text-slate-400 font-medium">
          {[0, 25, 50, 75, 100].map((mark) => (
            <button
              key={mark}
              onClick={() => setValue(mark)}
              className="hover:text-indigo-600 transition-colors"
            >
              {mark}%
            </button>
          ))}
        </div>
        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-150"
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    </div>
  );
}

/* 7. Tooltips */
export function TooltipsPage() {
  const [clicked, setClicked] = useState(false);
  return (
    <div className="space-y-6">
      <PageHeader title="Tooltips" subtitle="Hover and click tooltips positioned dynamically around buttons." />
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-wrap items-center justify-center gap-6 min-h-[240px]">
        <div className="relative group">
          <button
            onClick={() => setClicked(true)}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md transition-colors"
          >
            Check the Tooltip Before You Click.
          </button>
          <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max max-w-xs px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-medium shadow-xl">
            {clicked
              ? 'Thank you for being here!'
              : 'You have not clicked this BUTTON yet. Please Click me and check the tooltip.'}
          </div>
        </div>

        <div className="relative group">
          <button className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm">
            Hover Top
          </button>
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs whitespace-nowrap shadow-lg">
            Tooltip on top!
          </span>
        </div>

        <div className="relative group">
          <button className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm">
            Hover Bottom
          </button>
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 rounded-lg bg-violet-600 text-white text-xs whitespace-nowrap shadow-lg">
            Tooltip on bottom!
          </span>
        </div>
      </div>
    </div>
  );
}

/* 8. Popups */
export function PopupsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [lastResult, setLastResult] = useState('No popup interaction yet.');

  const handleAlert = () => {
    window.alert('This is an alert Box!');
    setLastResult('Triggered native Alert Box.');
  };
  const handleConfirm = () => {
    const ok = window.confirm('Confirm Message Box: Do you want to proceed?');
    setLastResult(`Confirm Box returned: ${ok ? 'OK (true)' : 'Cancel (false)'}`);
  };
  const handlePrompt = () => {
    const val = window.prompt('Enter your name here:', 'Full Stack Developer');
    setLastResult(val !== null ? `Prompt Box value: "${val}"` : 'Prompt Box cancelled.');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Popups" subtitle="Native browser dialogs, in-window modal overlays, and popup windows." />
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <button
            onClick={handleAlert}
            className="px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
          >
            Alert Box
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            Confirm Box
          </button>
          <button
            onClick={handlePrompt}
            className="px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors"
          >
            Prompt Box
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
          >
            In Window Popup
          </button>
          <button
            onClick={() => window.open('https://example.com', 'popupOne', 'width=640,height=480')}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold transition-colors"
          >
            Popup One <ExternalLink className="w-4 h-4" />
          </button>
          <button
            onClick={() => window.open('https://react.dev', 'popupTwo', 'width=720,height=520')}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
          >
            Popup Duplicate <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
          <span className="font-bold text-slate-900">Last Interaction: </span>
          {lastResult}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-slate-900">Popup One (In-Window Modal)</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Popup One body — This is a clean HTML modal overlay dialog. You can close it using the button below or the top-right X icon.
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => {
                  setModalOpen(false);
                  setLastResult('Closed In-Window Popup modal.');
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* 9. Links & HTTP Status Codes */
export function LinksPage() {
  const [statusResult, setStatusResult] = useState(null);
  const [checking, setChecking] = useState(false);

  const testStatus = async (code) => {
    setChecking(true);
    try {
      const res = await fetch(`/api/more/status/${code}`);
      const data = await res.json();
      setStatusResult({ ok: res.ok, httpStatus: res.status, ...data });
    } catch (err) {
      setStatusResult({ ok: false, httpStatus: 0, description: err.message });
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Links & HTTP Status Codes" subtitle="Working links, broken links, and live backend HTTP status code tester." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900">Working &amp; Image Links</h3>
          <div className="flex flex-wrap gap-3">
            <a href="https://react.dev" target="_blank" rel="noreferrer" className="text-sm font-semibold text-indigo-600 hover:underline inline-flex items-center gap-1">
              React Docs <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a href="https://nodejs.org" target="_blank" rel="noreferrer" className="text-sm font-semibold text-emerald-600 hover:underline inline-flex items-center gap-1">
              Node.js <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a href="https://www.prisma.io" target="_blank" rel="noreferrer" className="text-sm font-semibold text-violet-600 hover:underline inline-flex items-center gap-1">
              Prisma ORM <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="pt-2 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-500 mb-2">Simulated Broken Link</p>
            <button
              onClick={() => testStatus(404)}
              className="text-sm font-semibold text-rose-600 hover:underline"
            >
              Broken Link (Triggers real HTTP 404 from API)
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900">Live Status Code Tester</h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              [200, 'bg-emerald-600 hover:bg-emerald-700'],
              [301, 'bg-sky-600 hover:bg-sky-700'],
              [404, 'bg-amber-500 hover:bg-amber-600'],
              [500, 'bg-rose-600 hover:bg-rose-700'],
            ].map(([code, color]) => (
              <button
                key={code}
                onClick={() => testStatus(code)}
                disabled={checking}
                className={`px-4 py-2 rounded-xl text-white text-sm font-bold transition-colors ${color}`}
              >
                {code}
              </button>
            ))}
          </div>
          {statusResult && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 space-y-1">
              <p className="font-bold text-slate-900">HTTP {statusResult.httpStatus}</p>
              <p>{statusResult.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* 10. CSS Properties */
export function CssPropertiesPage() {
  const [tab, setTab] = useState('buttons');
  return (
    <div className="space-y-6">
      <PageHeader title="CSS Properties" subtitle="Showcase of styled links, labels, buttons, alerts, and progress bars." />
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 p-3">
          {['links', 'labels', 'buttons', 'alerts', 'progress'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${
                tab === t ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {t === 'progress' ? 'Progress Bars' : t}
            </button>
          ))}
        </div>
        <div className="p-6 sm:p-8">
          {tab === 'links' && (
            <div className="flex flex-wrap gap-5 text-sm font-semibold">
              <a href="#link1" className="text-indigo-600 hover:underline">Link 1 (Primary)</a>
              <a href="#link2" className="text-emerald-600 hover:underline">Link 2 (Success)</a>
              <a href="#link3" className="text-rose-600 hover:underline">Link 3 (Danger)</a>
              <a href="#link4" className="text-amber-600 hover:underline">Link 4 (Warning)</a>
            </div>
          )}
          {tab === 'labels' && (
            <div className="flex flex-wrap gap-2.5">
              <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-bold">Default</span>
              <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold">Primary</span>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">Success</span>
              <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-bold">Info</span>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">Warning</span>
              <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">Danger</span>
            </div>
          )}
          {tab === 'buttons' && (
            <div className="flex flex-wrap gap-3">
              <button className="px-4 py-2 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold">Default</button>
              <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold">Primary</button>
              <button className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold">Success</button>
              <button className="px-4 py-2 rounded-xl bg-amber-500 text-white text-sm font-semibold">Warning</button>
              <button className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold">Danger</button>
            </div>
          )}
          {tab === 'alerts' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5" /> Success! Indicates a successful or positive action.
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-800 text-sm font-medium">
                <Info className="w-5 h-5" /> Info! Indicates a neutral informative change.
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
                <AlertCircle className="w-5 h-5" /> Danger! Indicates a potentially negative action.
              </div>
            </div>
          )}
          {tab === 'progress' && (
            <div className="space-y-4 max-w-xl">
              {[
                ['40%', 'bg-emerald-500'],
                ['60%', 'bg-sky-500'],
                ['80%', 'bg-amber-500'],
                ['95%', 'bg-rose-500'],
              ].map(([w, cls]) => (
                <div key={w} className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${cls} text-[10px] text-white font-bold flex items-center justify-end pr-2`} style={{ width: w }}>
                    {w}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* 11. iFrames */
export function IframesPage() {
  const [frameKey, setFrameKey] = useState(1);

  const frame1Doc = `<!DOCTYPE html><html><body style="font-family:Inter,sans-serif;padding:24px;background:#f8fafc;color:#1e293b;">
    <h2 style="margin:0 0 8px;color:#4f46e5;">Frame One — Interactive Document</h2>
    <p style="font-size:14px;line-height:1.6;">This content is rendered cleanly inside an embedded <code>&lt;iframe&gt;</code> element using <code>srcDoc</code>. Perfect for testing frame switching without external CORS issues.</p>
    <button onclick="document.getElementById('msg').innerText='Button clicked inside Frame One at '+new Date().toLocaleTimeString()" style="margin-top:12px;padding:10px 16px;background:#4f46e5;color:white;border:0;border-radius:10px;cursor:pointer;font-weight:600;">Click Inside Frame</button>
    <p id="msg" style="margin-top:12px;font-size:13px;color:#059669;font-weight:600;"></p>
  </body></html>`;

  const frame2Doc = `<!DOCTYPE html><html><body style="font-family:Inter,sans-serif;padding:24px;background:#eef2ff;color:#1e293b;">
    <h2 style="margin:0 0 8px;color:#7c3aed;">Frame Two — Summary Card</h2>
    <p style="font-size:14px;line-height:1.6;">Independent isolated browsing context inside Magnus Portal.</p>
    <ul style="font-size:13px;line-height:1.8;">
      <li>Separate DOM tree &amp; window object</li>
      <li>Scoped styles &amp; scripts</li>
      <li>Safe sandboxed rendering</li>
    </ul>
  </body></html>`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <PageHeader title="iFrames" subtitle="Embedded isolated HTML frames with interactive controls." />
        <button
          onClick={() => setFrameKey((k) => k + 1)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 self-start"
        >
          <RefreshCw className="w-4 h-4" /> Reload Frames
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" key={frameKey}>
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
            iframe #1 — Interactive Frame
          </div>
          <iframe title="Frame One" srcDoc={frame1Doc} className="w-full h-64 border-0" />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
            iframe #2 — Summary Frame
          </div>
          <iframe title="Frame Two" srcDoc={frame2Doc} className="w-full h-64 border-0" />
        </div>
      </div>
    </div>
  );
}

