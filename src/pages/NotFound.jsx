import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/ui/Button';
import { useTitle } from '../lib/hooks';

export default function NotFound() {
  useTitle('Page not found');
  return (
    <PageHeader>
      <div className="flex min-h-[55vh] flex-col items-center justify-center pb-16 text-center">
        <p className="font-mono text-sm text-accent">// error 404</p>
        <h1 className="mt-4 font-display text-8xl font-bold sm:text-9xl">
          <span className="grad-text">404</span>
        </h1>
        <p className="mt-4 max-w-md text-muted">
          This page doesn’t exist — maybe it was moved, or the link has a typo.
        </p>
        <Button to="/" className="mt-8">
          <ArrowLeft size={16} /> Back home
        </Button>
      </div>
    </PageHeader>
  );
}
