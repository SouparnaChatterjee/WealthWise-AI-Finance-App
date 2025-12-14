export default function ForgotPasswordPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Forgot password?</h1>
      <p className="text-muted-foreground mt-2 mb-8">
        No worries, we will send you reset instructions.
      </p>
      
      <form className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 border rounded-md"
            required
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-primary text-primary-foreground py-2 rounded-md hover:bg-primary/90"
        >
          Send Reset Instructions
        </button>
      </form>
    </div>
  );
}
export const dynamic = 'force-dynamic';
