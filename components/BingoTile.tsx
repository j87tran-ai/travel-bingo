import { BingoTile as TileType } from "../lib/types"

type Props = {
  tile: TileType
  onClick: () => void
}

export default function BingoTile({ tile, onClick }: Props) {
  const completedStyle = tile.completed
    ? "bg-green-500 text-white"
    : "bg-white"

  const freeStyle = tile.isFree ? "border-yellow-400 bg-yellow-100" : ""

  return (
    <button
      onClick={onClick}
      className={`aspect-square border rounded-lg p-2 text-xs sm:text-sm flex items-center justify-center text-center transition hover:bg-green-100 ${completedStyle} ${freeStyle}`}
    >
      {tile.label}
    </button>
  )
}