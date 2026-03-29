'use client';

import { FiBell, FiSearch } from 'react-icons/fi';
import { getInitials } from '@/lib/utils';

interface HeaderProps {
  user: any;
}

export default function Header({ user }: HeaderProps) {
  return (
    <header className="h-16 bg-white/60 backdrop-blur-xl border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-30">
      {/* Search */}
      <div className="relative w-96">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search members, reports, vitals..."
          className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-all"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <button className="relative p-2.5 hover:bg-gray-100 rounded-xl transition-colors">
          <FiBell className="text-gray-600 text-xl" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-health-red rounded-full" />
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-800">{user?.name || 'User'}</p>
            <p className="text-xs text-gray-400">{user?.email}</p>
          </div>
          {user?.image ? (
            <img src={user.image} alt="" className="w-10 h-10 rounded-xl object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white font-bold text-sm">
              {getInitials(user?.name || 'U')}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}