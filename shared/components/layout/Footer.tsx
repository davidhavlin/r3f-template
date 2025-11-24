import { TheLink } from '~/shared/components/common/TheLink'

export function Footer() {
  return (
    <footer className="flex flex-col dt:flex-row items-center dt:items-end justify-between p-safe uppercase font-mono">
      <TheLink href="https://darkroom.engineering/" className="link">
        Logo
      </TheLink>
      <div>
        <TheLink
          href="https://github.com/darkroomengineering/satus/generate"
          className="link"
        >
          use this template
        </TheLink>
        {' / '}
        <TheLink
          href="https://github.com/darkroomengineering/satus"
          className="link"
        >
          github
        </TheLink>
      </div>
    </footer>
  )
}
