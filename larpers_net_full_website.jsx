export default function LarpersNet() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black to-cyan-900/20 blur-3xl" />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-md">
        <h1 className="text-3xl font-black tracking-widest text-purple-400 drop-shadow-lg">
          LARPERS.NET
        </h1>

        <div className="flex gap-6 text-sm md:text-base text-zinc-300">
          <a href="#features" className="hover:text-purple-400 transition">Features</a>
          <a href="#gallery" className="hover:text-purple-400 transition">Gallery</a>
          <a href="#join" className="hover:text-purple-400 transition">Join</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-28 pb-40">
        <div className="absolute w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />

        <h2 className="text-6xl md:text-8xl font-black tracking-wider bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-2xl">
          LARPERS.NET
        </h2>

        <p className="max-w-2xl mt-6 text-zinc-300 text-lg md:text-2xl leading-relaxed">
          The internet's most chaotic gaming community.
          Built for clips, trolls, memes, and late-night grinding.
        </p>

        <div className="flex gap-4 mt-10 flex-wrap justify-center">
          <button className="px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 transition text-lg font-bold shadow-2xl shadow-purple-700/40">
            ENTER SITE
          </button>

          <button className="px-8 py-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition text-lg font-bold backdrop-blur-md">
            DISCORD
          </button>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 px-8 py-24 max-w-7xl mx-auto">
        <h3 className="text-5xl font-black text-center mb-16 text-purple-400">
          FEATURES
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Gaming Community',
              desc: 'Connect with players, squads, and creators across multiple games.'
            },
            {
              title: 'Media Uploads',
              desc: 'Post clips, screenshots, edits, and memes directly to the community.'
            },
            {
              title: 'Exclusive Access',
              desc: 'VIP roles, hidden channels, private drops, and custom perks.'
            }
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:scale-105 transition duration-300 shadow-xl"
            >
              <h4 className="text-2xl font-bold text-cyan-300 mb-4">
                {item.title}
              </h4>

              <p className="text-zinc-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="relative z-10 px-8 py-24 bg-white/5 border-y border-white/10">
        <h3 className="text-5xl font-black text-center mb-16 text-cyan-400">
          GALLERY
        </h3>

        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {[
            'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=1200&auto=format&fit=crop'
          ].map((src, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl border border-white/10 group"
            >
              <img
                src={src}
                alt="gallery"
                className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="relative z-10 px-8 py-28 text-center">
        <h3 className="text-5xl md:text-6xl font-black text-purple-400">
          READY TO JOIN?
        </h3>

        <p className="text-zinc-300 mt-6 text-xl max-w-2xl mx-auto">
          Become part of the next generation of internet chaos.
        </p>

        <button className="mt-10 px-10 py-5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition text-black font-black text-xl shadow-2xl shadow-cyan-500/40">
          JOIN NOW
        </button>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-zinc-500 text-sm">
        © 2026 LARPERS.NET — All rights reserved.
      </footer>
    </div>
  )
}
