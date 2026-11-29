'use client'

import { useCallback, useEffect, useRef } from 'react'
import {
  BookshelfField,
  SHELF_COLORS,
  SHELF_SETTLED,
  type ShelfBook,
} from '@/lib/ascii/bookshelf'
import { cn } from '@/lib/utils'
import { AsciiCanvas } from './ascii-canvas'

const GLOWS = ['blur-[3px] opacity-50', 'blur-[12px] opacity-30'] as const

interface BookshelfArtProps {
  label: string
  books: readonly ShelfBook[]
  /** A study focused from outside (its tab has keyboard focus), or `null`. */
  focus: number | null
  /** The study lying open below the shelf; its book is off the shelf. */
  selected: number | null
  /** The study under the pointer changed. */
  onHover?: (index: number | null) => void
  /** A study's book was clicked or tapped. */
  onSelect: (index: number) => void
  className?: string
}

/**
 * The studies as books on a shelf (see `@/lib/ascii/bookshelf`). Works like
 * `OrbitArt`: the canvas feeds the pointer to the field, which works out
 * which book is under it, and this wrapper turns that into a pointer
 * cursor, a hover callback and a click.
 */
export function BookshelfArt({
  label,
  books,
  focus,
  selected,
  onHover,
  onSelect,
  className,
}: BookshelfArtProps) {
  const fieldRef = useRef<BookshelfField | null>(null)
  const focusRef = useRef(focus)
  focusRef.current = focus
  const selectedRef = useRef(selected)
  selectedRef.current = selected
  const hoverRef = useRef<number | null>(null)
  const boxRef = useRef<HTMLDivElement>(null)

  const createField = useCallback(
    (cols: number, rows: number) => {
      const field = new BookshelfField(cols, rows, books)
      field.focus(focusRef.current)
      field.select(selectedRef.current)
      fieldRef.current = field
      return field
    },
    [books],
  )

  useEffect(() => {
    fieldRef.current?.focus(focus)
  }, [focus])

  useEffect(() => {
    fieldRef.current?.select(selected)
  }, [selected])

  // Runs after the canvas has handed the pointer to the field (bubbling).
  const syncHover = () => {
    const hovered = fieldRef.current?.hovered ?? null
    if (boxRef.current) {
      boxRef.current.style.cursor = hovered === null ? '' : 'pointer'
    }
    if (hovered !== hoverRef.current) {
      hoverRef.current = hovered
      onHover?.(hovered)
    }
  }

  return (
    <div
      ref={boxRef}
      onPointerMove={syncHover}
      onPointerDown={syncHover}
      onPointerLeave={syncHover}
      onClick={() => {
        const hovered = fieldRef.current?.hovered
        if (hovered !== null && hovered !== undefined) onSelect(hovered)
      }}
      className={cn('relative', className)}
    >
      <AsciiCanvas
        label={label}
        createField={createField}
        colors={SHELF_COLORS}
        fps={24}
        fontPx={10}
        trail={0.3}
        stillAt={SHELF_SETTLED}
        glows={GLOWS}
      />
    </div>
  )
}
