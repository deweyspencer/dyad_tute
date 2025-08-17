import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const API_URL = "https://api.esv.org/v3/passage/html/";

serve(async (req) => {
  // This is needed to handle CORS preflight requests.
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { passage } = await req.json();
    // Deno.env.get reads secrets set in your Supabase project dashboard.
    const API_KEY = Deno.env.get("ESV_API_KEY");

    if (!API_KEY) {
      console.error("ESV_API_KEY is not set in Supabase secrets.");
      throw new Error("API key is not configured. Please contact support.");
    }

    const params = {
      q: passage,
      "include-headings": "true",
      "include-footnotes": "false",
      "include-verse-numbers": "true",
      "include-short-copyright": "true",
      "include-passage-references": "false",
    };

    const url = new URL(API_URL);
    url.search = new URLSearchParams(params).toString();

    const esvResponse = await fetch(url.toString(), {
      headers: {
        Authorization: `Token ${API_KEY}`,
      },
    });

    if (!esvResponse.ok) {
      const errorData = await esvResponse.json().catch(() => null);
      throw new Error(errorData?.detail || `Failed to fetch passage. Status: ${esvResponse.status}`);
    }

    const data = await esvResponse.json();
    const content = data.passages?.[0] || `<p>Passage "${passage}" not found.</p>`;

    return new Response(JSON.stringify({ content }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    console.error("Edge function error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  }
})