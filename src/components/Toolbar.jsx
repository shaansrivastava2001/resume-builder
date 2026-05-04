import React, { useEffect, useRef, useState } from 'react';
import { Download, Palette, FileText, Trash2, Upload, Save, LayoutTemplate } from 'lucide-react';
import { useResumeStore } from '../store.js';

const TEMPLATES = [
  { id: 'modern', name: 'Modern' },
  { id: 'classic', name: 'Classic' },
  { id: 'minimal', name: 'Minimal' },
];

const ACCENT_COLORS = [
  '#2a55d8',
  '#0f766e',
  '#7c3aed',
  '#b91c1c',
  '#c2410c',
  '#0e7490',
  '#111827',
];

export default function Toolbar() {
  const template = useResumeStore((s) => s.template);
  const setTemplate = useResumeStore((s) => s.setTemplate);
  const accent = useResumeStore((s) => s.accentColor);
  const setAccent = useResumeStore((s) => s.setAccentColor);
  const loadSample = useResumeStore((s) => s.loadSample);
  const clearAll = useResumeStore((s) => s.clearAll);
  const importJSON = useResumeStore((s) => s.importJSON);
  const resume = useResumeStore((s) => s.resume);

  const [showColors, setShowColors] = useState(false);
  const [toast, setToast] = useState(null);
  const fileRef = useRef(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    const fileName = `${(resume.personal.fullName || 'resume').replace(/\s+/g, '_')}.json`;
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    setToast({ type: 'success', message: `Saved ${fileName}` });
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        importJSON(parsed);
        setToast({ type: 'success', message: `Loaded ${file.name}` });
      } catch {
        setToast({
          type: 'error',
          message: 'That file does not look like a valid resume JSON.',
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const triggerLoad = () => {
    const input = fileRef.current;
    if (!input) return;
    // .click() must run inside the user gesture; no setTimeout wrappers.
    input.click();
  };

  const handleClear = () => {
    if (confirm('This will clear all your resume content. Continue?')) {
      clearAll();
    }
  };

  return (
    <header className="no-print flex items-center justify-between border-b border-gray-200 bg-white px-5 py-3">
      <div className="flex items-center gap-2">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-md text-white"
          style={{ backgroundColor: accent }}
        >
          <FileText className="h-4 w-4" />
        </div>
        <div className="leading-tight">
          <h1 className="text-sm font-semibold text-gray-900">Resume Builder</h1>
          <p className="text-[11px] text-gray-500">Professional resumes in minutes</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* Template picker */}
        <div className="hidden items-center gap-1 rounded-md border border-gray-200 bg-gray-50 p-1 sm:flex">
          <LayoutTemplate className="ml-1 h-4 w-4 text-gray-500" />
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => setTemplate(t.id)}
              className={`rounded px-2.5 py-1 text-xs font-medium ${
                template === t.id
                  ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* Color picker */}
        <div className="relative">
          <button
            onClick={() => setShowColors((v) => !v)}
            className="flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            <Palette className="h-4 w-4" />
            <span className="hidden sm:inline">Color</span>
            <span
              className="h-3 w-3 rounded-full ring-1 ring-gray-300"
              style={{ backgroundColor: accent }}
            />
          </button>
          {showColors && (
            <div
              className="absolute right-0 z-10 mt-2 grid w-40 grid-cols-4 gap-2 rounded-md border border-gray-200 bg-white p-3 shadow-lg"
              onMouseLeave={() => setShowColors(false)}
            >
              {ACCENT_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setAccent(c);
                    setShowColors(false);
                  }}
                  className={`h-6 w-6 rounded-full ring-2 ring-offset-1 ${
                    accent === c ? 'ring-gray-900' : 'ring-transparent hover:ring-gray-300'
                  }`}
                  style={{ backgroundColor: c }}
                  title={c}
                />
              ))}
            </div>
          )}
        </div>

        {/* Sample / Clear */}
        <button
          onClick={loadSample}
          className="hidden items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 md:flex"
          title="Replace your content with a sample resume"
        >
          <FileText className="h-4 w-4" />
          Sample
        </button>
        <button
          onClick={handleClear}
          className="hidden items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 md:flex"
        >
          <Trash2 className="h-4 w-4" />
          Clear
        </button>

        {/* Save / Load JSON */}
        <button
          onClick={handleExport}
          className="hidden items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 md:flex"
          title="Download your resume data as a JSON file (back up or move between devices)"
        >
          <Save className="h-4 w-4" />
          Save JSON
        </button>
        <button
          onClick={triggerLoad}
          className="hidden items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 md:flex"
          title="Restore a resume from a JSON file you previously saved"
        >
          <Upload className="h-4 w-4" />
          Load JSON
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImport}
          aria-hidden="true"
          tabIndex={-1}
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: 'hidden',
            clip: 'rect(0,0,0,0)',
            whiteSpace: 'nowrap',
            border: 0,
          }}
        />

        {/* Download PDF */}
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 rounded-md bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
        >
          <Download className="h-4 w-4" />
          Download PDF
        </button>
      </div>

      {toast && (
        <div
          role="status"
          className={`pointer-events-none fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-md px-4 py-2 text-sm font-medium shadow-lg ${
            toast.type === 'error'
              ? 'bg-red-600 text-white'
              : 'bg-gray-900 text-white'
          }`}
        >
          {toast.message}
        </div>
      )}
    </header>
  );
}
