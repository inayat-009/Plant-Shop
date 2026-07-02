import { Leaf } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-bg border-t border-border-dark">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <a href="/" className="flex items-center gap-2 mb-4">
              <Leaf className="w-5 h-5 text-green-400" />
              <span className="text-white font-semibold text-lg">FloraVision.</span>
            </a>
            <p className="text-text-muted text-sm leading-relaxed mb-6 italic">
              "From lush indoor greens to vibrant outdoor blooms, our plants are crafted to
              thrive and elevate your living environment."
            </p>
            <div className="flex gap-4">
              {['FB', 'TW', 'LI'].map(s => (
                <a key={s} href="#" className="text-text-muted text-xs hover:text-white transition-colors font-medium">
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm mb-5">Quick Link's</h3>
            <ul className="flex flex-col gap-3">
              {['Home', "Types Of plant's", 'Contact', 'Privacy'].map(link => (
                <li key={link}>
                  <a href="#" className="text-text-muted text-sm hover:text-white transition-colors underline underline-offset-2">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm mb-5">For Every Update.</h3>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter Email"
                className="flex-1 bg-transparent border border-white/20 rounded-lg px-4 py-2.5 text-white text-sm placeholder-text-muted outline-none focus:border-white/40 transition-colors"
              />
              <button className="bg-white text-black text-xs font-semibold px-4 py-2.5 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap">
                SUBSCIBE
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border-dark">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-end">
          <p className="text-text-muted text-xs">FloraVision © all right reserve</p>
        </div>
      </div>
    </footer>
  )
}
