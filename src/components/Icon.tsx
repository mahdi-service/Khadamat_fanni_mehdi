import type { IconName } from '../data/site'

const paths: Record<IconName | 'phone' | 'pin' | 'clock' | 'check' | 'star', string> = {
  heater:
    'M8 3h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 21h6M12 7v3M10 14a2 2 0 1 0 4 0c0-1.5-2-3-2-3s-2 1.5-2 3z',
  boiler:
    'M5 3h14v14H5zM8 21v-4M16 21v-4M8 7h8M9 11h.01M12 11h.01M15 11h.01M8 14h8',
  cooler:
    'M3 5h18v10H3zM6 19l2-4M18 19l-2-4M7 9h10M7 12h10',
  pump: 'M4 14a6 6 0 1 0 12 0 6 6 0 0 0-12 0zM10 14h.01M16 11h5v6h-5M10 8V3h4',
  tank: 'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3v12c0 1.7-3.1 3-7 3s-7-1.3-7-3zM5 6c0 1.7 3.1 3 7 3s7-1.3 7-3M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',
  flame:
    'M12 22c4 0 7-2.7 7-6.5 0-3.8-3-6-4-9.5-1.5 2-2 3.5-2 5-1.5-1-3-3.5-3-6C7 7 5 11 5 15.5 5 19.3 8 22 12 22zM12 22c-1.7 0-3-1.2-3-3 0-2 3-4 3-4s3 2 3 4c0 1.8-1.3 3-3 3z',
  faucet:
    'M4 9h9a4 4 0 0 1 4 4v1h3v-3M17 14h3M8 9V6h4M6 4h8M15 18v.01M15 21v.01',
  phone:
    'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z',
  pin: 'M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  check: 'M20 6 9 17l-5-5',
  star: 'M12 2l3 7h7l-5.5 4.5 2 7.5L12 16.5 5.5 21l2-7.5L2 9h7z',
}

export type AnyIcon = keyof typeof paths

export function Icon({
  name,
  className = 'h-6 w-6',
}: {
  name: AnyIcon
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}
