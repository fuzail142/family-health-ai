'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  FiHeart, FiGrid, FiUsers, FiFileText, FiActivity,
  FiMessageCircle, FiZap, FiLogOut, FiSettings
} from 'react-icons/fi';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { href: '/family', label: 'Family Members', icon: FiUsers },
  { href: '/reports', label: 'Medical Reports', icon: FiFileText },
  { href: '/vitals', label: 'Health Vitals', icon: FiActivity },
  { href: '/ai-chat', label: 'AI Health Chat', icon: FiMessageCircle },
  { href: '/insights', label: 'AI Insights', icon: FiZap },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 w-72 h-screen bg-white/80 backdrop-blur-xl border-r border-gray-100 flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-gray-100">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-primary-500/30">
            <FiHeart className="text-white text-xl" />
          </div>
          <div>
            <h1 className="text-lg font-bold gradient-text">FamilyHealth</h1>
            <p className="text-xs text-gray-400 -mt-0.5">AI-Powered</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 mb-3">Menu</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={isActive ? 'sidebar-link-active' : 'sidebar-link'}
            >
              <item.icon className="text-xl" />
              <span>{item.label}</span>
              {item.href === '/insights' && (
                <span className="ml-auto w-2 h-2 rounded-full bg-health-green animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100 space-y-1">
        <button className="sidebar-link w-full">
          <FiSettings className="text-xl" />
          <span>Settings</span>
        </button>
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="sidebar-link w-full text-red-500 hover:bg-red-50 hover:text-red-600"
        >
          <FiLogOut className="text-xl" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}