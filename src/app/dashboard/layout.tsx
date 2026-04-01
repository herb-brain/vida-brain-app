'use client';

import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface NavItem {
  name: string;
  href: string;
  icon: string;
}

const navItems: NavItem[] = [
  { name: 'Mission Control', href: '/Vida/dashboard', icon: '🎯' },
  { name: 'Research Hub', href: '/Vida/dashboard/research', icon: '🔬' },
  { name: 'Content Pipeline', href: '/Vida/dashboard/content', icon: '📝' },
  { name: 'Voice & Brand', href: '/Vida/dashboard/voice', icon: '🎤' },
  { name: 'Social Command', href: '/Vida/dashboard/social', icon: '📱' },
  { name: 'Engagement', href: '/Vida/dashboard/engagement', icon: '💬' },
  { name: 'Agent Fleet', href: '/Vida/dashboard/agents', icon: '🤖' },
  { name: 'Schedule', href: '/Vida/dashboard/schedule', icon: '📅' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const supabase = createClient();
  const [userEmail, setUserEmail] = useState<string>('');
  const [userTier, setUserTier] = useState<string>('T1');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentPath, setCurrentPath] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push('/Vida/login');
        return;
      }

      setUserEmail(user.email || '');

      // Fetch profile for tier info
      const { data: profile } = await supabase
        .from('profiles')
        .select('tier')
        .eq('user_id', user.id)
        .single();

      if (profile) {
        setUserTier(profile.tier || 'T1');
      }

      setIsLoading(false);
    };

    getUser();

    // Get current path for active state
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname);
    }
  }, [supabase, router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/Vida/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-amber border-t-forest rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-forest font-medium">Loading Vida Control Center...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-60' : 'w-20'
        } bg-forest transition-all duration-300 flex flex-col border-r border-forest-light`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-forest-light">
          <Link href="/Vida/dashboard" className="flex items-center justify-center">
            <div className="text-2xl font-bold text-amber">V</div>
            {sidebarOpen && <span className="text-amber font-bold ml-2">VIDA</span>}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-3">
          <div className="space-y-2">
            {navItems.map((item) => {
              const isActive = currentPath.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber text-forest'
                      : 'text-cream hover:bg-sage hover:bg-opacity-30'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {sidebarOpen && <span>{item.name}</span>}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User Profile Footer */}
        <div className="border-t border-forest-light p-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center text-cream hover:text-amber transition-colors mb-4"
            title={sidebarOpen ? 'Collapse' : 'Expand'}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={sidebarOpen ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
              />
            </svg>
          </button>

          {sidebarOpen && (
            <>
              <div className="bg-forest-light rounded-lg p-3 mb-4">
                <p className="text-xs text-cream-dark truncate">{userEmail}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs font-semibold text-amber">{userTier}</span>
                  <span className="text-xs text-sage-light">Badge</span>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full px-3 py-2 text-sm text-cream hover:bg-red-600 hover:bg-opacity-20 rounded-lg transition-colors font-medium"
              >
                Sign Out
              </button>
            </>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
