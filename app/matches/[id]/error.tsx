
"use client";

export default function MatchError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <div className="panel">
        <span className="detail-label">Error</span>
        <h1>Something went wrong</h1>
        <p>
          We couldn't load this match. Please try again.
        </p>

        <button onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
