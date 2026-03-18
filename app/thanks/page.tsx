export default function ThanksPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5f7] px-6 text-center">
      <div className="max-w-2xl rounded-[40px] bg-white px-8 py-16 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6e6e73]">
          Etervo
        </p>
        <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em]">
          You’re in.
        </h1>
        <p className="mt-6 text-lg leading-8 text-[#424245]">
          Thanks for joining early access. We’ll let you know when the first
          version is ready.
        </p>
      </div>
    </main>
  );
}