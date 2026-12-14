
import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <div className="detail-header">
        <span className="detail-label">404 Error</span>
        <h1>Page not found</h1>
        <p>
          Sorry, we couldn't find the page or item you requested.
          It may have been moved or doesn't exist.
        </p>

        <Link href="/" className="button">
          Return to MatchPoint
        </Link>
      </div>
    </main>
  );
}
