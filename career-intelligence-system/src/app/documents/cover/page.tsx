export default function CoverPreviewPage() {
  return (
    <main className="h-[calc(100vh-0px)]">
      <iframe
        title="Cover Letter PDF Preview"
        src="/api/documents/v1/cover"
        className="w-full h-full"
      />
    </main>
  );
}

