"use client"

import { useEffect, useState } from "react"
import { BingoBoard as BoardType } from "../../lib/types"
import { generateBoard, hasBingo } from "../../lib/bingo"
import { saveBoard, loadBoard, clearBoard } from "../../lib/storage"
import BingoBoard from "../../components/BingoBoard"

export default function GamePage() {
  const [board, setBoard] = useState<BoardType | null>(null)
  const [bingo, setBingo] = useState(false)

  useEffect(() => {
    const existing = loadBoard()

    if (existing) {
      setBoard(existing)
      setBingo(hasBingo(existing.tiles))
    } else {
      const newBoard = generateBoard()
      setBoard(newBoard)
      saveBoard(newBoard)
    }
  }, [])

  function toggleTile(id: string) {
    if (!board) return

    const updatedTiles = board.tiles.map((tile) => {
      if (tile.id === id && !tile.isFree) {
        return { ...tile, completed: !tile.completed }
      }
      return tile
    })

    const updatedBoard = { ...board, tiles: updatedTiles }

    setBoard(updatedBoard)
    saveBoard(updatedBoard)
    setBingo(hasBingo(updatedTiles))
  }

  function newBoard() {
    const board = generateBoard()
    setBoard(board)
    setBingo(false)
    saveBoard(board)
  }

  function resetBoard() {
    if (!board) return

    const resetTiles = board.tiles.map((tile) =>
      tile.isFree ? tile : { ...tile, completed: false }
    )

    const updatedBoard = { ...board, tiles: resetTiles }

    setBoard(updatedBoard)
    setBingo(false)
    saveBoard(updatedBoard)
  }

  if (!board) return null

  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">Travel Bingo</h1>

      {bingo && (
        <div className="bg-green-500 text-white text-center p-3 rounded mb-4">
          🎉 BINGO! 🎉
        </div>
      )}

      <BingoBoard board={board} onTileClick={toggleTile} />

      <div className="flex gap-3 justify-center mt-6">
        <button
          onClick={resetBoard}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          Reset
        </button>

        <button
          onClick={newBoard}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          New Board
        </button>
      </div>
    </main>
  )
}