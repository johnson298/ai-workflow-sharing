import { Github, Twitter, Mail, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-stone-950 px-6 py-24 sm:px-12 md:py-32 lg:px-24">
      <h1>Speaker: Son.lai</h1>
      {/* Background elements */}
      <div className="noise-bg"></div>
      <div className="absolute top-[-10%] left-[-10%] h-[40vw] w-[40vw] rounded-full bg-lime-500/10 blur-[120px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] h-[40vw] w-[40vw] rounded-full bg-indigo-500/10 blur-[120px] mix-blend-screen pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="mb-20 flex items-center justify-between stagger-1">
          <div className="text-xl font-bold tracking-tighter text-lime-400">
            L/V
          </div>
          <nav className="flex gap-6 font-mono text-sm uppercase tracking-widest text-stone-400">
            <a href="#work" className="hover:text-lime-400 transition-colors">Work</a>
            <a href="#about" className="hover:text-lime-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-lime-400 transition-colors">Contact</a>
          </nav>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          <div className="col-span-1 lg:col-span-8 stagger-2">
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] tracking-tighter text-stone-100 uppercase">
              Creative <br />
              <span className="text-lime-400 text-glow">Developer</span> <br />
              & Design <br />
              Engineer
            </h1>
          </div>

          <div className="col-span-1 lg:col-span-4 pb-4 stagger-3">
            <div className="glass-panel p-8 rounded-[2rem]">
              <p className="font-mono text-stone-400 text-sm md:text-base leading-relaxed mb-8">
                building digital experiences that operate at the intersection of bold design and rigorous engineering. meticulous execution with an obsession for aesthetic details.
              </p>

              <div className="flex flex-col gap-4">
                <a href="mailto:hello@example.com" className="group flex items-center justify-between border border-stone-800 bg-stone-900/50 p-4 rounded-2xl text-stone-200 hover:bg-lime-400 hover:text-stone-950 hover:border-lime-400 transition-all duration-300">
                  <span className="font-bold tracking-tight text-lg">Let&apos;s talk</span>
                  <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-32 pt-12 border-t border-stone-800/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 stagger-4">
          <div className="font-mono text-xs uppercase tracking-widest text-stone-500">
            Based in the Digital Realm <br />
            Available for freelance
          </div>

          <div className="flex gap-4">
            <a href="#" className="flex h-14 w-14 items-center justify-center rounded-full border border-stone-800 bg-stone-900/50 text-stone-400 hover:text-lime-400 hover:border-lime-400 hover:bg-lime-400/10 transition-colors">
              <Github className="h-6 w-6" />
            </a>
            <a href="#" className="flex h-14 w-14 items-center justify-center rounded-full border border-stone-800 bg-stone-900/50 text-stone-400 hover:text-lime-400 hover:border-lime-400 hover:bg-lime-400/10 transition-colors">
              <Twitter className="h-6 w-6" />
            </a>
            <a href="#" className="flex h-14 w-14 items-center justify-center rounded-full border border-stone-800 bg-stone-900/50 text-stone-400 hover:text-lime-400 hover:border-lime-400 hover:bg-lime-400/10 transition-colors">
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
