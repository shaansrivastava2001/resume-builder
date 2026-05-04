import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

export function Section({ title, icon: Icon, defaultOpen = true, children, tip }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-2">
          {Icon && <Icon className="h-4 w-4 text-brand-600" />}
          <span className="text-sm font-semibold text-gray-900">{title}</span>
        </div>
        {open ? (
          <ChevronDown className="h-4 w-4 text-gray-500" />
        ) : (
          <ChevronRight className="h-4 w-4 text-gray-500" />
        )}
      </button>
      {open && (
        <div className="space-y-4 border-t border-gray-100 px-4 py-4">
          {tip && (
            <p className="rounded-md bg-brand-50 px-3 py-2 text-xs text-brand-700">
              <span className="font-semibold">Tip:</span> {tip}
            </p>
          )}
          {children}
        </div>
      )}
    </section>
  );
}

export function ItemCard({ title, onRemove, onMoveUp, onMoveDown, children }) {
  return (
    <div className="rounded-md border border-gray-200 bg-gray-50 p-3">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">{title}</span>
        <div className="flex items-center gap-1">
          {onMoveUp && (
            <button
              type="button"
              onClick={onMoveUp}
              className="rounded px-2 py-1 text-xs text-gray-500 hover:bg-gray-200"
              title="Move up"
            >
              ↑
            </button>
          )}
          {onMoveDown && (
            <button
              type="button"
              onClick={onMoveDown}
              className="rounded px-2 py-1 text-xs text-gray-500 hover:bg-gray-200"
              title="Move down"
            >
              ↓
            </button>
          )}
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="rounded px-2 py-1 text-xs text-red-600 hover:bg-red-50"
            >
              Remove
            </button>
          )}
        </div>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function AddButton({ onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-md border-2 border-dashed border-gray-300 px-3 py-2 text-sm font-medium text-gray-600 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700"
    >
      + {label}
    </button>
  );
}
