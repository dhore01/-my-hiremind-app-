import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import { GitForkIcon, Mail } from 'lucide-react';

const SignupForm: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted-bg px-4 py-12 sm:px-6 lg:px-8">
      <Card className="max-w-md w-full space-y-8 glass p-8 sm:p-10">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">H</span>
            </div>
            <span className="text-2xl font-bold text-foreground tracking-tight">HireMind AI</span>
          </Link>
          <h2 className="text-3xl font-extrabold text-foreground">Create your account</h2>
          <p className="mt-2 text-sm text-muted">
            Start your journey to a better career today.
          </p>
        </div>

        <div className="space-y-4">
          <Button variant="glass" fullWidth className="gap-3">
            <GitForkIcon className="w-5 h-5" />
            Continue with GitHub
          </Button>
          <Button variant="glass" fullWidth className="gap-3">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z"
              />
            </svg>
            Continue with Google
          </Button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-transparent text-muted">Or continue with email</span>
          </div>
        </div>

        <form className="mt-8 space-y-6" action="#" method="POST">
          <div className="space-y-4">
            <Input label="Full Name" type="text" placeholder="John Doe" required />
            <Input label="Email address" type="email" placeholder="john@example.com" required />
            <Input label="Password" type="password" placeholder="••••••••" required />
          </div>

          <div className="flex items-center">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              className="h-4 w-4 text-primary focus:ring-primary border-border rounded"
              required
            />
            <label htmlFor="terms" className="ml-2 block text-sm text-muted">
              I agree to the{' '}
              <Link href="#" className="text-primary hover:text-primary-dark font-medium">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="#" className="text-primary hover:text-primary-dark font-medium">
                Privacy Policy
              </Link>
            </label>
          </div>

          <Button type="submit" fullWidth size="lg">
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-muted">
          Already have an account?{' '}
          <Link href="/auth/login" className="font-medium text-primary hover:text-primary-dark">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default SignupForm;
