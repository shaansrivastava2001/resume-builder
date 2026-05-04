import React, { useState } from 'react';
import Toolbar from './components/Toolbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Preview from './components/Preview.jsx';

export default function App() {
  const [mobileView, setMobileView] = useState('edit'); // 'edit' | 'preview'

  return (
    <div className="flex h-screen flex-col bg-gray-100">
      <Toolbar />

      {/* Mobile tab switcher */}
      <div className="no-print flex border-b border-gray-200 bg-white lg:hidden">
        <button
          onClick={() => setMobileView('edit')}
          className={`flex-1 py-2 text-sm font-medium ${
            mobileView === 'edit'
              ? 'border-b-2 border-brand-600 text-brand-700'
              : 'text-gray-500'
          }`}
        >
          Edit
        </button>
        <button
          onClick={() => setMobileView('preview')}
          className={`flex-1 py-2 text-sm font-medium ${
            mobileView === 'preview'
              ? 'border-b-2 border-brand-600 text-brand-700'
              : 'text-gray-500'
          }`}
        >
          Preview
        </button>
      </div>

      <div className="grid flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[420px_1fr]">
        <div
          className={`no-print h-full overflow-hidden border-r border-gray-200 ${
            mobileView === 'edit' ? 'block' : 'hidden'
          } lg:block`}
        >
          <Sidebar />
        </div>
        <div
          className={`h-full overflow-hidden ${
            mobileView === 'preview' ? 'block' : 'hidden'
          } lg:block`}
        >
          <Preview />
        </div>
      </div>
    </div>
  );
}
