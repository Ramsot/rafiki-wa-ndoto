import { useInspiration } from '@/hooks/useInspiration';
import { Quote, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface InspirationComponentProps {
  className?: string;
}

export function InspirationComponent({ className }: InspirationComponentProps) {
  const { quote, loading, error, refresh } = useInspiration();

  if (error) return null;

  return (
    <div className={cn("bg-primary/5 rounded-xl p-6 relative overflow-hidden group transition-all hover:bg-primary/10", className)}>
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={refresh} 
          disabled={loading}
          className="h-8 w-8"
        >
          <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
        </Button>
      </div>
      
      <div className="flex flex-col items-center text-center space-y-4">
        <Quote className="h-8 w-8 text-primary/40 mb-2" />
        
        {loading ? (
          <div className="space-y-3 w-full max-w-[300px] animate-pulse">
            <div className="h-4 bg-primary/10 rounded w-full" />
            <div className="h-4 bg-primary/10 rounded w-2/3 mx-auto" />
            <div className="h-3 bg-primary/10 rounded w-1/3 mx-auto mt-4" />
          </div>
        ) : (
          <blockquote className="animate-fade-in">
            <p className="text-lg font-medium italic text-foreground/80 mb-4">
              "{quote?.text}"
            </p>
            <footer className="text-sm font-semibold text-primary">
              — {quote?.author}
            </footer>
          </blockquote>
        )}
      </div>
    </div>
  );
}
