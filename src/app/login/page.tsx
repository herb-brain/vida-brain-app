'use client';

import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isMagicLink, setIsMagicLink] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleEmailPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
        setIsLoading(false);
        return;
      }

      router.push('/Vida/dashboard');
    } catch (err) {
      setError('An unexpected error occurred');
      setIsLoading(false);
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const { error: signInError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/Vida/auth/callback`,
        },
      });

      if (signInError) {
        setError(signInError.message);
        setIsLoading(false);
        return;
      }

      setSuccessMessage('Check your email for the magic link');
      setEmail('');
      setIsLoading(false);
    } catch (err) {
      setError('An unexpected error occurred');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-cream">
      {/* Left sidebar with branding */}
      <div className="hidden md:flex md:w-1/2 bg-forest p-12 flex-col justify-between">
        <div>
          <h1 className="text-4xl font-bold text-cream mb-2">Vida</h1>
          <p className="text-amber text-lg">Operations Control Center</p>
        </div>
        <div className="space-y-4">
          <p className="text-sage-light text-sm">
            Real-time management for the 8-agent content operations fleet.
          </p>
          <p className="text-cream text-xs opacity-75">
            Mission Control • Research Hub • Content Pipeline • Voice & Brand • Social Command
          </p>
        </div>
      </div>

      {/* Right login form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-forest mb-2">Sign In</h2>
            <p className="text-gray-600 text-sm">
              Access your Vida operations dashboard
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {successMessage && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 text-sm">{successMessage}</p>
            </div>
          )}

          {!isMagicLink ? (
            <form onSubmit={handleEmailPassword} className="space-y-4 mb-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-forest mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 border border-cream-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-amber"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-forest mb-1">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 border border-cream-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-amber"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-amber text-forest py-2 rounded-lg font-semibold hover:bg-amber-light disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleMagicLink} className="space-y-4 mb-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-forest mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 border border-cream-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-amber"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-amber text-forest py-2 rounded-lg font-semibold hover:bg-amber-light disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? 'Sending link...' : 'Send Magic Link'}
              </button>
            </form>
          )}

          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-cream-dark"></div>
            <span className="px-3 text-gray-500 text-sm">or</span>
            <div className="flex-1 border-t border-cream-dark"></div>
          </div>

          <button
            onClick={() => {
              setIsMagicLink(!isMagicLink);
              setError(null);
              setSuccessMessage(null);
            }}
            className="w-full text-forest font-medium text-sm hover:text-amber transition-colors py-2"
          >
            {isMagicLink ? 'Use Password Instead' : 'Use Magic Link'}
          </button>
        </div>
      </div>
    </div>
  );
}
