import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useResumeStore } from '../store.js';
import ModernTemplate from './templates/ModernTemplate.jsx';
import ClassicTemplate from './templates/ClassicTemplate.jsx';
import MinimalTemplate from './templates/MinimalTemplate.jsx';

const TEMPLATES = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
};

const SHEET_WIDTH_PX = 794; // 210mm at 96dpi

export default function Preview() {
  const resume = useResumeStore((s) => s.resume);
  const template = useResumeStore((s) => s.template);
  const accent = useResumeStore((s) => s.accentColor);

  const containerRef = useRef(null);
  const innerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [innerHeight, setInnerHeight] = useState(1123);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const compute = () => {
      const available = el.clientWidth - 48;
      setScale(Math.min(1, available / SHEET_WIDTH_PX));
    };

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!innerRef.current) return;
    const ro = new ResizeObserver(() => {
      setInnerHeight(innerRef.current.offsetHeight);
    });
    ro.observe(innerRef.current);
    setInnerHeight(innerRef.current.offsetHeight);
    return () => ro.disconnect();
  }, [resume, template]);

  const Template = TEMPLATES[template] || ModernTemplate;

  return (
    <div
      id="print-area-host"
      ref={containerRef}
      className="thin-scroll relative h-full w-full overflow-auto bg-gray-200 p-6"
    >
      <div
        className="preview-scale-wrap"
        style={{
          width: SHEET_WIDTH_PX * scale,
          height: innerHeight * scale,
          margin: '0 auto',
          position: 'relative',
        }}
      >
        <div
          ref={innerRef}
          className="preview-scale-inner"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: SHEET_WIDTH_PX,
            position: 'absolute',
            top: 0,
            left: 0,
          }}
        >
          <div id="print-area">
            <Template resume={resume} accent={accent} />
          </div>
        </div>
      </div>
    </div>
  );
}
