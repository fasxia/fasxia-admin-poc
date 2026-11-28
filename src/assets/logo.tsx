import { type SVGProps } from 'react'

/** FASXIA mark adapted from fasxia/fasxia-admin at 812ba86c111ec747f4dbfd230dc7690c6abe20a0.
 * Geometry preserved. See THIRD_PARTY_NOTICES.md. */
const DOT_R = 3.254
const DOT_AXIS = [3.254, 12, 20.746]
const LINK_STEP = 8.746
const LINK =
  'M8.761 3.563A4.766 4.766 0 0 1 3.563 8.761L3.254 12L6.493 11.691A4.766 4.766 0 0 1 11.691 6.493L12 3.254Z'

export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
      height='24'
      width='24'
      fill='currentColor'
      className={['size-6', className].filter(Boolean).join(' ')}
      {...props}
    >
      <title>Fasxia</title>
      {DOT_AXIS.map((cy) =>
        DOT_AXIS.map((cx) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={DOT_R} />
        ))
      )}
      <path d={LINK} />
      <path d={LINK} transform={`translate(0 ${LINK_STEP})`} />
      <path d={LINK} transform={`translate(${LINK_STEP} ${LINK_STEP})`} />
    </svg>
  )
}
