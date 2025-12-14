import { Metadata } from 'next';
import { LoginForm } from '@/components/auth/login-form';

export const metadata: Metadata = {
  title: 'Login - WealthWise',
  description: 'Login to your WealthWise account',
};

export default function LoginPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
      <p className="text-muted-foreground mt-2 mb-8">
        Enter your credentials to access your account
      </p>
      <LoginForm />
    </div>
  );
}export const dynamic = 'force-dynamic';
