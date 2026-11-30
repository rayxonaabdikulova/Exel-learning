export function SheetLoadingSkeleton() {
  return (
    <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 rounded-xl border border-border bg-muted/30 p-8">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      <p className="text-sm text-muted-foreground">Spreadsheet yuklanmoqda...</p>
    </div>
  );
}
