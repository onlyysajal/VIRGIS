"use client";

export default function ManifestoSection() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#f6f6f3] px-5 py-28 sm:px-10 sm:py-40 text-[#09090b]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center justify-between border-b border-[#09090b]/16 pb-4 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#09090b]/72">
          <span>VIRGIS // MANIFESTO</span>
          <span>DESIGN × ENGINEERING</span>
        </div>

        <h2 className="font-sans text-[clamp(1.75rem,4.6vw,4.15rem)] font-semibold uppercase leading-[1.16] tracking-[-0.025em] text-[#09090b]">
          WE DESIGN &amp; SHIP{" "}
          <span className="inline-block h-[0.95em] w-[1.65em] translate-y-[0.08em] overflow-hidden align-baseline bg-[#111] shadow-sm">
            <img
              src="/images/work-velox.jpg"
              alt="Layered glass interface showcase"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
            />
          </span>{" "}
          DIGITAL PRODUCTS FROM{" "}
          <span className="inline-flex h-[0.95em] w-[1.4em] translate-y-[0.08em] items-center justify-center overflow-hidden bg-[#0a0a0a] align-baseline font-mono text-[0.3em] tracking-[0.15em] text-[#c8ff00]">
            3D/GL
          </span>{" "}
          WEB EXPERIENCES TO FULL-STACK SYSTEMS, TURNING{" "}
          <span className="inline-block h-[0.95em] w-[1.7em] translate-y-[0.08em] overflow-hidden align-baseline bg-[#1a1816] shadow-sm">
            <img
              src="/images/work-atelier.jpg"
              alt="Sculpted brutalist concrete architecture"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
            />
          </span>{" "}
          COMPLEX IDEAS{" "}
          <span className="font-display font-black italic tracking-[-0.01em] text-[#0a0a0a]">
            INTO SCALABLE
          </span>{" "}
          SOFTWARE
        </h2>

        <div className="mt-20 grid gap-8 border-t border-[#0c0c0c]/12 pt-8 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-5">
            <p className="max-w-xs font-mono text-[11px] leading-relaxed text-[#0c0c0c]/65">
              Design matters, but the
              <br />
              experience closes the deal.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6 sm:col-span-7">
            <div>
              <div className="font-display text-3xl sm:text-5xl font-black text-[#0a0a0a]">40+</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0c0c0c]/55">
                Launches
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-5xl font-black text-[#0a0a0a]">60</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0c0c0c]/55">
                FPS WebGL
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-5xl font-black text-[#0a0a0a]">99</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0c0c0c]/55">
                Lighthouse
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
