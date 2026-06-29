'use client';
import { openCallback } from '@/lib/callback';

export default function CallbackButton({ className = 'btn btn-ghost', children = 'Request a Callback' }) {
  return (
    <button type="button" className={className} onClick={openCallback}>
      {children}
    </button>
  );
}
