export function PageHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-neon text-balance text-3xl font-bold uppercase tracking-wide md:text-4xl">{title}</h1>
      {subtitle && <p className="text-pretty leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}

export function PageContainer({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex max-w-7xl flex-col gap-6 px-3 py-6 md:px-6 md:py-8">{children}</div>;
}
