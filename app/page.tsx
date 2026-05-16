export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 max-w-4xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-full px-4 py-1 mb-6">
          Hardware Design Tool
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Design Retro Game Consoles{" "}
          <span className="text-[#58a6ff]">Visually</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mb-10">
          Drag-and-drop PCB layout tool with a full retro component library, real-time validation, and export-ready schematics. Built for indie devs and hardware hobbyists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-lg"
          >
            Start Designing — $19/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-lg"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 text-center">
          {[
            ["50+", "Retro Components"],
            ["Real-time", "DRC Validation"],
            ["Export", "Gerber & SVG"]
          ].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-sm text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-20 max-w-lg mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Simple Pricing</h2>
        <div className="border border-[#58a6ff]/50 rounded-2xl p-8 bg-[#161b22] flex flex-col items-center text-center shadow-lg shadow-[#58a6ff]/10">
          <span className="text-xs uppercase tracking-widest text-[#58a6ff] mb-4">Pro Plan</span>
          <div className="text-5xl font-bold text-white mb-2">$19<span className="text-xl text-[#8b949e] font-normal">/mo</span></div>
          <p className="text-[#8b949e] mb-8">Everything you need to design and ship retro hardware.</p>
          <ul className="text-left space-y-3 mb-10 w-full">
            {[
              "Full component library (50+ parts)",
              "Unlimited PCB projects",
              "Real-time design rule checks",
              "Gerber, SVG & BOM export",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-lg text-center block"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-6 py-20 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-12">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "Do I need hardware experience to use this?",
              a: "No. The tool is designed for beginners and experts alike. The component library includes descriptions and datasheets, and the real-time validator catches common mistakes automatically."
            },
            {
              q: "What file formats can I export?",
              a: "You can export Gerber files for PCB fabrication, SVG for documentation, and a full Bill of Materials (BOM) in CSV format — everything you need to send to a manufacturer."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm py-10 border-t border-[#21262d]">
        © {new Date().getFullYear()} Retro Game Console Designer. All rights reserved.
      </footer>
    </main>
  );
}
