'use client';

import dynamic from 'next/dynamic';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

// Dynamically import LeadForm to reduce initial bundle size
const LeadForm = dynamic(() => import('@/components/lead-form'), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[400px] items-center justify-center">
      <div className="text-muted-foreground">Loading form...</div>
    </div>
  ),
});

interface LeadFormDialogProps {
  children: React.ReactNode;
  source: string;
  title?: string;
  dialogId?: string;
}

export function LeadFormDialog({
  children,
  source,
  title = "Let's Connect Over What Truly Matters: Your Goals",
  dialogId,
}: LeadFormDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]" id={dialogId}>
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">{title}</DialogTitle>
        </DialogHeader>
        <LeadForm source={source} />
      </DialogContent>
    </Dialog>
  );
}
