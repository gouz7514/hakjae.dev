import { IconGithub, IconLinkedIn } from '../Icon'

export function Footer() {
  return (
    <footer className="relative bottom-8 flex w-full flex-col items-center">
      <div className="mt-10 flex items-center gap-4">
        <a
          href="https://github.com/gouz7514"
          target="_blank"
          rel="noopener"
          aria-label="GitHub"
        >
          <IconGithub className="size-[24px]" />
        </a>
        <a
          href="https://www.linkedin.com/in/hakjae"
          target="_blank"
          rel="noopener"
          aria-label="LinkedIn"
        >
          <IconLinkedIn className="size-[24px]" />
        </a>
      </div>
    </footer>
  )
}
