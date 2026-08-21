import { useEffect, useRef } from 'react';
import { useNotifications } from '@/context/NotificationContext';

const events = [
  {
    title: 'Pipeline Completed',
    message: 'Customer Data Pipeline completed successfully. 2.4M records processed.',
    category: 'pipeline' as const,
    severity: 'success' as const,
    meta: 'Customer Data Pipeline',
  },
  {
    title: 'Data Quality Warning',
    message: 'Product Dataset quality dropped below 95%.',
    category: 'quality' as const,
    severity: 'warning' as const,
    meta: 'Product Pipeline',
  },
  {
    title: 'Transformation Started',
    message: 'CRM Processing transformation job has started.',
    category: 'processing' as const,
    severity: 'info' as const,
    meta: 'Customer Data Pipeline',
  },
  {
    title: 'Pipeline Failed',
    message: 'Transaction Pipeline encountered an error during ingestion.',
    category: 'pipeline' as const,
    severity: 'error' as const,
    meta: 'Finance Pipeline',
  },
  {
    title: 'New Data Source Connected',
    message: 'BigQuery Analytics has been connected successfully.',
    category: 'source' as const,
    severity: 'success' as const,
    meta: 'BigQuery Analytics',
  },
  {
    title: 'Processing Limit Warning',
    message: 'You have reached 75% of your daily processing quota.',
    category: 'processing' as const,
    severity: 'warning' as const,
  },
  {
    title: 'System Update',
    message: 'Transformation engine optimized for faster processing.',
    category: 'system' as const,
    severity: 'info' as const,
  },
];

export function useRealTimeSimulation() {
  const { addNotification } = useNotifications();
  const addRef = useRef(addNotification);
  addRef.current = addNotification;

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.5) {
        const event = events[Math.floor(Math.random() * events.length)];
        addRef.current(event);
      }
    }, 25_000);

    return () => clearInterval(interval);
  }, []);
}
