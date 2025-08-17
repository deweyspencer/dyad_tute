import { Button } from "@/components/ui/button";

interface ChapterGridProps {
  bookName: string;
  chapterCount: number;
  onChapterSelect: (bookName: string, chapter: number) => void;
}

export const ChapterGrid = ({ bookName, chapterCount, onChapterSelect }: ChapterGridProps) => {
  const chapters = Array.from({ length: chapterCount }, (_, i) => i + 1);

  return (
    <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 p-4 bg-muted/50 rounded-md">
      {chapters.map((chapter) => (
        <Button
          key={chapter}
          variant="outline"
          className="aspect-square h-auto p-1"
          onClick={() => onChapterSelect(bookName, chapter)}
        >
          {chapter}
        </Button>
      ))}
    </div>
  );
};