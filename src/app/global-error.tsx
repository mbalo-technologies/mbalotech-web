"use client";

/** Last resort when the root layout itself fails, so it relies on nothing else. */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en-ZA">
      <body
        style={{
          background: "#0b1220",
          color: "#f8fafc",
          fontFamily: "system-ui, sans-serif",
          margin: 0,
          padding: "20vh 2rem",
        }}
      >
        <title>Error | Mbalo Technologies</title>
        <h1>The site could not be loaded.</h1>
        <p>Something failed on our side. Try again in a moment.</p>
        <button
          type="button"
          onClick={reset}
          style={{
            background: "#007f77",
            border: 0,
            color: "#ffffff",
            cursor: "pointer",
            font: "inherit",
            marginTop: "1rem",
            padding: "0.875rem 1.5rem",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
