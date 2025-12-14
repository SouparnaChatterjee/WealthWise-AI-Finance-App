import { Metadata } from 'next';
import { RegisterForm } from '@/components/auth/register-form';

export const metadata: Metadata = {
  title: 'Register - WealthWise',
  description: 'Create your WealthWise account',
};

export default function RegisterPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Create an account</h1>
      <p className="text-muted-foreground mt-2 mb-8">
        Start your journey to financial freedom
      </p>
      <RegisterForm />
    </div>
  );
}export const dynamic = 'force-dynamic';
