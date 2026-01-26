import React from 'react';

type Status = 'approved' | 'pending' | 'rejected' | 'info';

interface StatusBadgeProps {
  status: Status;
  text?: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ 
  status, 
  text,
  className = '' 
}) => {
  const statusConfig: Record<Status, { class: string; label: string }> = {
    approved: {
      class: 'status-approved',
      label: 'Approved',
    },
    pending: {
      class: 'status-pending',
      label: 'Pending',
    },
    rejected: {
      class: 'status-rejected',
      label: 'Rejected',
    },
    info: {
      class: 'bg-info/20 text-info border border-info/30',
      label: 'Info',
    },
  };

  const config = statusConfig[status];

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.class} ${className}`}>
      {text || config.label}
    </span>
  );
};
