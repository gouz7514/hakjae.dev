'use client'

import dayjs from 'dayjs'
import { useSyncExternalStore } from 'react'

const NEW_DAYS = 14

const subscribe = () => () => {}

export function NewBadge({ date }: { date: string }) {
  const isNew = useSyncExternalStore(
    subscribe,
    () => dayjs().diff(dayjs(date), 'day') < NEW_DAYS,
    () => false,
  )

  if (!isNew) return null

  return (
    <svg
      viewBox="0 0 20 20"
      role="img"
      aria-label="new"
      className="ml-1.5 inline-block size-[1.125em] align-[-0.2em]"
    >
      <rect width="20" height="20" rx="6" className="fill-blue" />
      <path
        d="M6.2 14.5V5.5h1.7l4.2 6.2V5.5h1.7v9h-1.7L7.9 8.3v6.2z"
        className="fill-white"
      />
    </svg>
  )
}
