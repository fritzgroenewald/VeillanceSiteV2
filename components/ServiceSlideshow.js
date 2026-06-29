'use client';
import { useEffect, useRef, useState } from 'react';

export default function ServiceSlideshow({ images }) {
  const [i, setI] = useState(0);
  const timer = useRef(null);
  const stop = () => { if (timer.current) { clearInterval(timer.current); timer.current = null; } };
  const start = () => {
    stop();
    if (images.length > 1) timer.current = setInterval(() => setI((x) => (x + 1) % images.length), 2000);
  };
  useEffect(() => { start(); return stop; }, []);
  return (
    <div className="svc-media" onMouseEnter={stop} onMouseLeave={start}>
      {images.map((src, idx) => (
        <div key={idx} className={'ss-slide' + (idx === i ? ' active' : '')} style={{ backgroundImage: `url('${src}')` }}></div>
      ))}
    </div>
  );
}
