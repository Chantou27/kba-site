export function Logo() {
  return (
    <span className="flex items-center gap-2 font-extrabold tracking-tight">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet via-magenta to-bordeaux text-xs text-white">
        KBA
      </span>
      <span className="leading-none">
        <span className="block text-sm">KBA Designs</span>
        <span className="block text-[10px] font-medium text-muted">& Prints</span>
      </span>
    </span>
  );
}