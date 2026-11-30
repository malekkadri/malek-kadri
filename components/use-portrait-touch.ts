'use client'

import { useRef, useState } from 'react'
import type { Dispatch, SetStateAction, PointerEvent, MouseEvent } from 'react'

/** Touch scrubbing keeps native vertical scrolling and pinch zoom available. */
export function usePortraitTouch(setRobot: Dispatch<SetStateAction<number>>) {
  const gesture = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null)
  const lastPointerWasTouch = useRef(false)
  const [dragging, setDragging] = useState(false)

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return
    lastPointerWasTouch.current = event.pointerType === 'touch'
    if (event.pointerType !== 'touch') return
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const active = gesture.current
    if (event.pointerType !== 'touch' || !active || active.id !== event.pointerId) return
    const dx = Math.abs(event.clientX - active.x)
    const dy = Math.abs(event.clientY - active.y)
    if (!active.moved) {
      if (dx < 6 || dx < dy) return
      active.moved = true
      setDragging(true)
    }
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width) {
      // The divider tracks the finger; drag left to reveal more of the robot.
      setRobot(Math.round((1 - Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))) * 100))
    }
  }

  function finish(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const active = gesture.current
    if (!active || active.id !== event.pointerId) return
    if (!cancelled && !active.moved && Math.abs(event.clientY - active.y) < 8 && Math.abs(event.clientX - active.x) < 8) {
      setRobot(value => value === 100 ? 0 : 100)
    }
    gesture.current = null
    setDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  function onClick(event: MouseEvent<HTMLDivElement>, allowMouse = false) {
    // A tap was handled on pointerup. Do not toggle a second time after a swipe.
    if (event.detail === 0 || (allowMouse && !lastPointerWasTouch.current)) {
      setRobot(value => value === 100 ? 0 : 100)
    }
  }

  return {
    dragging, onPointerDown, onPointerMove,
    onPointerUp: (event: PointerEvent<HTMLDivElement>) => finish(event),
    onPointerCancel: (event: PointerEvent<HTMLDivElement>) => finish(event, true),
    onLostPointerCapture: (event: PointerEvent<HTMLDivElement>) => finish(event, true),
    onClick,
  }
}
