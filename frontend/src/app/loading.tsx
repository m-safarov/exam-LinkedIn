// OWNER: SHARED — Ҳолати loading барои ҳамаи саҳифаҳо: Next онро худаш нишон медиҳад, то page.tsx маълумотро гирад.

export default function Loading() {
  return (
    <div role="status" className="flex min-h-[44vh] flex-col items-center justify-center gap-4">
      <img src="/linkedin-logo.svg" alt="LinkedIn" className="w-28" />
      <div className="h-1 w-36 overflow-hidden rounded-full bg-blue-100" aria-hidden="true">
        <div className="h-full w-1/3 rounded-full bg-[#0a66c2] motion-safe:animate-[enter_900ms_ease-in-out_infinite_alternate] [--tw-enter-translate-x:200%] motion-reduce:w-full" />
      </div>
      <p className="text-sm text-black/60">Loading...</p>
    </div>
  );
}
