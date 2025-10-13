'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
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

const LeadForm = ({ source, variant = 'modal' }: LeadFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
  });

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.nrp.example/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          source,
          timestamp: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        toast.success("Thank you — we'll contact you within 2 business days.");
        reset();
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
  };

  const containerClass =
    variant === 'inline'
      ? 'max-w-3xl mx-auto bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-8'
      : '';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`nrp-form ${containerClass}`}
      data-endpoint="https://api.nrp.example/lead"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label
            htmlFor="name"
            className={variant === 'inline' ? 'text-primary-foreground' : ''}
          >
            Full Name *
          </Label>
          <Input
            id="name"
            {...register('name')}
            placeholder="Enter your full name"
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && (
            <p className="text-destructive mt-1 text-sm">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <Label
            htmlFor="email"
            className={variant === 'inline' ? 'text-primary-foreground' : ''}
          >
            Email Address *
          </Label>
          <Input
            id="email"
            type="email"
            {...register('email')}
            placeholder="your.email@example.com"
            className={errors.email ? 'border-destructive' : ''}
          />
          {errors.email && (
            <p className="text-destructive mt-1 text-sm">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <Label
            htmlFor="phone"
            className={variant === 'inline' ? 'text-primary-foreground' : ''}
          >
            Phone Number *
          </Label>
          <Input
            id="phone"
            {...register('phone')}
            placeholder="9876543210"
            className={errors.phone ? 'border-destructive' : ''}
          />
          {errors.phone && (
            <p className="text-destructive mt-1 text-sm">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <Label
            htmlFor="clientType"
            className={variant === 'inline' ? 'text-primary-foreground' : ''}
          >
            Client Type *
          </Label>
          <Select
            onValueChange={(value: LeadFormData['clientType']) =>
              setValue('clientType', value)
            }
          >
            <SelectTrigger
              className={errors.clientType ? 'border-destructive' : ''}
            >
              <SelectValue placeholder="Select client type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Doctor">
                Doctor / Medical Professional
              </SelectItem>
              <SelectItem value="Business">Business Owner</SelectItem>
              <SelectItem value="Salaried">Salaried Professional</SelectItem>
              <SelectItem value="NRI">NRI</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
          {errors.clientType && (
            <p className="text-destructive mt-1 text-sm">
              {errors.clientType.message}
            </p>
          )}
        </div>

        <div>
          <Label
            htmlFor="preferredContact"
            className={variant === 'inline' ? 'text-primary-foreground' : ''}
          >
            Preferred Contact Method *
          </Label>
          <Select
            onValueChange={(value: LeadFormData['preferredContact']) =>
              setValue('preferredContact', value)
            }
          >
            <SelectTrigger
              className={errors.preferredContact ? 'border-destructive' : ''}
            >
              <SelectValue placeholder="Select contact method" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Phone">Phone Call</SelectItem>
              <SelectItem value="WhatsApp">WhatsApp</SelectItem>
              <SelectItem value="Email">Email</SelectItem>
            </SelectContent>
          </Select>
          {errors.preferredContact && (
            <p className="text-destructive mt-1 text-sm">
              {errors.preferredContact.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-start space-x-2">
        <Checkbox
          id="consent"
          onCheckedChange={(checked: boolean) => setValue('consent', checked)}
          className={errors.consent ? 'border-destructive' : ''}
        />
        <Label
          htmlFor="consent"
          className={`cursor-pointer text-sm ${variant === 'inline' ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}
        >
          I consent to being contacted by NRP Capitals regarding my inquiry *
        </Label>
      </div>
      {errors.consent && (
        <p className="text-destructive mt-1 text-sm">
          {errors.consent.message}
        </p>
      )}

      <div
        className={`mt-4 text-xs ${variant === 'inline' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}
      >
        Your information is secure and will only be used to contact you
        regarding your inquiry. Read our{' '}
        <a href="/privacy" className="hover:text-accent underline">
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
