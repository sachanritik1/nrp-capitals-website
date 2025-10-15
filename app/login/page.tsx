'use client';
import { useState } from 'react';
import { useForm } from '@tanstack/react-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { toast } from 'sonner';

const loginSchema = z.object({
  identifier: z.string().min(1, 'Email or mobile is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const getErrorMessage = (errors: unknown[]): string | null => {
  if (errors.length === 0) return null;
  const error = errors[0];
  if (typeof error === 'string') return error;
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String(error.message);
  }
  return 'Invalid value';
};

const Login = () => {
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState('');

  const form = useForm({
    defaultValues: {
      identifier: '',
      password: '',
    },
    onSubmit: async ({ value }) => {
      try {
        const response = await fetch('https://api.nrp.example/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(value),
        });

        if (response.ok) {
          const result = await response.json();
          // If 2FA is enabled
          if (result.requires2FA) {
            setShowOTP(true);
            toast.info(
              'Enter the 6-digit OTP sent to your mobile. Expires in 10 minutes.',
            );
          } else {
            // Redirect to client portal
            window.location.href = `https://client-portal.example.com/dashboard?token=${result.token}`;
          }
        } else {
          toast.error(
            'Invalid credentials. If you\'ve forgotten your password, click "Forgot Password".',
          );
        }
      } catch {
        toast.error('Something went wrong. Please try again later.');
      }
    },
  });

  const handleOTPSubmit = async () => {
    if (otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    try {
      const response = await fetch('https://api.nrp.example/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp }),
      });

      if (response.ok) {
        const result = await response.json();
        window.location.href = `https://client-portal.example.com/dashboard?token=${result.token}`;
      } else {
        toast.error('Invalid OTP. Please try again.');
      }
    } catch {
      toast.error('Something went wrong. Please try again later.');
    }
  };

  const handleForgotPassword = async (email: string) => {
    try {
      await fetch('https://api.nrp.example/auth/forgot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      toast.success('Password reset instructions sent to your email.');
    } catch {
      toast.error('Something went wrong. Please try again later.');
    }
  };

  return (
    <div
      id="login"
      className="bg-background flex min-h-[calc(100vh-80px)] items-center justify-center py-16"
    >
      <div className="section-container max-w-md">
        <div className="mb-8 text-center">
          <h1 className="heading-lg text-primary mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">
            Access your NRP Capitals account
          </p>
        </div>

        <Tabs defaultValue="client" className="w-full">
          <TabsList className="mb-8 grid w-full grid-cols-2">
            <TabsTrigger value="client">Client Login</TabsTrigger>
            <TabsTrigger value="partner">Partner Login</TabsTrigger>
          </TabsList>

          <TabsContent value="client">
            <div className="bg-card border-border rounded-2xl border p-8">
              {!showOTP ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    form.handleSubmit();
                  }}
                  className="space-y-6"
                >
                  <form.Field
                    name="identifier"
                    validators={{
                      onChange: loginSchema.shape.identifier,
                    }}
                  >
                    {(field) => {
                      const errorMessage = getErrorMessage(
                        field.state.meta.errors,
                      );
                      return (
                        <div>
                          <Label htmlFor="identifier">
                            Email or Mobile Number
                          </Label>
                          <Input
                            id="identifier"
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="email@example.com or 9876543210"
                            className={errorMessage ? 'border-destructive' : ''}
                          />
                          {errorMessage && (
                            <p className="text-destructive mt-1 text-sm">
                              {errorMessage}
                            </p>
                          )}
                        </div>
                      );
                    }}
                  </form.Field>

                  <form.Field
                    name="password"
                    validators={{
                      onChange: loginSchema.shape.password,
                    }}
                  >
                    {(field) => {
                      const errorMessage = getErrorMessage(
                        field.state.meta.errors,
                      );
                      return (
                        <div>
                          <Label htmlFor="password">Password</Label>
                          <Input
                            id="password"
                            type="password"
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="Enter your password"
                            className={errorMessage ? 'border-destructive' : ''}
                          />
                          {errorMessage && (
                            <p className="text-destructive mt-1 text-sm">
                              {errorMessage}
                            </p>
                          )}
                        </div>
                      );
                    }}
                  </form.Field>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        const email = prompt('Enter your email address:');
                        if (email) handleForgotPassword(email);
                      }}
                      className="text-accent text-sm hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <Button
                    type="submit"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 w-full"
                  >
                    Login
                  </Button>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-primary mb-2 font-semibold">
                      Two-Factor Authentication
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Enter the 6-digit OTP sent to your mobile. Expires in 10
                      minutes.
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="otp">Enter OTP</Label>
                    <Input
                      id="otp"
                      value={otp}
                      onChange={(e) =>
                        setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                      }
                      placeholder="000000"
                      maxLength={6}
                      className="text-center text-2xl tracking-wider"
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setShowOTP(false)}
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handleOTPSubmit}
                      className="bg-accent text-accent-foreground hover:bg-accent/90 flex-1"
                    >
                      Verify OTP
                    </Button>
                  </div>
                </div>
              )}

              <div className="text-muted-foreground mt-6 text-center text-sm">
                Don&apos;t have an account?{' '}
                <Link href="/contact" className="text-accent hover:underline">
                  Contact us
                </Link>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="partner">
            <div className="bg-card border-border rounded-2xl border p-8">
              <form className="space-y-6">
                <div>
                  <Label htmlFor="arn">ARN Number</Label>
                  <Input id="arn" placeholder="Enter your ARN number" />
                </div>

                <div>
                  <Label htmlFor="partner-password">Password</Label>
                  <Input
                    id="partner-password"
                    type="password"
                    placeholder="Enter your password"
                  />
                </div>

                <Button
                  type="submit"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 w-full"
                  onClick={(e) => {
                    e.preventDefault();
                    toast.info(
                      'Partner login functionality will be available soon.',
                    );
                  }}
                >
                  Partner Login
                </Button>
              </form>

              <div className="text-muted-foreground mt-6 text-center text-sm">
                Want to become a partner?{' '}
                <Link href="/contact" className="text-accent hover:underline">
                  Get in touch
                </Link>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="disclaimer mt-8 text-center">
          Your credentials are securely encrypted. We never share your login
          information with third parties.
        </div>
      </div>
    </div>
  );
};

export default Login;
