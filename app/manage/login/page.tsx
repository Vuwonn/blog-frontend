/**
 * @file app/manage/login/page.tsx
 * @description Login page for the management dashboard.
 */

'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Lock, Mail, Loader2 } from 'lucide-react';
import { credentials } from '@/data/auth';

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setError(null);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (data.email === credentials.email && data.password === credentials.password) {
      // Simple local storage session for simulation
      localStorage.setItem('lumina_auth', 'true');
      router.push('/manage');
    } else {
      setError("Invalid email or password. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/10 px-4">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl -z-10" />
      
      <Card className="w-full max-w-md rounded-[2.5rem] border-none shadow-2xl glass-morphism overflow-hidden">
        <CardHeader className="space-y-4 pt-12 pb-8 text-center">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-black heading-display tracking-tighter uppercase">Studio Access</CardTitle>
            <CardDescription className="text-muted-foreground font-medium">Enter your credentials to manage your stories.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pb-12 px-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
              <div className="p-4 rounded-xl bg-destructive/10 text-destructive text-sm font-bold text-center border border-destructive/20 animate-shake">
                {error}
              </div>
            )}
            
            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  {...register('email')}
                  placeholder="admin@techbato.com"
                  className="pl-12 h-14 rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary font-bold"
                />
              </div>
              {errors.email && <p className="text-xs text-destructive font-bold ml-1">{errors.email.message}</p>}

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  {...register('password')}
                  type="password"
                  placeholder="••••••••"
                  className="pl-12 h-14 rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary font-bold"
                />
              </div>
              {errors.password && <p className="text-xs text-destructive font-bold ml-1">{errors.password.message}</p>}
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 rounded-2xl text-base font-bold shadow-xl shadow-primary/20"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Verifying...
                </>
              ) : (
                "Sign In to Dashboard"
              )}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Forgot password? Please contact your system administrator.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
