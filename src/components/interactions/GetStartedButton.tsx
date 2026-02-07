'use client';

import { useState } from 'react';
import { Button, ButtonProps, cn } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { GetStartedForm } from '@/components/forms/GetStartedForm';

interface GetStartedButtonProps {
  serviceTitle: string;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  className?: string;
  label?: string;
}

export function GetStartedButton({ 
  serviceTitle, 
  variant = 'primary', 
  size = 'lg', 
  className,
  label = 'Get Started'
}: GetStartedButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button 
        variant={variant} 
        size={size} 
        onClick={() => setIsOpen(true)}
        className={className}
      >
        {label}
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Start Your Project"
      >
        <div className="mb-6">
          <p className="text-text-secondary">
            Tell us about your next big idea. We're ready to bring 
            <span className="font-semibold text-accent-primary mx-1">{serviceTitle}</span> 
            to life.
          </p>
        </div>
        <GetStartedForm 
          initialService={serviceTitle} 
          onSuccess={() => setIsOpen(false)} 
        />
      </Modal>
    </>
  );
}
