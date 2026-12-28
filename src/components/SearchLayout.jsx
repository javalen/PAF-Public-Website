import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import SearchMetadata from './SearchMetadata';

export default function SearchLayout() {
  return <><SearchMetadata /><Suspense fallback={<main aria-busy="true" className="resource-content">Loading Predictaf…</main>}><Outlet /></Suspense></>;
}
