import { useEffect, useState } from 'react'
import { points, uprightFace } from '../lib/iso'
import { INK, PROGRAMS, WORD, type Line } from '../lib/programs'

/** Colours of a solid: top, left side, right side. */
type Shades = [string, string, string]

const WOOD: Shades = ['#c08f5f', '#936a43', '#7a5634']
const DARK: Shades = ['#5b5650', '#45413c', '#36332f']
const BLACK: Shades = ['#34312d', '#1f1d1a', '#171513']
const KEYS: Shades = ['#e9e4de', '#b9b3ac', '#a29c95']
const HOODIE: Shades = ['#ff8a35', '#ee6a10', '#c9540a']
const JEANS: Shades = ['#56779c', '#40597a', '#344a66']
const SKIN: Shades = ['#e5b084', '#cf976a', '#dca679']
const HAIR: Shades = ['#4a3426', '#33231a', '#3d2b20']
const SHOES: Shades = ['#f4f0eb', '#cfcac4', '#b8b3ad']

/** A solid box. Position and size are in floor units. */
function Box({
  at: [x, y, z],
  size: [w, d, h],
  shades: [top, left, right],
}: {
  at: [number, number, number]
  size: [number, number, number]
  shades: Shades
}) {
  const X = x + w
  const Y = y + d
  const Z = z + h
  return (
    <>
      <polygon points={points([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z])} fill={left} />
      <polygon points={points([X, y, Z], [X, Y, Z], [X, Y, z], [X, y, z])} fill={right} />
      <polygon points={points([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} fill={top} />
    </>
  )
}

const length = (lines: Line[]) => lines.flat().reduce((n, [text]) => n + text.length, 0)
const KEY_MS = 42
/** How long the finished code stays before the next language. */
const HOLD_MS = 1600

/** Types a program letter by letter, then calls `onTyped`. `full` shows it finished. */
function Code({
  lines,
  typing,
  full,
  onTyped,
}: {
  lines: Line[]
  typing: boolean
  full: boolean
  onTyped: () => void
}) {
  const total = length(lines)
  const [typed, setTyped] = useState(full ? total : 0)

  useEffect(() => {
    if (!typing) return
    const timer = window.setTimeout(
      () => (typed < total ? setTyped(typed + 1) : onTyped()),
      typed < total ? KEY_MS : HOLD_MS,
    )
    return () => window.clearTimeout(timer)
  }, [typing, typed, total, onTyped])

  return lines.map((line, row) => {
    let left = typed - length(lines.slice(0, row))
    return (
      <text
        key={row}
        x={8}
        y={28 + row * 13}
        fontSize={10.5}
        fontFamily="var(--font-mono)"
        xmlSpace="preserve"
      >
        {line.map(([text, colour], i) => {
          const shown = text.slice(0, Math.max(0, left))
          const here = left > 0 && left <= text.length
          left -= text.length
          return (
            <tspan key={i} fill={colour}>
              {shown}
              {here && !full && <tspan fill={WORD}>▏</tspan>}
            </tspan>
          )
        })}
      </text>
    )
  })
}

const SCREEN = { w: 214, h: 99 }

/** One arm, from the shoulder to the hand on the keyboard. */
function Arm({ x, typing, delay }: { x: number; typing: boolean; delay: string }) {
  return (
    <>
      <g style={typing ? { animation: `tap 260ms ease-in-out ${delay} infinite` } : undefined}>
        <Box at={[x + 1, 58, 56]} size={[8, 9, 6]} shades={SKIN} />
        <Box at={[x, 67, 55]} size={[10, 36, 9]} shades={HOODIE} />
      </g>
      <Box at={[x, 100, 55]} size={[10, 17, 27]} shades={HOODIE} />
    </>
  )
}

/**
 * The developer at his desk, seen from behind, with his code on the monitor.
 * Drawn back to front, so nearer solids cover the ones behind them.
 */
export function DevDesk({
  program,
  typing,
  full,
  onTyped,
}: {
  /** Index in PROGRAMS. */
  program: number
  typing: boolean
  /** Show the finished code, without typing it. */
  full: boolean
  onTyped: () => void
}) {
  const { file, lines } = PROGRAMS[program]
  return (
    <>
      {/* desk */}
      <Box at={[62, 14, 0]} size={[7, 7, 46]} shades={DARK} />
      <Box at={[311, 14, 0]} size={[7, 7, 46]} shades={DARK} />
      <Box at={[62, 67, 0]} size={[7, 7, 46]} shades={DARK} />
      <Box at={[311, 67, 0]} size={[7, 7, 46]} shades={DARK} />
      <Box at={[58, 10, 46]} size={[264, 66, 7]} shades={WOOD} />

      {/* monitor */}
      <Box at={[166, 20, 53]} size={[48, 24, 2]} shades={BLACK} />
      <Box at={[183, 26, 55]} size={[14, 6, 10]} shades={BLACK} />
      <Box at={[79, 28, 62]} size={[SCREEN.w + 8, 6, SCREEN.h + 8]} shades={BLACK} />
      <g transform={uprightFace(83, 34, 62 + SCREEN.h + 4)}>
        <rect width={SCREEN.w} height={SCREEN.h} fill="#0c0b0a" />
        <rect width={SCREEN.w} height={14} fill="#211e1b" />
        <rect width={file.length * 5.4 + 16} height={14} fill="#0c0b0a" />
        <rect width={file.length * 5.4 + 16} height={1.5} fill={WORD} />
        <text x={8} y={10.5} fontSize={9} fontFamily="var(--font-mono)" fill={INK}>
          {file}
        </text>
        <Code key={file} lines={lines} typing={typing} full={full} onTyped={onTyped} />
      </g>

      {/* keyboard, mouse, mug */}
      <Box at={[152, 50, 53]} size={[76, 18, 3]} shades={KEYS} />
      <Box at={[240, 54, 53]} size={[8, 12, 3]} shades={KEYS} />
      <Box at={[282, 46, 53]} size={[13, 13, 15]} shades={HOODIE} />

      {/* computer */}
      <Box at={[336, 18, 0]} size={[28, 54, 58]} shades={BLACK} />
      <polygon points={points([341, 72, 50], [359, 72, 50], [359, 72, 46], [341, 72, 46])} fill="#f97316" />

      {/* chair and legs */}
      <Box at={[168, 104, 0]} size={[44, 36, 4]} shades={DARK} />
      <Box at={[185, 117, 4]} size={[10, 10, 22]} shades={DARK} />
      {[171, 195].map((x) => (
        <g key={x}>
          <Box at={[x, 64, 0]} size={[14, 22, 6]} shades={SHOES} />
          <Box at={[x + 1, 74, 6]} size={[12, 12, 27]} shades={JEANS} />
        </g>
      ))}
      <Box at={[162, 94, 26]} size={[56, 52, 6]} shades={DARK} />
      <Box at={[171, 76, 32]} size={[15, 50, 11]} shades={JEANS} />
      <Box at={[194, 76, 32]} size={[15, 50, 11]} shades={JEANS} />

      {/* him */}
      <Arm x={157} typing={typing} delay="0ms" />
      <Box at={[167, 102, 36]} size={[46, 26, 50]} shades={HOODIE} />
      <Arm x={213} typing={typing} delay="-130ms" />
      <g style={typing ? { animation: 'tap 1040ms ease-in-out infinite' } : undefined}>
        <Box at={[183, 108, 86]} size={[14, 12, 4]} shades={SKIN} />
        <Box at={[171, 108, 97]} size={[5, 14, 16]} shades={BLACK} />
        <Box at={[175, 100, 90]} size={[30, 28, 20]} shades={[HAIR[0], HAIR[1], SKIN[2]]} />
        <Box at={[174, 99, 108]} size={[32, 30, 11]} shades={HAIR} />
        <Box at={[173, 112, 118]} size={[34, 7, 4]} shades={BLACK} />
        <Box at={[204, 112, 108]} size={[4, 7, 12]} shades={BLACK} />
        <Box at={[204, 108, 95]} size={[6, 15, 16]} shades={BLACK} />
      </g>
      <Box at={[185, 142, 30]} size={[10, 4, 14]} shades={DARK} />
      <Box at={[166, 140, 42]} size={[48, 6, 26]} shades={DARK} />
    </>
  )
}
