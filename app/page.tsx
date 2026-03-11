import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-[#2a2a2a] bg-[#0a0a0a]/90 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/images/logo.jpg" alt="Madurai Military Hotel" className="h-10 rounded" />
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/index.html"
              className="text-sm text-gray-400 hover:text-[#c9a962] transition-colors"
            >
              Customer Menu
            </Link>
            <Link
              href="/kitchen.html"
              className="text-sm text-gray-400 hover:text-[#c9a962] transition-colors"
            >
              Kitchen Dashboard
            </Link>
            <Link
              href="/admin.html"
              className="text-sm text-gray-400 hover:text-[#c9a962] transition-colors"
            >
              Admin Panel
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-6 text-balance">
            QR Restaurant
            <span className="block text-[#c9a962]">Ordering System</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto text-pretty">
            A complete digital ordering solution with customer menu, kitchen dashboard, and admin panel.
            Built for modern restaurants.
          </p>
        </div>

        {/* Interface Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {/* Customer Menu */}
          <Link
            href="/index.html?restaurant=1&table=1"
            className="group relative bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 hover:border-[#c9a962] transition-all hover:-translate-y-1"
          >
            <div className="w-14 h-14 bg-[#c9a962]/20 rounded-xl flex items-center justify-center mb-6">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c9a962"
                strokeWidth="2"
              >
                <path d="M3 3h18v18H3z" />
                <path d="M3 9h18" />
                <path d="M9 3v18" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl font-semibold mb-3">Customer Menu</h3>
            <p className="text-gray-400 mb-4">
              Mobile-first menu interface with search, filters, cart functionality, and smooth animations.
            </p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                QR table detection
              </li>
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Veg/Non-veg/Spicy filters
              </li>
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Cart with order placement
              </li>
            </ul>
            <div className="absolute bottom-8 right-8 text-[#c9a962] opacity-0 group-hover:opacity-100 transition-opacity">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          {/* Kitchen Dashboard */}
          <Link
            href="/kitchen.html"
            className="group relative bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 hover:border-[#c9a962] transition-all hover:-translate-y-1"
          >
            <div className="w-14 h-14 bg-[#3b82f6]/20 rounded-xl flex items-center justify-center mb-6">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl font-semibold mb-3">Kitchen Dashboard</h3>
            <p className="text-gray-400 mb-4">
              Dark, tablet-optimized interface for kitchen staff with real-time order updates.
            </p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Real-time order cards
              </li>
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Status workflow buttons
              </li>
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Audio notifications
              </li>
            </ul>
            <div className="absolute bottom-8 right-8 text-[#c9a962] opacity-0 group-hover:opacity-100 transition-opacity">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          {/* Admin Panel */}
          <Link
            href="/admin.html"
            className="group relative bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 hover:border-[#c9a962] transition-all hover:-translate-y-1"
          >
            <div className="w-14 h-14 bg-[#22c55e]/20 rounded-xl flex items-center justify-center mb-6">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22c55e"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl font-semibold mb-3">Admin Panel</h3>
            <p className="text-gray-400 mb-4">
              Full-featured admin dashboard for menu, offers, orders, and reports management.
            </p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Menu CRUD operations
              </li>
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                CSV report exports
              </li>
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                QR code generator
              </li>
            </ul>
            <div className="absolute bottom-8 right-8 text-[#c9a962] opacity-0 group-hover:opacity-100 transition-opacity">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="border-t border-[#2a2a2a] pt-16">
          <h2 className="font-serif text-3xl font-semibold text-center mb-12">System Features</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#c9a962]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9a962" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Responsive Design</h3>
              <p className="text-sm text-gray-500">Works on mobile, tablet, and desktop devices</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#c9a962]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9a962" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Supabase Ready</h3>
              <p className="text-sm text-gray-500">Pre-configured for easy backend integration</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#c9a962]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9a962" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Real-time Updates</h3>
              <p className="text-sm text-gray-500">Orders sync instantly across all interfaces</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#c9a962]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9a962" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Export Reports</h3>
              <p className="text-sm text-gray-500">Download sales data as CSV files</p>
            </div>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-16 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 text-center">
          <h3 className="font-serif text-xl font-semibold mb-4">Admin Demo Credentials</h3>
          <div className="flex items-center justify-center gap-8 text-sm">
            <div>
              <span className="text-gray-500">Email:</span>{" "}
              <code className="bg-[#0a0a0a] px-2 py-1 rounded">admin@maduraimilitaryhotel.com</code>
            </div>
            <div>
              <span className="text-gray-500">Password:</span>{" "}
              <code className="bg-[#0a0a0a] px-2 py-1 rounded">admin123</code>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2a2a2a] mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <img src="/images/logo.jpg" alt="Madurai Military Hotel" className="h-6 rounded" />
            Madurai Military Hotel - The Real Flavour of Chettinad Mess
          </div>
          <p className="text-gray-500 text-sm">Ready for Supabase integration</p>
        </div>
      </footer>
    </div>
  )
}
