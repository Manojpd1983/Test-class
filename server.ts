import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasApiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY',
  });
});

// 1. Generate Candle Recipe
app.post('/api/gemini/generate-recipe', async (req, res) => {
  const { prompt, waxType, vesselSize, fragranceLoad, targetMood, referenceImage } = req.body;
  
  const ai = getGeminiClient();

  if (!ai) {
    // Return high-quality deterministic artisan formula
    const pLower = (prompt || '').toLowerCase();
    let name = 'Velvet Santal & Amber';
    let story = 'A warm, enveloping sanctuary anchored by aged cedarwood, creamy amber, and a whisper of spiced cardamon.';
    let topNotes = ['Cardamom Pod', 'Bergamot Zest', 'Crisp Pink Peppercorn'];
    let midNotes = ['Smoked Lavender', 'Black Cedar', 'Warm Clove'];
    let baseNotes = ['Amber Resin', 'Sandalwood', 'Tahitian Vanilla Bean'];
    let suggestedWax = waxType || 'Golden Brands 464 Soy';
    let fragLoad = fragranceLoad || 8.5;
    let wick = 'CD 12 (Cotton Flat Braid) or Wooden Booster Wick 0.03"';
    let pourTemp = '135°F (57°C)';
    let meltTemp = '185°F (85°C)';
    let cureDays = 14;

    if (pLower.includes('lavender') || pLower.includes('relax') || pLower.includes('sleep')) {
      name = 'Nocturne Lavender & Cedar';
      story = 'Calming French high-altitude lavender intertwined with rich Atlas cedarwood and warm white musk for serene evenings.';
      topNotes = ['French Lavender Blossom', 'Wild Eucalyptus', 'Sweet Orange'];
      midNotes = ['Crushed Clary Sage', 'English Rosemary', 'Atlas Cedar'];
      baseNotes = ['Smoked Amber', 'White Musk', 'Tonka Bean'];
      wick = 'CD 10 or ECO 8';
    } else if (pLower.includes('citrus') || pLower.includes('energ') || pLower.includes('summer')) {
      name = 'Solaris Bergamot & Fig';
      story = 'Sun-drenched Mediterranean fig leaf kissed by bright Calabrian bergamot and dry driftwood.';
      topNotes = ['Calabrian Bergamot', 'Grapefruit Rind', 'Lemon Verbena'];
      midNotes = ['Wild Fig Leaf', 'Neroli', 'Green Jasmine Tea'];
      baseNotes = ['Sun-Bleached Driftwood', 'Sheer Musk', 'Cedar'];
      wick = 'CD 12 or Premier 760';
    } else if (pLower.includes('bakery') || pLower.includes('vanilla') || pLower.includes('gourmand')) {
      name = 'Café Tonka & Bourbon Vanilla';
      story = 'Rich freshly roasted espresso beans folded with bourbon Madagascar vanilla and golden caramel cream.';
      topNotes = ['Fresh Espresso Bean', 'Almond Blossom', 'Nutmeg'];
      midNotes = ['Toasted Hazelnut', 'Golden Caramel', 'Dark Cocoa'];
      baseNotes = ['Madagascar Bourbon Vanilla', 'Tonka Bean', 'Brown Sugar'];
      wick = 'CD 14 or Wooden Wick .04" (due to dense vanillin load)';
    }

    return res.json({
      name,
      subtitle: 'Artisan Bespoke Pour',
      story,
      waxType: suggestedWax,
      fragranceLoad: fragLoad,
      vesselSize: vesselSize || '8 oz (227g)',
      topNotes,
      midNotes,
      baseNotes,
      scentRatio: '30% Top : 40% Heart : 30% Base',
      wickRecommendation: wick,
      meltTemp,
      fragranceAddTemp: '180°F - 185°F (82°C - 85°C)',
      pourTemp,
      cureTime: `${cureDays} Days in dark room at 70°F`,
      safetyNotes: `Maximum fragrance load for ${suggestedWax} is 10%. Ensure vessel has minimum 2.75" diameter for this wick selection.`,
      marketingHeadline: 'Hand-poured tranquility for curated living spaces.',
    });
  }

  try {
    const contents: any[] = [];
    let promptText = `You are a Master Candle Artisan and Chemist for the luxury studio "Lumina Artisan".
Formulate a bespoke artisan candle recipe based on:
User Request: "${prompt || 'Luxury soothing signature candle'}"
Preferred Wax: ${waxType || 'Golden Brands 464 Soy'}
Vessel Size: ${vesselSize || '8 oz'}
Fragrance Load target: ${fragranceLoad || '8%'}
Target Mood: ${targetMood || 'Artisan luxury'}

Return ONLY a valid JSON object with the following schema:
{
  "name": "Evocative luxury candle name",
  "subtitle": "Short poetic descriptor (e.g. Scented Soy Candle No. 04)",
  "story": "2-3 evocative sentences describing the aroma journey and atmosphere",
  "waxType": "Wax name",
  "fragranceLoad": 8.5,
  "vesselSize": "8 oz",
  "topNotes": ["Note 1", "Note 2", "Note 3"],
  "midNotes": ["Note 1", "Note 2", "Note 3"],
  "baseNotes": ["Note 1", "Note 2", "Note 3"],
  "scentRatio": "e.g. 25% Top, 45% Mid, 30% Base",
  "wickRecommendation": "Specific wick series & size (e.g. CD 12 or ECO 8) with reasoning",
  "meltTemp": "e.g. 185°F (85°C)",
  "fragranceAddTemp": "e.g. 180°F - 185°F (82°C - 85°C)",
  "pourTemp": "e.g. 135°F (57°C)",
  "cureTime": "e.g. 14 Days at 70°F",
  "safetyNotes": "Specific safety and testing recommendations for this formulation",
  "marketingHeadline": "One elegant promotional line for candle boutique packaging"
}`;

    if (referenceImage && referenceImage.startsWith('data:')) {
      const match = referenceImage.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        contents.push({
          inlineData: {
            mimeType: match[1],
            data: match[2],
          },
        });
      }
    }
    contents.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const jsonText = response.text || '{}';
    const parsed = JSON.parse(jsonText);
    return res.json(parsed);
  } catch (err: any) {
    console.error('Gemini recipe generation error:', err);
    return res.status(500).json({ error: err.message || 'Failed to generate recipe' });
  }
});

// 2. Troubleshoot Candle Pouring Defects
app.post('/api/gemini/troubleshoot', async (req, res) => {
  const { problemType, customIssue, waxType, wickType, vesselDiameter, fragrancePercentage } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    const troubleDatabase: Record<string, any> = {
      tunneling: {
        title: 'Tunneling',
        summary: 'The candle burns straight down the center, leaving a thick ring of un-melted wax around the edges.',
        causes: [
          'Wick too small: The wick is not generating sufficient thermal energy to melt wax to container edge within 2-3 hours.',
          'Incomplete first burn: The candle was extinguished before reaching a full edge-to-edge melt pool ("memory ring").',
          'Vessel shape: Wide containers or tapered vessels require wider flame spread or double wicking.',
          'High melting point wax: Wax blend needs higher heat output.',
        ],
        recommendedFix: 'To save this specific candle, use the "foil tent method": Wrap aluminum foil around the vessel rim with a dome over the top, leaving a 1-inch hole in the center. This traps ambient heat and melts the outer wax ring flat.',
        nextPourSuggestion: 'Increase your wick size by one or two sizes (e.g., jump from CD 10 to CD 12 or CD 14). For vessels wider than 3 inches, consider double wicking with two smaller wicks (e.g., dual CD 4).',
        pourVariablesToAdjust: {
          wickAdjustment: '+1 to +2 Sizes up',
          pourTemperature: 'Maintain 135°F for soy',
          cureTime: '14 full days for soy crystals to stabilize',
        },
      },
      frosting: {
        title: 'Frosting (Polymorphism)',
        summary: 'White, powdery, or crystalline film forming on top and sides of natural soy or vegetable wax.',
        causes: [
          'Natural soy polymorphism: Soy wax naturally attempts to return to its stable crystalline state over time.',
          'Cooling too quickly: Sudden ambient temperature drops create uneven crystal structures.',
          'Excessive stirring or temperature shock when pouring into cold glassware.',
        ],
        recommendedFix: 'Frosting does not affect burn quality or scent throw at all — it is a hallmark of 100% natural soy wax. You can gently buff the top with a warm heat gun on lowest setting held 8 inches away.',
        nextPourSuggestion: 'Warm your glass vessels to 100°F before pouring, pour at a lower temperature (130°F-135°F for 464), and allow candles to cool slowly on a wire rack spaced 4 inches apart in a 72°F-75°F room.',
        pourVariablesToAdjust: {
          wickAdjustment: 'No change needed',
          pourTemperature: 'Lower by 5°F - 8°F',
          vesselPrep: 'Preheat jars slightly',
        },
      },
      wetspots: {
        title: 'Wet Spots (Glass Adhesion)',
        summary: 'Patches where wax has pulled away from the glass jar, looking like clear wet or empty bubbles.',
        causes: [
          'Thermal contraction: Glass and wax expand and contract at different rates during cooling.',
          'Dirty or oily glass surfaces during manufacturing.',
          'Temperature fluctuations during curing and seasonal storage.',
        ],
        recommendedFix: 'Wet spots are cosmetic and do not impair safety or aroma. Gentle warmth with a heat gun around the exterior glass can restore temporary adhesion.',
        nextPourSuggestion: 'Wash jars thoroughly with rubbing alcohol before pouring. Preheat vessels with a heat gun to ~105°F, and cool candles slowly on wooden or insulated surfaces away from drafts.',
        pourVariablesToAdjust: {
          wickAdjustment: 'No change',
          pourTemperature: 'Pour at 135°F for soy',
          vesselPrep: 'Clean with 91% isopropyl alcohol and warm',
        },
      },
      sinkholes: {
        title: 'Sinkholes & Cavities',
        summary: 'Deep hidden holes, craters, or hollow voids around the wick after top crust solidifies.',
        causes: [
          'Wax shrinking faster in the center as it cools from outside-in.',
          'Pouring temperature too high causing uneven crystallization.',
          'Trapped air bubbles around wick bar or sustainer base.',
        ],
        recommendedFix: 'Poke 2-3 relief holes around the wick using a skewer to open the cavity, then perform a light second pour or smooth the surface thoroughly with a heat gun.',
        nextPourSuggestion: 'Lower pour temperature by 10°F. Tap container gently against table right after pouring to release trapped micro-bubbles.',
        pourVariablesToAdjust: {
          wickAdjustment: 'Ensure wick is pulled taut',
          pourTemperature: 'Reduce pour temp to 132°F-135°F',
          cureTime: 'Allow slow cooling at room temp',
        },
      },
      mushrooming: {
        title: 'Mushrooming & Carbon Buildup',
        summary: 'A dense, black mushroom-shaped carbon cap forming on the tip of the wick during burning.',
        causes: [
          'Wick too large: Too much fuel (wax + fragrance) is being pulled up faster than the flame can combust.',
          'High fragrance load or heavy dye content leaving uncombusted carbon residues.',
          'Wick untrimmed before relighting.',
        ],
        recommendedFix: 'Always trim wick to 1/4 inch (6mm) before every single burn using a specialized wick trimmer.',
        nextPourSuggestion: 'Size down your wick by 1 level (e.g., from ECO 10 to ECO 8) or reduce fragrance load from 10% to 7.5%-8%.',
        pourVariablesToAdjust: {
          wickAdjustment: '-1 Size down',
          fragranceLoadAdjustment: 'Decrease by 1-2%',
          burnCycle: 'Test in 4-hour increments',
        },
      },
      scentthrow: {
        title: 'Poor Scent Throw (Hot / Cold Throw)',
        summary: 'Weak fragrance aroma while burning (hot throw) or sitting room temperature (cold throw).',
        causes: [
          'Fragrance added at incorrect temperature (added too hot = flash-off aroma; added too cold = poor binding with wax molecules).',
          'Insufficient cure time: Soy wax requires 10 to 14 days for fragrance oils to cure into wax lattice.',
          'Wick too small: Melt pool is too cool (under 140°F) to volatilize aromatic molecules.',
          'Low flashpoint or low quality fragrance oil.',
        ],
        recommendedFix: 'Allow the candle to cure in a dark cupboard for a full 14 days. Burn in a room free from competing drafts.',
        nextPourSuggestion: 'Add fragrance oil strictly at 185°F (85°C) and stir gently but continuously for a full 2 minutes. Cure for minimum 14 days before test burning.',
        pourVariablesToAdjust: {
          stirTime: 'Full 120 seconds of continuous stirring',
          fragranceAddTemp: '185°F (85°C)',
          cureTime: '14 Days minimum',
        },
      },
    };

    const key = (problemType || 'tunneling').toLowerCase();
    const result = troubleDatabase[key] || troubleDatabase.tunneling;
    return res.json(result);
  }

  try {
    const prompt = `You are a Master Candle Chemist for Lumina Artisan Studio.
Analyze this candle defect:
Problem: "${problemType || customIssue || 'Candle burning defect'}"
Custom details: "${customIssue || 'None'}"
Wax Type: "${waxType || 'Soy Wax'}"
Wick: "${wickType || 'Cotton CD'}"
Vessel Diameter: "${vesselDiameter || '3 inches'}"
Fragrance %: "${fragrancePercentage || '8%'}"

Return ONLY a JSON response:
{
  "title": "Title of the defect",
  "summary": "Clear, precise explanation of what is happening physically/chemically",
  "causes": [
    "Cause 1 with specific explanation",
    "Cause 2 with specific explanation",
    "Cause 3 with specific explanation"
  ],
  "recommendedFix": "Step-by-step actionable instructions to rescue the current candle (e.g. foil method, heat gun, relief holes)",
  "nextPourSuggestion": "Specific changes to make for the next test pour (wick size changes, temperatures, cure adjustments)",
  "pourVariablesToAdjust": {
    "wickAdjustment": "e.g. +1 Size larger (CD 12 -> CD 14)",
    "pourTemperature": "e.g. 135°F",
    "cureTime": "e.g. 14 Days"
  }
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (err: any) {
    console.error('Troubleshooter error:', err);
    return res.status(500).json({ error: err.message || 'Troubleshooter analysis failed' });
  }
});

// 3. Marketing & Romance Copy Generator
app.post('/api/gemini/marketing', async (req, res) => {
  const { candleName, scentNotes, mood, targetAudience } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    return res.json({
      collectionName: 'The Solstice Sanctuary Series',
      candleNames: [
        `${candleName || 'Amber & Cashmere'} No. 07`,
        'Smoked Botanicals & Wild Honey',
        'Cotswolds Hearthside',
        'Nocturne Figue & Suede',
      ],
      romanceStory: `Crafted for slow mornings and quiet dusk, this hand-poured candle unfolds with ${scentNotes || 'luminous citrus, warm amber, and grounding cedarwood'}. Poured in small studio batches with sustainable botanical waxes and braided cotton wicks.`,
      scentPyramidCopy: {
        top: 'Awakening high notes that greet you the instant you enter the room.',
        heart: 'A rich, complex core that blossoms as the melt pool deepens.',
        base: 'Lingering, comforting foundation notes that anchor the space for hours.',
      },
      packagingLabelText: `HAND-POURED SOY CANDLE\nLUMINA ARTISAN STUDIO\n${candleName || 'AMBER & BOTANICALS'}\nNotes of ${(scentNotes || 'Cedarwood, Warm Amber, Bergamot').toUpperCase()}\nNet Wt. 8 oz / 227g | Approx 50 Hour Burn Time`,
      socialCaption: `A quiet invitation to slow down. ✨ Our new small-batch pour is infused with ${scentNotes || 'warm amber and smoked cedarwood'}. Hand-poured with pure botanical wax for a clean, long-lasting flame. Available now in the studio. #ArtisanCandles #CandleCraft #SlowLiving #LuminaArtisan`,
    });
  }

  try {
    const prompt = `You are the Lead Creative Director and Copywriter for luxury candle atelier "Lumina Artisan".
Generate luxury marketing and packaging copy for:
Candle Concept: "${candleName || 'Artisan Candle'}"
Scent Notes: "${scentNotes || 'Lavender, Cedarwood, Amber'}"
Aesthetic Mood: "${mood || 'Editorial luxury boutique, calm warm minimalist'}"
Target Audience: "${targetAudience || 'Connoisseurs of fine fragrance and bespoke interiors'}"

Return ONLY a JSON response:
{
  "collectionName": "Collection title",
  "candleNames": ["Name 1", "Name 2", "Name 3", "Name 4"],
  "romanceStory": "Evocative, sensory-rich romance copy for website product page (75-100 words)",
  "scentPyramidCopy": {
    "top": "Poetic description of top notes",
    "heart": "Poetic description of middle notes",
    "base": "Poetic description of base notes"
  },
  "packagingLabelText": "Text formatted for a luxury front and back jar label with net weight, notes, and burn time",
  "socialCaption": "Engaging Instagram/TikTok launch caption with curated hashtags"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (err: any) {
    console.error('Marketing generator error:', err);
    return res.status(500).json({ error: err.message || 'Failed to generate copy' });
  }
});

// Start server with Vite middleware in dev or static files in prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Lumina Artisan server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
