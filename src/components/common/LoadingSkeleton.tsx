export function InvitationSkeleton() {
  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl space-y-6 animate-pulse text-center">
        <div className="mx-auto h-4 w-32 rounded-full bg-stone-200/80" />
        <div className="mx-auto h-12 w-3/4 rounded-xl bg-stone-200/80" />
        <div className="mx-auto h-4 w-48 rounded-full bg-stone-200/80" />
        <div className="mx-auto h-80 w-full rounded-3xl bg-stone-200/70" />
        <div className="grid grid-cols-5 gap-3 pt-4">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="h-20 rounded-2xl bg-stone-200/70" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminTableSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {[1, 2, 3, 4].map((row) => (
        <div
          key={row}
          className="h-16 w-full rounded-xl bg-stone-100 border border-stone-200/60"
        />
      ))}
    </div>
  );
}
