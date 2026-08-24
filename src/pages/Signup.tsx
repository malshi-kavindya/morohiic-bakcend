import { useState, useEffect, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Building2, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth, getAuthErrorMessage } from '@/context/AuthContext';
import { AuthBrandPanel } from '@/components/auth/AuthBrandPanel';
import { GoogleButton } from '@/components/auth/GoogleButton';
import logo from '@/assets/Morphiic Logo.png';

export default function Signup() {
  const { signup, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !company.trim() || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError('Password must contain at least one uppercase letter.');
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError('Password must contain at least one lowercase letter.');
      return;
    }
    if (!/[0-9]/.test(password)) {
      setError('Password must contain at least one number.');
      return;
    }
    if (!/[^A-Za-z0-9]/.test(password)) {
      setError('Password must contain at least one special character.');
      return;
    }
    if (!agree) {
      setError('Please accept the Terms and Privacy Policy.');
      return;
    }
    setLoading(true);
    try {
      await signup(name, email, company, password);
      navigate('/dashboard');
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
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface p-1">
                <img src={logo} alt="Morphiic logo" className="h-full w-full object-contain" />
              </div>
              <span className="text-lg font-semibold tracking-tight">MORPHIIC</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold tracking-tight">Create account</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Start transforming enterprise data into AI-ready intelligence.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <FormField
              icon={User}
              label="Full Name"
              value={name}
              onChange={setName}
              placeholder="Enter your full name"
            />
            <FormField
              icon={Mail}
              label="Work Email"
              value={email}
              onChange={setEmail}
              placeholder="Enter your work email"
              type="email"
            />
            <FormField
              icon={Building2}
              label="Company"
              value={company}
              onChange={setCompany}
              placeholder="Enter your company name"
            />
            <FormField
              icon={Lock}
              label="Password"
              value={password}
              onChange={setPassword}
              placeholder="Create a password"
              type="password"
              hint="At least 8 characters, with uppercase, lowercase, number & special character."
            />
            <FormField
              icon={Lock}
              label="Confirm Password"
              value={confirm}
              onChange={setConfirm}
              placeholder="Confirm your password"
              type="password"
            />

            <label className="flex cursor-pointer items-start gap-2">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-border bg-surface accent-accent"
              />
              <span className="text-xs text-text-secondary">
                I agree to the{' '}
                <a
                  href="https://morphiic.com/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:text-accent/80"
                >
                  Terms of Service
                </a>{' '}
                and{' '}
                <a
                  href="https://morphiic.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:text-accent/80"
                >
                  Privacy Policy
                </a>
                .
              </span>
            </label>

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
                  Create Account
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-[10px] uppercase tracking-wider text-text-secondary">or</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <GoogleButton onError={setError} />
          </form>

          <p className="mt-6 text-center text-xs text-text-secondary">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-accent hover:text-accent/80">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

import type { LucideIcon } from 'lucide-react';

function FormField({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  hint,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  hint?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-text-secondary">
        {label}
      </label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-border bg-surface py-2.5 pl-10 pr-4 text-sm text-text-primary outline-none transition focus:border-accent/50 focus:ring-1 focus:ring-accent/30"
        />
      </div>
      {hint && <p className="mt-1 text-[11px] text-text-secondary">{hint}</p>}
    </div>
  );
}
