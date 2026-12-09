export function PageHeader({ title }: { title: string }) {
  return (
    <header className="mb-6">
      <h1 className="text-[26px] font-semibold leading-tight md:text-[32px]">{title}</h1>
      <span aria-hidden className="bar-grow mt-3 block h-1 w-9 rounded-[3px] bg-accent" />
    </header>
  );
}
