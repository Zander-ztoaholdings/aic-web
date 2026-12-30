'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Tag from '@/app/components/Tag';
import '@/app/components/page.css';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled error:', error);
  }, [error]);

  return (
    <div className="aic-page inner">
      <section className="opening short">
        <div className="say">
          <Tag>Error</Tag>
          <div>
            <h1>Something went wrong</h1>
            <div>
              <p>
                An unexpected error occurred on this page. Try again, and if it keeps happening,{" "}
                <Link href="/contact">let us know</Link>.
              </p>
              <div className="buttons">
                <button type="button" onClick={reset} className="button gold">Try again</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="paper" />
    </div>
  );
}
