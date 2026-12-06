import React from 'react';

export function Denied() {
  return (
    <main className="content">
      <h1>Access denied</h1>
      <p>You do not have permission to view this page.</p>
    </main>
  );
}

export function NotFound() {
  return (
    <main className="content">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
    </main>
  );
}
