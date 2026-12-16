import React from 'react';
import { X } from 'lucide-react';
import { ConsultationTier } from '../types';
import { VarshphalOrderForm } from './forms/VarshphalOrderForm';
import { useAppRouter } from './RouterContext';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTier?: ConsultationTier;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const { pathname } = useAppRouter();

  if (!isOpen) return null;

  return (
    <div
      id="booking-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Get Your Personalised Varshphal Report 2027"
        className="relative w-full max-w-xl my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking form"
          className="absolute -top-3 -right-3 z-20 w-9 h-9 rounded-full bg-[#3D0C0F] hover:bg-[#5C0E14] border-2 border-[#D8B272] text-[#FFFDF8] flex items-center justify-center shadow-lg transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <VarshphalOrderForm
          sourcePage={pathname}
          variant="modal"
          onOrderConfirmed={() => {
            onClose();
          }}
        />
      </div>
    </div>
  );
};
