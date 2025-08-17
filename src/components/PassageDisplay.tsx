import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

interface PassageDisplayProps {
  isOpen: boolean;
  onClose: () => void;
  book: string;
  chapter: number;
  content: string;
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
    <Skeleton className="h-4 w-full" />
  </div>
);

export const PassageDisplay = ({
  isOpen,
  onClose,
  book,
  chapter,
  content,
  isLoading,
  error,
}: PassageDisplayProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{`${book} ${chapter}`}</DialogTitle>
          <DialogDescription>English Standard Version</DialogDescription>
        </DialogHeader>
        <div className="flex-grow overflow-hidden">
          <ScrollArea className="h-full pr-6">
            {isLoading && <LoadingSkeleton />}
            {error && <p className="text-red-500">{error}</p>}
            {!isLoading && !error && content && (
              <div
                className="prose prose-sm sm:prose-base dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            )}
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
};