'use client';

import { useState } from 'react';
import { useForm } from '@tanstack/react-form';
import { z } from 'zod';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';

const leadSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email address').max(255),
  phone: z
    .string()
    .trim()
    .regex(
      /^[0-9]{10,15}$/,
      'Please enter a valid phone number (10-15 digits)',
    ),
  clientType: z.enum(
    ['Doctor', 'Business', 'Salaried', 'NRI', 'Other'] as const,
    {
      message: 'Please select a client type',
    },
  ),
  preferredContact: z.enum(['Phone', 'WhatsApp', 'Email'] as const, {
    message: 'Please select a preferred contact method',
  }),
  consent: z.boolean().refine((val) => val === true, {
    message: 'You must consent to be contacted',
  }),
});

type LeadFormData = z.infer<typeof leadSchema>;

interface LeadFormProps {
  source: string;
  variant?: 'modal' | 'inline';
}

const getErrorMessage = (errors: unknown[]): string | null => {
  if (errors.length === 0) return null;
  const error = errors[0];
  if (typeof error === 'string') return error;
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String(error.message);
  }
  return 'Invalid value';
};

const LeadForm = ({ source, variant = 'modal' }: LeadFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      clientType: '' as LeadFormData['clientType'] | '',
      preferredContact: '' as LeadFormData['preferredContact'] | '',
      consent: false,
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true);

      try {
        const response = await fetch('https://api.nrp.example/lead', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...value,
            source,
            timestamp: new Date().toISOString(),
          }),
        });

        if (response.ok) {
          toast.success(
            "Thank you — we'll contact you within 2 business days.",
          );
          form.reset();
        } else {
          throw new Error('Submission failed');
        }
      } catch {
        toast.error(
          'Something went wrong. Please try again or contact us at info@nrpcapitals.com',
        );
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const containerClass =
    variant === 'inline'
      ? 'max-w-3xl mx-auto bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-8'
      : '';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className={`nrp-form ${containerClass}`}
      data-endpoint="https://api.nrp.example/lead"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <form.Field
          name="name"
          validators={{
            onChange: leadSchema.shape.name,
          }}
        >
          {(field) => {
            const errorMessage = getErrorMessage(field.state.meta.errors);
            return (
              <div>
                <Label
                  htmlFor="name"
                  className={
                    variant === 'inline' ? 'text-primary-foreground' : ''
                  }
                >
                  Full Name *
                </Label>
                <Input
                  id="name"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Enter your full name"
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
          name="email"
          validators={{
            onChange: leadSchema.shape.email,
          }}
        >
          {(field) => {
            const errorMessage = getErrorMessage(field.state.meta.errors);
            return (
              <div>
                <Label
                  htmlFor="email"
                  className={
                    variant === 'inline' ? 'text-primary-foreground' : ''
                  }
                >
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="your.email@example.com"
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
          name="phone"
          validators={{
            onChange: leadSchema.shape.phone,
          }}
        >
          {(field) => {
            const errorMessage = getErrorMessage(field.state.meta.errors);
            return (
              <div>
                <Label
                  htmlFor="phone"
                  className={
                    variant === 'inline' ? 'text-primary-foreground' : ''
                  }
                >
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="9876543210"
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
          name="clientType"
          validators={{
            onChange: leadSchema.shape.clientType,
          }}
        >
          {(field) => {
            const errorMessage = getErrorMessage(field.state.meta.errors);
            return (
              <div>
                <Label
                  htmlFor="clientType"
                  className={
                    variant === 'inline' ? 'text-primary-foreground' : ''
                  }
                >
                  Client Type *
                </Label>
                <Select
                  value={field.state.value || undefined}
                  onValueChange={(value) =>
                    field.handleChange(value as LeadFormData['clientType'])
                  }
                >
                  <SelectTrigger
                    className={errorMessage ? 'border-destructive' : ''}
                  >
                    <SelectValue placeholder="Select client type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Doctor">
                      Doctor / Medical Professional
                    </SelectItem>
                    <SelectItem value="Business">Business Owner</SelectItem>
                    <SelectItem value="Salaried">
                      Salaried Professional
                    </SelectItem>
                    <SelectItem value="NRI">NRI</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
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
          name="preferredContact"
          validators={{
            onChange: leadSchema.shape.preferredContact,
          }}
        >
          {(field) => {
            const errorMessage = getErrorMessage(field.state.meta.errors);
            return (
              <div>
                <Label
                  htmlFor="preferredContact"
                  className={
                    variant === 'inline' ? 'text-primary-foreground' : ''
                  }
                >
                  Preferred Contact Method *
                </Label>
                <Select
                  value={field.state.value || undefined}
                  onValueChange={(value) =>
                    field.handleChange(
                      value as LeadFormData['preferredContact'],
                    )
                  }
                >
                  <SelectTrigger
                    className={errorMessage ? 'border-destructive' : ''}
                  >
                    <SelectValue placeholder="Select contact method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Phone">Phone Call</SelectItem>
                    <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                    <SelectItem value="Email">Email</SelectItem>
                  </SelectContent>
                </Select>
                {errorMessage && (
                  <p className="text-destructive mt-1 text-sm">
                    {errorMessage}
                  </p>
                )}
              </div>
            );
          }}
        </form.Field>
      </div>

      <form.Field
        name="consent"
        validators={{
          onChange: leadSchema.shape.consent,
        }}
      >
        {(field) => {
          const errorMessage = getErrorMessage(field.state.meta.errors);
          return (
            <>
              <div className="mt-6 flex items-start space-x-2">
                <Checkbox
                  id="consent"
                  checked={field.state.value}
                  onCheckedChange={(checked) =>
                    field.handleChange(checked as boolean)
                  }
                  className={errorMessage ? 'border-destructive' : ''}
                />
                <Label
                  htmlFor="consent"
                  className={`cursor-pointer text-sm ${variant === 'inline' ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}
                >
                  I consent to being contacted by NRP Capitals regarding my
                  inquiry *
                </Label>
              </div>
              {errorMessage && (
                <p className="text-destructive mt-1 text-sm">{errorMessage}</p>
              )}
            </>
          );
        }}
      </form.Field>

      <div
        className={`mt-4 text-xs ${variant === 'inline' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}
      >
        Your information is secure and will only be used to contact you
        regarding your inquiry. Read our{' '}
        <a href="/privacy-policy" className="hover:text-accent underline">
          Privacy Policy
        </a>
        .
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className={`mt-6 w-full ${variant === 'inline' ? 'bg-accent text-accent-foreground hover:bg-accent/90' : ''}`}
        size="lg"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
      </Button>
    </form>
  );
};

export default LeadForm;
