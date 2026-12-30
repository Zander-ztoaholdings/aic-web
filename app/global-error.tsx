'use client';

export default function GlobalError({

  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          textAlign: 'center',
          backgroundColor: '#000',
        }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 400, marginBottom: '16px', color: '#fff' }}>
            Something went wrong
          </h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.75)', marginBottom: '32px' }}>
            A critical error occurred. Please try refreshing the page.
          </p>
          <button
            onClick={reset}
            style={{
              padding: '12px 16px',
              backgroundColor: '#c9920a',
              color: '#0a1628',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '15px',
              fontWeight: 500,
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
