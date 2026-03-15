import { BingoTile as TileType } from "../lib/types"

type Props = {
  tile: TileType
  onClick: () => void
}

export default function BingoTile({ tile, onClick }: Props) {
  const base =
    "w-full h-full min-w-0 min-h-0 rounded-xl p-1.5 text-[10px] leading-tight flex items-center justify-center text-center transition font-medium border-2 break-words"

  const completedStyle = tile.completed
    ? "bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700 text-white border-emerald-400/50 shadow-md"
    : "bg-white dark:bg-stone-800/90 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-600 hover:border-emerald-300 dark:hover:border-emerald-600 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30"

  const freeStyle = tile.isFree
    ? "border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100 cursor-default"
    : "cursor-pointer"

  return (
    <button
      onClick={onClick}
      className={`${base} ${completedStyle} ${freeStyle}`}
      disabled={tile.isFree}
    >
      {tile.label}
    </button>
  )
}