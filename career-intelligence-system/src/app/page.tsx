import Link from "next/link";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">
        Career Intelligence System
      </h1>
      <p className="mt-3 text-sm text-neutral-600">
        Paste a job description, get fit + gap insights, and export consistently
        formatted CV + cover letter PDFs from locked templates.
      </p>

      <div className="mt-8 grid gap-3">
        <Link
          href="/apply"
          className="rounded-lg border px-4 py-3 hover:bg-neutral-50"
        >
          Analyze a job description (apply flow)
        </Link>
        <Link
          href="/tracker"
          className="rounded-lg border px-4 py-3 hover:bg-neutral-50"
        >
          Open application tracker + dashboard
        </Link>
        <Link
          href="/documents"
          className="rounded-lg border px-4 py-3 hover:bg-neutral-50"
        >
          Open document templates (v1)
        </Link>
        <a
          href="/api/documents/v1/cv"
          className="rounded-lg border px-4 py-3 hover:bg-neutral-50"
        >
          Download CV PDF (example)
        </a>
        <a
          href="/api/documents/v1/cover"
          className="rounded-lg border px-4 py-3 hover:bg-neutral-50"
        >
          Download cover letter PDF (example)
        </a>
      </div>
    </main>
  );
}
