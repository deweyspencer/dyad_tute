const API_KEY = "YOUR_ESV_API_KEY"; // IMPORTANT: Replace with your actual API key
const API_URL = "https://api.esv.org/v3/passage/html/";

export const getPassageHtml = async (passage: string): Promise<string> => {
  if (API_KEY === "YOUR_ESV_API_KEY" || !API_KEY) {
    console.error("ESV API key is not set. Returning sample data.");
    return `<h3>${passage}</h3>
            <p class="verse-num">1&nbsp;</span>In the beginning, God created the heavens and the earth. </p>
            <p class="verse-num">2&nbsp;</span>The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.</p>
            <p>...</p>
            <p><strong>(This is sample content. To see live data, please get a free API key from <a href="https://api.esv.org/" target="_blank" rel="noopener noreferrer">api.esv.org</a> and add it to <code>src/services/esvApi.ts</code>.)</strong></p>`;
  }

  const params = {
    q: passage,
    "include-headings": true,
    "include-footnotes": false,
    "include-verse-numbers": true,
    "include-short-copyright": true,
    "include-passage-references": false,
  };

  const url = new URL(API_URL);
  url.search = new URLSearchParams(params as any).toString();

  try {
    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Token ${API_KEY}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.detail || `Failed to fetch passage. Status: ${response.status}`);
    }

    const data = await response.json();
    return data.passages?.[0] || `<p>Passage "${passage}" not found.</p>`;
  } catch (error) {
    console.error("Error fetching from ESV API:", error);
    if (error instanceof Error) {
      throw new Error(`Could not load passage: ${error.message}`);
    }
    throw new Error("An unknown error occurred while fetching the passage.");
  }
};