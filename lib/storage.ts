import { BingoBoard } from "./types"

const STORAGE_KEY = "travel-bingo-board"

export function saveBoard(board: BingoBoard) {
  if (typeof window === "undefined") return

  localStorage.setItem(STORAGE_KEY, JSON.stringify(board))
}

export function loadBoard(): BingoBoard | null {
  if (typeof window === "undefined") return null

  const data = localStorage.getItem(STORAGE_KEY)

  if (!data) return null

  try {
    return JSON.parse(data)
  } catch {
    return null
  }
}

export function clearBoard() {
  if (typeof window === "undefined") return

  localStorage.removeItem(STORAGE_KEY)
}