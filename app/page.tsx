export const dynamic = 'force-dynamic';

export default function HeadlessHomePage() {
  return (
    <main style={{ fontFamily: 'monospace', padding: '2rem', backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#38bdf8' }}>PlayMoreTCG Headless API Server</h1>
      <p style={{ margin: '0.5rem 0' }}><strong>Status:</strong> Online</p>
      <p style={{ margin: '0.5rem 0' }}><strong>Mode:</strong> Headless API</p>
      <p style={{ margin: '0.5rem 0' }}><strong>Endpoints:</strong> <code>/api/*</code></p>
    </main>
  );
}
