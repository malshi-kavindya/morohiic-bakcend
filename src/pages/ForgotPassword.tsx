import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth, getAuthErrorMessage } from '@/context/AuthContext';
import { AuthBrandPanel } from '@/components/auth/AuthBrandPanel';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email) return;
    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      const code = typeof err === 'object' && err && 'code' in err ? String(err.code) : '';
      setError(getAuthErrorMessage(code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-bg">
      <div className="w-1/2">
        <AuthBrandPanel />
      </div>
      <div className="flex w-1/2 items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <h2 className="text-2xl font-bold tracking-tight">Reset password</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Enter your email and we'll send you a reset link.
          </p>

          {sent ? (
            <div className="mt-8 flex flex-col items-center gap-4 rounded-lg border border-success/30 bg-success/10 px-6 py-8 text-center">
              <CheckCircle2 className="h-10 w-10 text-success" />
              <p className="text-sm text-text-primary">
                Reset link sent to <span className="font-medium">{email}</span>
              </p>
              <p className="text-xs text-text-secondary">
                Check your inbox for instructions to reset your password.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>                <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-border bg-surface py-2.5 pl-10 pr-4 text-sm text-text-primary outline-none transition focus:border-accent/50 focus:ring-1 focus:ring-accent/30"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-lg border border-error/30 bg-error/10 px-4 py-2.5 text-xs text-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 py-2.5 text-sm font-semibold text-bg transition hover:opacity-90 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    Send Reset Link
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}

          <Link
            to="/login"
            className="mt-6 flex items-center justify-center gap-1.5 text-xs text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to login
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
