"use client";

import { useEffect } from 'react';
import { captureAttribution } from '@/lib/attribution';

/** Captures first-touch attribution on first page load of the session. */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
