import { CellAddress } from "@/types/lesson";

export function cellAddressToA1({ row, col }: CellAddress): string {
  let column = "";
  let index = col;

  while (index >= 0) {
    column = String.fromCharCode((index % 26) + 65) + column;
    index = Math.floor(index / 26) - 1;
  }

  return `${column}${row + 1}`;
}
