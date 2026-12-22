import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#381932]/15 bg-[#fff3e6]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-[#381932]"
        >
          Yonathan<span className="text-[#381932]/60">.</span>
        </Link>

        <ul className="flex items-center gap-6 text-sm font-medium text-[#381932]/80">
          <li>
            <a href="#about" className="transition hover:text-[#381932]">
              About
            </a>
          </li>
          <li>
            <a href="#work" className="transition hover:text-[#381932]">
              Work
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="rounded-lg bg-[#381932] px-3.5 py-1.5 text-xs font-semibold text-[#fff3e6] transition hover:bg-[#381932]/90"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}