import Link from "next/link";

export default function DocumentsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold">Documents</h1>
      <p className="mt-2 text-sm text-neutral-600">
        Template v1 (minimal, ATS-safe). These endpoints render deterministic
        HTML/CSS and export PDFs via server-side Chromium.
      </p>

      <div className="mt-6 grid gap-3">
        <Link
          className="rounded-lg border px-4 py-3 hover:bg-neutral-50"
          href="/documents/cv"
        >
          CV preview
        </Link>
        <Link
          className="rounded-lg border px-4 py-3 hover:bg-neutral-50"
          href="/documents/cover"
        >
          Cover letter preview
        </Link>
      </div>
    </main>
  );
}

