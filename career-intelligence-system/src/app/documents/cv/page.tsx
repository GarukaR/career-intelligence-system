export default function CvPreviewPage() {
  return (
    <main className="h-[calc(100vh-0px)]">
      <iframe
        title="CV PDF Preview"
        src="/api/documents/v1/cv"
        className="w-full h-full"
      />
    </main>
  );
}

