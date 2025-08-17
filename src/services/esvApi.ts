import { supabase } from "@/integrations/supabase/client";

export const getPassageHtml = async (passage: string): Promise<string> => {
  try {
    const { data, error } = await supabase.functions.invoke("get-esv-passage", {
      body: { passage },
    });

    if (error) {
      throw error;
    }

    // The edge function might return its own error message in the data object
    if (data.error) {
      throw new Error(data.error);
    }

    return data.content;
  } catch (error) {
    console.error("Error invoking Supabase function:", error);
    if (error instanceof Error) {
      // Provide a user-friendly message
      throw new Error(`Could not load passage. Please try again later.`);
    }
    throw new Error("An unknown error occurred while fetching the passage.");
  }
};