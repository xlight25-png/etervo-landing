export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] text-[#111111]">
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 pb-24 pt-24 text-center md:px-10 md:pt-32">
        <p className="mb-6 text-sm font-medium tracking-[0.2em] text-[#6e6e73] uppercase">
          Etervo
        </p>

        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl md:text-7xl">
          Let your children talk to you in the future.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#424245] sm:text-xl">
          Record your voice, memories, and life advice. Create an AI version of
          yourself your family can talk to — long after today.
        </p>

        <div className="mt-10 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="h-14 flex-1 rounded-full border border-[#d2d2d7] bg-white px-6 text-base outline-none transition focus:border-black"
          />
          <button className="h-14 rounded-full bg-black px-8 text-base font-medium text-white transition hover:opacity-90">
            Join early access
          </button>
        </div>

        <p className="mt-4 text-sm text-[#6e6e73]">
          We’re testing early interest. No spam.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-10 md:grid-cols-3 md:px-10">
        <div className="rounded-[32px] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
          <p className="text-sm font-medium text-[#6e6e73]">Step 1</p>
          <h3 className="mt-3 text-2xl font-semibold">Record your voice</h3>
          <p className="mt-4 text-base leading-7 text-[#424245]">
            Capture the tone, warmth, and presence your family knows.
          </p>
        </div>

        <div className="rounded-[32px] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
          <p className="text-sm font-medium text-[#6e6e73]">Step 2</p>
          <h3 className="mt-3 text-2xl font-semibold">Share your memories</h3>
          <p className="mt-4 text-base leading-7 text-[#424245]">
            Tell your stories, beliefs, lessons, and the way you see life.
          </p>
        </div>

        <div className="rounded-[32px] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
          <p className="text-sm font-medium text-[#6e6e73]">Step 3</p>
          <h3 className="mt-3 text-2xl font-semibold">Be there later</h3>
          <p className="mt-4 text-base leading-7 text-[#424245]">
            Let future generations hear your thoughts in your own voice.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center md:px-10">
        <div className="rounded-[40px] bg-white px-8 py-16 shadow-[0_10px_30px_rgba(0,0,0,0.04)] md:px-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6e6e73]">
            Imagine this
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl md:text-5xl">
            “Dad, what should I do?”
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#424245]">
            And instead of silence, your child hears your voice answer.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24 text-center md:px-10">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          A memory that can speak.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#424245]">
          We are building a new way to preserve voice, personality, and life
          wisdom for the people you love most.
        </p>

        <form
  action="https://formspree.io/f/mdawynka"
  method="POST"
  className="mt-10 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
>
  <input
    type="email"
    name="email"
    required
    placeholder="Enter your email"
    className="h-14 flex-1 rounded-full border border-[#d2d2d7] bg-white px-6 text-base outline-none transition focus:border-black"
  />
  <input type="hidden" name="source" value="landing-main" />
<input type="hidden" name="lang" value="en" />
  <button className="h-14 rounded-full bg-black px-8 text-base font-medium text-white transition hover:opacity-90">
    Join early access
  </button>
</form>
      </section>
    </main>
  );
}