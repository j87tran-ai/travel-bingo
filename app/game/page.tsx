"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { BingoBoard as BoardType, BoardThemeId } from "../../lib/types"
import { generateBoard, hasBingo, DEFAULT_BOARD_NAME, DEFAULT_THEME_ID } from "../../lib/bingo"
import { saveBoard, loadBoard } from "../../lib/storage"
import { BOARD_THEMES } from "../../lib/challenges"
import BingoBoard from "../../components/BingoBoard"

function migrateBoard(board: BoardType): BoardType {
  return {
    ...board,
    name: board.name ?? DEFAULT_BOARD_NAME,
    themeId: board.themeId ?? DEFAULT_THEME_ID,
  }
}

export default function GamePage() {
  const [board, setBoard] = useState<BoardType | null>(null)
  const [bingo, setBingo] = useState(false)
  const [shareFeedback, setShareFeedback] = useState<string | null>(null)
  const [isEditingName, setIsEditingName] = useState(false)
  const [showNewBoardModal, setShowNewBoardModal] = useState(false)
  const [newBoardName, setNewBoardName] = useState(DEFAULT_BOARD_NAME)
  const [newBoardThemeId, setNewBoardThemeId] = useState<BoardThemeId>(DEFAULT_THEME_ID)
  const nameInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const existing = loadBoard()
    if (existing) {
      const migrated = migrateBoard(existing)
      setBoard(migrated)
      setBingo(hasBingo(migrated.tiles))
      if (existing !== migrated) saveBoard(migrated)
    } else {
      const newBoard = generateBoard(DEFAULT_THEME_ID, DEFAULT_BOARD_NAME)
      setBoard(newBoard)
      saveBoard(newBoard)
    }
  }, [])

  useEffect(() => {
    if (isEditingName && nameInputRef.current) nameInputRef.current.focus()
  }, [isEditingName])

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

  function openNewBoardModal() {
    setNewBoardName(board?.name ?? DEFAULT_BOARD_NAME)
    setNewBoardThemeId(board?.themeId ?? DEFAULT_THEME_ID)
    setShowNewBoardModal(true)
  }

  function confirmNewBoard() {
    const nextBoard = generateBoard(newBoardThemeId, newBoardName.trim() || DEFAULT_BOARD_NAME)
    setBoard(nextBoard)
    setBingo(false)
    saveBoard(nextBoard)
    setShowNewBoardModal(false)
  }

  function renameBoard(newName: string) {
    if (!board) return
    const trimmed = newName.trim() || DEFAULT_BOARD_NAME
    const updated = { ...board, name: trimmed }
    setBoard(updated)
    saveBoard(updated)
    setIsEditingName(false)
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

  async function shareBingoCard() {
    if (!board) return
    const completedCount = board.tiles.filter((t) => t.completed).length
    const gameUrl =
      typeof window !== "undefined" ? `${window.location.origin}/game` : ""
    const title = board.name || "Travel Bingo"
    const text = bingo
      ? `🎉 I got BINGO on ${title}! ${completedCount}/25 completed. Play too: ${gameUrl}`
      : `I'm playing ${title}! ${completedCount}/25 completed. Play too: ${gameUrl}`

    setShareFeedback(null)
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: board.name ? `My ${board.name}` : "My Travel Bingo Card",
          text,
          url: gameUrl,
        })
        setShareFeedback("Shared!")
      } else {
        await navigator.clipboard.writeText(text)
        setShareFeedback("Copied to clipboard!")
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return
      try {
        await navigator.clipboard.writeText(text)
        setShareFeedback("Copied to clipboard!")
      } catch {
        setShareFeedback("Couldn't share")
      }
    }
    setTimeout(() => setShareFeedback(null), 2500)
  }

  if (!board) return null

  return (
    <main className="min-h-screen flex flex-col items-center p-6 pt-10 pb-12 relative overflow-hidden">
      {/* Nature theme: leaf pattern + gradient orbs + motifs */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.08] dark:opacity-[0.12]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M32 8 C48 20 56 36 32 56 C16 36 24 20 32 8 Z' fill='none' stroke='%23156534' stroke-width='1' stroke-linejoin='round'/%3E%3Cpath d='M32 12 L32 52' fill='none' stroke='%23156534' stroke-width='0.8'/%3E%3C/svg%3E")`,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-72 bg-emerald-100/80 dark:bg-emerald-950/50 rounded-b-[50%] -z-10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-sky-100/70 dark:bg-sky-950/40 rounded-full -z-10 blur-3xl translate-x-1/4 translate-y-1/4" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-amber-50/60 dark:bg-amber-950/30 rounded-full -z-10 blur-3xl -translate-x-1/4" />
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <svg className="absolute top-16 left-10 w-14 h-14 text-emerald-500/50 dark:text-emerald-600/40" viewBox="0 0 40 40" fill="currentColor">
          <path d="M20 4 C28 12 34 22 20 36 C12 22 12 12 20 4 Z" />
        </svg>
        <svg className="absolute top-12 right-24 w-10 h-10 text-emerald-500/40 dark:text-emerald-600/35" viewBox="0 0 40 40" fill="currentColor">
          <path d="M20 4 C28 12 34 22 20 36 C12 22 12 12 20 4 Z" />
        </svg>
        <svg className="absolute top-1/3 left-6 w-8 h-8 text-emerald-500/35 dark:text-emerald-600/30" viewBox="0 0 40 40" fill="currentColor">
          <path d="M20 4 C28 12 34 22 20 36 C12 22 12 12 20 4 Z" />
        </svg>
        <svg className="absolute top-24 right-14 w-24 h-16 text-slate-400/50 dark:text-slate-500/40" viewBox="0 0 48 32" fill="currentColor">
          <path d="M0 32 L12 12 L24 20 L36 8 L48 32 Z" />
        </svg>
        <svg className="absolute top-1/4 right-8 w-16 h-11 text-slate-400/40 dark:text-slate-500/35" viewBox="0 0 48 32" fill="currentColor">
          <path d="M0 32 L12 12 L24 20 L36 8 L48 32 Z" />
        </svg>
        <svg className="absolute bottom-32 left-12 w-12 h-12 text-amber-400/50 dark:text-amber-500/40" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="6" />
          <path d="M12 2 L12 4 M12 20 L12 22 M2 12 L4 12 M20 12 L22 12 M4.2 4.2 L5.6 5.6 M18.4 18.4 L19.8 19.8 M4.2 19.8 L5.6 18.4 M18.4 5.6 L19.8 4.2" stroke="currentColor" strokeWidth="1.2" fill="none" />
        </svg>
        <svg className="absolute top-20 right-1/3 w-8 h-8 text-amber-400/40 dark:text-amber-500/35" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="6" />
          <path d="M12 2 L12 4 M12 20 L12 22 M2 12 L4 12 M20 12 L22 12 M4.2 4.2 L5.6 5.6 M18.4 18.4 L19.8 19.8 M4.2 19.8 L5.6 18.4 M18.4 5.6 L19.8 4.2" stroke="currentColor" strokeWidth="1.2" fill="none" />
        </svg>
        <svg className="absolute bottom-20 right-16 w-16 h-20 text-emerald-600/40 dark:text-emerald-700/50" viewBox="0 0 32 40" fill="currentColor">
          <path d="M16 4 L28 36 L4 36 Z" />
          <rect x="13" y="36" width="6" height="4" />
        </svg>
        <svg className="absolute bottom-40 right-1/4 w-12 h-15 text-emerald-600/35 dark:text-emerald-700/45" viewBox="0 0 32 40" fill="currentColor">
          <path d="M16 4 L28 36 L4 36 Z" />
          <rect x="13" y="36" width="6" height="4" />
        </svg>
        <svg className="absolute bottom-1/3 left-20 w-10 h-12 text-emerald-600/35 dark:text-emerald-700/40" viewBox="0 0 32 40" fill="currentColor">
          <path d="M16 4 L28 36 L4 36 Z" />
          <rect x="13" y="36" width="6" height="4" />
        </svg>
      </div>

      <div className="flex flex-col items-center gap-6 max-w-xl w-full">
        <Link href="/" className="text-sm text-stone-500 dark:text-stone-500 hover:text-stone-700 dark:hover:text-stone-400 transition">
          ← Back
        </Link>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 to-emerald-600 dark:from-emerald-400 dark:to-emerald-200">
            Travel
          </span>{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-emerald-500 to-teal-600 dark:from-sky-400 dark:via-emerald-400 dark:to-teal-400">
            Bingo
          </span>
        </h1>

        {/* Editable board name + theme badge */}
        <div className="flex flex-col items-center gap-1">
          {isEditingName ? (
            <input
              ref={nameInputRef}
              type="text"
              value={board.name}
              onChange={(e) => setBoard((b) => (b ? { ...b, name: e.target.value } : b))}
              onBlur={() => renameBoard(board.name)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.currentTarget.blur()
                }
              }}
              className="text-lg font-semibold text-stone-700 dark:text-stone-200 bg-white/80 dark:bg-stone-800/80 border-2 border-emerald-400 dark:border-emerald-500 rounded-lg px-3 py-1.5 text-center min-w-[12rem] focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsEditingName(true)}
              className="text-lg font-semibold text-stone-700 dark:text-stone-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition underline-offset-2 hover:underline"
            >
              {board.name}
            </button>
          )}
          <span className="text-xs text-stone-500 dark:text-stone-400">
            {BOARD_THEMES.find((t) => t.id === board.themeId)?.label ?? board.themeId}
          </span>
        </div>

        {bingo && (
          <div className="w-full max-w-md rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-emerald-600 dark:to-teal-600 text-white text-center py-4 px-6 font-semibold text-lg shadow-lg shadow-emerald-500/25">
            🎉 BINGO! 🎉
          </div>
        )}

        <BingoBoard board={board} onTileClick={toggleTile} />

        <div className="flex flex-col items-center gap-3">
          <div className="flex gap-3 justify-center flex-wrap">
            <button
              onClick={resetBoard}
              className="px-5 py-2.5 rounded-xl font-medium bg-stone-200 dark:bg-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-300 dark:hover:bg-stone-600 transition"
            >
              Reset
            </button>
            <button
              onClick={openNewBoardModal}
              className="px-6 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 dark:from-emerald-500 dark:to-teal-500 dark:hover:from-emerald-600 dark:hover:to-teal-600 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition"
              style={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
            >
              New Board
            </button>
            <button
              onClick={shareBingoCard}
              className="px-6 py-2.5 rounded-xl font-medium bg-white dark:bg-stone-800 text-emerald-700 dark:text-emerald-300 border-2 border-emerald-500/60 dark:border-emerald-500/50 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition inline-flex items-center gap-2"
              style={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
            >
              Share my bingo card
            </button>
          </div>
          {shareFeedback && (
            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
              {shareFeedback}
            </p>
          )}
        </div>
      </div>

      {/* New Board modal */}
      {showNewBoardModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={() => setShowNewBoardModal(false)}
        >
          <div
            className="bg-white dark:bg-stone-800 rounded-2xl shadow-xl max-w-sm w-full p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-stone-800 dark:text-stone-100">
              New board
            </h2>
            <div>
              <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-1">
                Board name
              </label>
              <input
                type="text"
                value={newBoardName}
                onChange={(e) => setNewBoardName(e.target.value)}
                placeholder={DEFAULT_BOARD_NAME}
                className="w-full px-4 py-2 rounded-xl border-2 border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-1">
                Theme
              </label>
              <select
                value={newBoardThemeId}
                onChange={(e) => setNewBoardThemeId(e.target.value as BoardThemeId)}
                className="w-full px-4 py-2 rounded-xl border-2 border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-100 focus:outline-none focus:border-emerald-500"
              >
                {BOARD_THEMES.map((theme) => (
                  <option key={theme.id} value={theme.id}>
                    {theme.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                {BOARD_THEMES.find((t) => t.id === newBoardThemeId)?.description}
              </p>
            </div>
            <div className="flex gap-2 mt-2">
              <button
                type="button"
                onClick={() => setShowNewBoardModal(false)}
                className="flex-1 py-2.5 rounded-xl font-medium bg-stone-200 dark:bg-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-300 dark:hover:bg-stone-600 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmNewBoard}
                className="flex-1 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 transition"
                style={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}