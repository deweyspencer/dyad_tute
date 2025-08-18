import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChapterGrid } from "@/components/ChapterGrid";
import { PassageDisplay } from "@/components/PassageDisplay";
import { oldTestamentBooks, newTestamentBooks, Book } from "@/lib/bibleBooks";
import { getPassageHtml } from "@/services/esvApi";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { useAuth } from "@/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

interface SelectedChapter {
  book: string;
  chapter: number;
}

const Index = () => {
  const [selectedChapter, setSelectedChapter] = useState<SelectedChapter | null>(null);
  const [passageContent, setPassageContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const handleChapterSelect = async (bookName: string, chapter: number) => {
    setSelectedChapter({ book: bookName, chapter });
    setIsLoading(true);
    setError(null);
    setPassageContent("");
    try {
      const passage = `${bookName} ${chapter}`;
      const content = await getPassageHtml(passage);
      setPassageContent(content);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const BookList = ({ title, books }: { title: string; books: Book[] }) => (
    <div className="w-full">
      <h2 className="text-2xl font-bold my-4 text-center md:text-left">{title}</h2>
      <Accordion type="single" collapsible className="w-full">
        {books.map((book) => (
          <AccordionItem value={book.name} key={book.name}>
            <AccordionTrigger>{book.name}</AccordionTrigger>
            <AccordionContent>
              <ChapterGrid
                bookName={book.name}
                chapterCount={book.chapters}
                onChapterSelect={handleChapterSelect}
              />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {user && <p className="text-lg">Hello, {user.email}</p>}
          <Button onClick={handleSignOut} variant="outline">Sign Out</Button>
        </div>
      </header>
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            Bible Reader
          </h1>
          <p className="text-muted-foreground mt-2">
            English Standard Version (ESV)
          </p>
        </header>

        <main className="grid md:grid-cols-2 gap-x-12 gap-y-6">
          <BookList title="Old Testament" books={oldTestamentBooks} />
          <BookList title="New Testament" books={newTestamentBooks} />
        </main>

        {selectedChapter && (
          <PassageDisplay
            isOpen={!!selectedChapter}
            onClose={() => setSelectedChapter(null)}
            book={selectedChapter.book}
            chapter={selectedChapter.chapter}
            content={passageContent}
            isLoading={isLoading}
            error={error}
          />
        )}
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;