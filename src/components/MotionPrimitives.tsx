import { Component, type ErrorInfo, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

interface FadeRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function FadeReveal({ children, delay = 0, y = 14, className = '' }: FadeRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.38, delay: delay * 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode; fallbackMessage?: string }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto my-8 max-w-md rounded-2xl border border-maroon/20 bg-ivory p-6 text-center">
          <p className="font-display text-2xl italic text-maroon">Terjadi kendala sementara</p>
          <p className="mt-2 text-sm text-muted">
            {this.props.fallbackMessage || 'Bagian ini tidak dapat dimuat saat ini. Silakan muat ulang halaman.'}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-maroon px-5 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-maroon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.7} />
            Coba Lagi
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
