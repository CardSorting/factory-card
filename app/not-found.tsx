export default function NotFound() {
  return (
    <main style={{ fontFamily: 'monospace', padding: '2rem', backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#f87171' }}>404 - Endpoint Not Found</h1>
      <p>The requested route does not exist on this Headless API server.</p>
    </main>
  );
}