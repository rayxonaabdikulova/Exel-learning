"use client";

import { cellAddressToA1 } from "@/lib/learning/cell-address";
import { CellAddress, LessonMockSheet } from "@/types/lesson";
import { cn } from "@/lib/utils";

type SheetMatrixPreviewProps = {
  mockSheet: LessonMockSheet;
  targetCell?: CellAddress;
  highlightLabel?: string;
};

export function SheetMatrixPreview({
  mockSheet,
  targetCell,
  highlightLabel = "Bu yerga formula",
}: SheetMatrixPreviewProps) {
  const matrix = mockSheet.matrix;
  const targetA1 = targetCell ? cellAddressToA1(targetCell) : null;

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-white dark:bg-zinc-950">
      <table className="w-full min-w-[280px] border-collapse text-sm">
        <tbody>
          {matrix.map((row, rowIndex) => (
            <tr key={`row-${rowIndex}`}>
              <td className="w-10 border border-border bg-muted/50 px-2 py-1.5 text-center text-xs font-medium text-muted-foreground">
                {rowIndex + 1}
              </td>
              {row.map((cell, colIndex) => {
                const isTarget =
                  targetCell?.row === rowIndex && targetCell?.col === colIndex;
                const colLetter = String.fromCharCode(65 + colIndex);

                return (
                  <td
                    key={`${rowIndex}-${colIndex}`}
                    className={cn(
                      "min-w-[72px] border border-border px-3 py-1.5 text-center",
                      isTarget &&
                        "bg-amber-100 font-semibold ring-2 ring-amber-500 ring-inset dark:bg-amber-950/50",
                    )}
                  >
                    <span className="block text-[10px] text-muted-foreground">
                      {colLetter}
                      {rowIndex + 1}
                    </span>
                    <span className="block">
                      {cell === null || cell === "" ? (
                        <span className="text-muted-foreground">—</span>
                      ) : (
                        cell
                      )}
                    </span>
                    {isTarget ? (
                      <span className="mt-1 block text-[10px] font-medium text-amber-800 dark:text-amber-200">
                        {highlightLabel}
                      </span>
                    ) : null}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {targetA1 ? (
        <p className="border-t border-border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
          Sariq katak: <strong className="text-foreground">{targetA1}</strong> — formulani shu
          yerga yozasiz.
        </p>
      ) : null}
    </div>
  );
}
