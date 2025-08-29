import Link from 'next/link';
export default function Header(){ 
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b">
      <div className="container-page py-3 flex items-center justify-between">
        <Link href="#" className="text-base font-semibold tracking-tight">Shilpa Pendharkar</Link>
        <nav className="hidden sm:flex gap-6 items-center">
          <a href="#about" className="hover:underline">About</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#tech" className="hover:underline">Tech</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <a href="/Shilpa_Pendharkar_Resume.pdf" className="border rounded-xl px-3 py-1" download>Download Resume</a>
        </nav>
      </div>
    </header>
  )
}
