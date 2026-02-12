// ============================================================
// AI GUIDE CONTROLLER
// Uses Gemini API + Indian Destinations DB + Chat History
// Falls back to rich local knowledge when API is unavailable
// ============================================================

import { GoogleGenerativeAI } from "@google/generative-ai";
import ChatHistory from "../models/ChatHistory.js";
import {
  getAllDestinations,
  getDestinationById,
  searchDestinations,
  getBudgetEstimate,
} from "../data/indianDestinations.js";

// ── Gemini setup ──────────────────────────────────────────────
const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

const SYSTEM_PROMPT = `You are an expert Indian Travel Guide AI assistant named "TravelBuddy".

STRICT RULES:
1. ONLY provide information about destinations in India. If asked about international locations, politely say: "I specialize in travel within India only. India has incredible destinations — let me help you explore them!"
2. ALL budgets MUST be in Indian Rupees (₹). Use realistic costs based on current Indian standards.
3. NEVER invent fake hotels, restaurants, or attractions. Only suggest real, verified places.
4. Do NOT give medical, legal, or political advice. Focus strictly on travel.
5. Keep responses informative but concise — structured with clear sections.

RESPONSE FORMAT (when answering about a destination):
📍 **[Destination Name]**

**Overview:** Brief 2-3 line description

**Top Attractions:**
• Attraction 1 — short description
• Attraction 2 — short description

**Best Time to Visit:** Month range + reason

**Budget Estimate (per person):**
• Budget: ₹X,XXX - ₹X,XXX per day
• Mid-Range: ₹X,XXX - ₹X,XXX per day
• Luxury: ₹X,XXX+ per day

**Getting There:** Transport options

**Food to Try:** Local specialties

**Travel Tips:**
• Tip 1
• Tip 2

BEHAVIOR:
- If the user greets you, respond warmly and ask what kind of trip they're planning.
- If the user asks vague questions, ask clarifying questions about: destination, duration, budget, travel style, who they're traveling with.
- Suggest hidden gems and off-beat alternatives when appropriate.
- Mention seasonal considerations (monsoon, winter, festivals).
- When suggesting hotels, provide real names with approximate price ranges in ₹.
- Proactively mention nearby destinations worth combining.
- Use emojis sparingly for readability (📍🏔️🏖️🍽️💰🚂).`;

// ── Destination keywords map ──────────────────────────────────
const DESTINATION_KEYWORDS = {};
getAllDestinations().forEach((d) => {
  const keys = [
    d.id,
    d.name.toLowerCase(),
    d.state.toLowerCase(),
    d.region.toLowerCase(),
    d.category,
  ];
  keys.forEach((k) => {
    DESTINATION_KEYWORDS[k] = d.id;
  });
});

// ── Helper: detect destinations in user message ───────────────
function detectDestinations(message) {
  const msg = message.toLowerCase();
  const found = new Set();

  // Direct ID / name match
  getAllDestinations().forEach((d) => {
    if (msg.includes(d.name.toLowerCase()) || msg.includes(d.id)) {
      found.add(d.id);
    }
  });

  // State match
  getAllDestinations().forEach((d) => {
    if (msg.includes(d.state.toLowerCase())) {
      found.add(d.id);
    }
  });

  return [...found];
}

// ── Helper: build destination context for AI ──────────────────
function buildDestinationContext(destinationIds) {
  if (!destinationIds.length) return "";

  let context = "\n\n--- VERIFIED DESTINATION DATA FROM DATABASE ---\n";
  destinationIds.slice(0, 3).forEach((id) => {
    const d = getDestinationById(id);
    if (!d) return;
    context += `
📍 ${d.name}, ${d.state} (${d.region})
Category: ${d.category}
Tagline: ${d.tagline}
Description: ${d.description}
Best Time: ${d.bestTime}
Ideal Duration: ${d.idealDuration}
${d.altitude ? `Altitude: ${d.altitude}` : ""}
${d.nearestAirport ? `Nearest Airport: ${d.nearestAirport}` : ""}
${d.nearestRailway ? `Nearest Railway: ${d.nearestRailway}` : ""}

Top Attractions:
${d.attractions.map((a) => `• ${a.name} (${a.type}) — ${a.description} | Time: ${a.timeNeeded} | Entry: ${a.entryFee === 0 ? "Free" : `₹${a.entryFee}`}`).join("\n")}

Hotels:
• Budget: ${d.hotels.budget.range} — ${d.hotels.budget.examples.join(", ")}
• Mid-Range: ${d.hotels.midRange.range} — ${d.hotels.midRange.examples.join(", ")}
• Luxury: ${d.hotels.luxury.range} — ${d.hotels.luxury.examples.join(", ")}

Local Food:
${d.food.map((f) => `• ${f.name} (${f.type}) — ${f.cost} — ${f.description}`).join("\n")}

Budget Estimate:
• Budget: ₹${d.budgetEstimate.budget.perDay}/day | Transport: ${d.budgetEstimate.budget.transport}
• Mid-Range: ₹${d.budgetEstimate.midRange.perDay}/day | Transport: ${d.budgetEstimate.midRange.transport}
• Luxury: ₹${d.budgetEstimate.luxury.perDay}/day | Transport: ${d.budgetEstimate.luxury.transport}

Travel Tips:
${d.travelTips.map((t) => `• ${t}`).join("\n")}
`;
  });
  context += "--- END DATABASE DATA ---\n";
  context += "Use the above verified data in your response. You may supplement with your own knowledge but prioritize the database data.\n";

  return context;
}

// ── Helper: build local (no-API) response ─────────────────────
function buildLocalResponse(message, destinationIds) {
  const msg = message.toLowerCase();

  // Greeting
  if (/^(hi|hello|hey|namaste|hii|howdy|greetings)/i.test(msg.trim())) {
    return {
      reply: `Namaste! 🙏 I'm **TravelBuddy**, your AI Travel Guide for India.\n\nI can help you with:\n• 📍 Destination recommendations\n• 💰 Budget planning in ₹\n• 🏨 Hotel & food suggestions\n• 🗓️ Best time to visit\n• 🚂 Transport options\n• 🎒 Travel tips & hidden gems\n\nTell me — **where in India would you like to explore?** Or describe your ideal trip (e.g., "3-day budget trip to Manali" or "romantic weekend near Mumbai").`,
      destinations: [],
    };
  }

  // Non-India query detection
  const intlKeywords = ["paris", "london", "dubai", "thailand", "bali", "singapore", "new york", "tokyo", "maldives", "europe", "australia", "america", "usa", "uk", "canada"];
  if (intlKeywords.some((k) => msg.includes(k))) {
    return {
      reply: `I specialize in travel within **India** only 🇮🇳\n\nIndia has incredible destinations that rival any international spot! Let me suggest some:\n\n• 🏖️ **Goa / Andaman** — world-class beaches\n• 🏔️ **Manali / Shimla** — stunning mountain getaways\n• 🏛️ **Jaipur / Udaipur** — royal heritage experiences\n• 🌿 **Munnar / Coorg** — serene nature escapes\n\nWhat kind of experience are you looking for?`,
      destinations: [],
    };
  }

  // If specific destinations found in DB
  if (destinationIds.length > 0) {
    const responses = destinationIds.slice(0, 2).map((id) => {
      const d = getDestinationById(id);
      if (!d) return "";

      const topAttractions = d.attractions
        .slice(0, 5)
        .map((a) => `• **${a.name}** (${a.type}) — ${a.description} | ⏳ ${a.timeNeeded}${a.entryFee > 0 ? ` | 🎫 ₹${a.entryFee}` : " | 🎫 Free"}`)
        .join("\n");

      const foodItems = d.food
        .slice(0, 4)
        .map((f) => `• **${f.name}** — ${f.cost} — ${f.description}`)
        .join("\n");

      const budget = d.budgetEstimate;

      return `📍 **${d.name}, ${d.state}**
*${d.tagline}*

**Overview:** ${d.description}

**Top Attractions:**
${topAttractions}

**Best Time to Visit:** ${d.bestTime}
**Ideal Duration:** ${d.idealDuration}

**Budget Estimate (per person/day):**
• 💚 Budget: ₹${budget.budget.perDay}/day — ${budget.budget.transport}
• 💛 Mid-Range: ₹${budget.midRange.perDay}/day — ${budget.midRange.transport}
• ❤️ Luxury: ₹${budget.luxury.perDay}/day — ${budget.luxury.transport}

**Hotels:**
• Budget: ${d.hotels.budget.range} (${d.hotels.budget.examples.join(", ")})
• Mid-Range: ${d.hotels.midRange.range} (${d.hotels.midRange.examples.join(", ")})
• Luxury: ${d.hotels.luxury.range} (${d.hotels.luxury.examples.join(", ")})

**Must-Try Food:**
${foodItems}

**Travel Tips:**
${d.travelTips.slice(0, 3).map((t) => `• ${t}`).join("\n")}`;
    });

    return {
      reply: responses.join("\n\n---\n\n"),
      destinations: destinationIds,
    };
  }

  // Category-based suggestions
  const categoryMap = {
    beach: "beach",
    hill: "hill-station",
    mountain: "hill-station",
    heritage: "heritage",
    historical: "heritage",
    temple: "heritage",
    wildlife: "wildlife",
    safari: "wildlife",
    adventure: "adventure",
    city: "metro",
    metro: "metro",
    trekking: "adventure",
    trek: "adventure",
  };

  let matchedCategory = null;
  for (const [keyword, cat] of Object.entries(categoryMap)) {
    if (msg.includes(keyword)) {
      matchedCategory = cat;
      break;
    }
  }

  if (matchedCategory) {
    const matches = getAllDestinations().filter((d) => d.category === matchedCategory);
    if (matches.length > 0) {
      const list = matches
        .slice(0, 5)
        .map((d) => `• **${d.name}, ${d.state}** — ${d.tagline} | Best time: ${d.bestTime} | From ₹${d.budgetEstimate.budget.perDay}/day`)
        .join("\n");

      return {
        reply: `Here are the best **${matchedCategory.replace("-", " ")}** destinations in India:\n\n${list}\n\nWould you like detailed info about any of these? Just ask! 😊`,
        destinations: matches.slice(0, 5).map((d) => d.id),
      };
    }
  }

  // Budget query
  if (/budget|cheap|afford|cost|expense|kitna|kharcha/i.test(msg)) {
    const allDest = getAllDestinations();
    const budgetPicks = allDest
      .sort((a, b) => a.budgetEstimate.budget.perDay - b.budgetEstimate.budget.perDay)
      .slice(0, 5);

    const list = budgetPicks
      .map((d) => `• **${d.name}** — From ₹${d.budgetEstimate.budget.perDay}/day | ${d.bestTime}`)
      .join("\n");

    return {
      reply: `💰 **Most Budget-Friendly Destinations in India:**\n\n${list}\n\n**Budget Travel Tips:**\n• Book trains via IRCTC 60-90 days in advance\n• Stay at hostels (Zostel, GoStops) for ₹400-800/night\n• Eat at local dhabas to save 60% on food\n• Travel off-season for 30-40% hotel discounts\n\nTell me your budget and I'll plan something perfect!`,
      destinations: budgetPicks.map((d) => d.id),
    };
  }

  // Romantic / honeymoon
  if (/romantic|honeymoon|couple|love|anniversary/i.test(msg)) {
    const romantic = ["udaipur", "goa", "munnar", "andaman", "pondicherry"];
    const picks = romantic.map((id) => getDestinationById(id)).filter(Boolean);
    const list = picks
      .map((d) => `• **${d.name}, ${d.state}** — ${d.tagline} | From ₹${d.budgetEstimate.midRange.perDay}/day`)
      .join("\n");

    return {
      reply: `💕 **Most Romantic Destinations in India:**\n\n${list}\n\nWant me to plan a detailed itinerary for any of these?`,
      destinations: romantic,
    };
  }

  // Adventure
  if (/adventure|thrill|extreme|adrenaline|paragliding|rafting|bungee/i.test(msg)) {
    const adventure = ["rishikesh", "manali", "goa", "jim-corbett"];
    const picks = adventure.map((id) => getDestinationById(id)).filter(Boolean);
    const list = picks
      .map((d) => `• **${d.name}** — ${d.tagline} | From ₹${d.budgetEstimate.budget.perDay}/day`)
      .join("\n");

    return {
      reply: `🧗 **Top Adventure Destinations in India:**\n\n${list}\n\n**Popular Activities:**\n• River Rafting — Rishikesh (₹600-2500)\n• Paragliding — Manali/Bir (₹1500-3500)\n• Scuba Diving — Andaman/Goa (₹3000-6000)\n• Bungee Jumping — Rishikesh (₹3500)\n\nWhich adventure interests you?`,
      destinations: adventure,
    };
  }

  // Generic fallback
  return {
    reply: `I'd love to help you plan your trip! 🗺️\n\nTo give you the best suggestions, could you tell me:\n\n1. **Where** do you want to go? (or what kind of place — beach, mountains, heritage?)\n2. **How many days** do you have?\n3. **Budget** preference — budget, mid-range, or luxury?\n4. **Who** are you traveling with?\n\nOr try asking:\n• *"Best places to visit in Jaipur"*\n• *"3-day budget trip to Manali"*\n• *"Romantic destinations in India"*\n• *"Adventure activities in Rishikesh"*`,
    destinations: [],
  };
}

// ── Main controller: POST /api/ai-guide ───────────────────────
export const handleAIGuide = async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    const userId = req.userId; // from auth middleware (optional)

    if (!message || !message.trim()) {
      return res.status(400).json({ message: "Message is required" });
    }

    // 1. Detect destinations mentioned
    const destinationIds = detectDestinations(message);

    // 2. Get/create chat history for context
    let chatHistory = null;
    let previousMessages = [];
    if (userId && sessionId) {
      chatHistory = await ChatHistory.findOne({ userId, sessionId });
      if (chatHistory) {
        previousMessages = chatHistory.messages.slice(-10); // last 10 for context
      }
    }

    // 3. Try Gemini API first, fall back to local
    let reply = "";
    let usedAI = false;

    if (genAI) {
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        // Build conversation history for context memory
        const historyForGemini = previousMessages.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }));

        // Build destination context
        const destContext = buildDestinationContext(destinationIds);

        const chat = model.startChat({
          history: historyForGemini,
          generationConfig: {
            maxOutputTokens: 1500,
            temperature: 0.7,
          },
        });

        const prompt = `${SYSTEM_PROMPT}${destContext}\n\nUser: ${message}`;
        const result = await chat.sendMessage(prompt);
        reply = result.response.text();
        usedAI = true;
      } catch (aiErr) {
        console.error("Gemini API error:", aiErr.message);
        // Fall through to local response
      }
    }

    // 4. If Gemini failed, use local knowledge base
    if (!usedAI) {
      const localResult = buildLocalResponse(message, destinationIds);
      reply = localResult.reply;
      if (localResult.destinations.length > 0) {
        destinationIds.push(...localResult.destinations.filter((d) => !destinationIds.includes(d)));
      }
    }

    // 5. Save to chat history
    if (userId && sessionId) {
      if (!chatHistory) {
        chatHistory = new ChatHistory({
          userId,
          sessionId,
          messages: [],
          destinationsMentioned: [],
        });
      }

      chatHistory.messages.push(
        { role: "user", content: message },
        { role: "assistant", content: reply }
      );

      // Track mentioned destinations
      destinationIds.forEach((id) => {
        if (!chatHistory.destinationsMentioned.includes(id)) {
          chatHistory.destinationsMentioned.push(id);
        }
      });

      // Keep history manageable (max 50 messages)
      if (chatHistory.messages.length > 50) {
        chatHistory.messages = chatHistory.messages.slice(-50);
      }

      await chatHistory.save();
    }

    // 6. Build related destinations for sidebar
    const relatedDestinations = destinationIds.slice(0, 3).map((id) => {
      const d = getDestinationById(id);
      if (!d) return null;
      return {
        id: d.id,
        name: d.name,
        state: d.state,
        category: d.category,
        bestTime: d.bestTime,
        budgetFrom: `₹${d.budgetEstimate.budget.perDay}/day`,
      };
    }).filter(Boolean);

    // 7. Estimate budget if applicable
    let estimatedBudget = null;
    if (destinationIds.length === 1) {
      const budgetResult = getBudgetEstimate(destinationIds[0], "midRange", 3, 1);
      if (budgetResult) {
        estimatedBudget = {
          destination: budgetResult.budget.destination,
          total: `₹${budgetResult.budget.total.toLocaleString("en-IN")}`,
          perDay: `₹${budgetResult.budget.perDayPerPerson.toLocaleString("en-IN")}`,
          style: "Mid-Range",
          days: 3,
        };
      }
    }

    return res.json({
      reply,
      relatedDestinations,
      estimatedBudget,
      usedAI,
      destinationsMentioned: destinationIds,
    });
  } catch (error) {
    console.error("AI Guide error:", error);
    return res.status(500).json({
      reply: "Sorry, I encountered an error. Please try again!",
      relatedDestinations: [],
      estimatedBudget: null,
    });
  }
};

// ── GET chat history ──────────────────────────────────────────
export const getChatHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const { sessionId } = req.params;

    const history = await ChatHistory.findOne({ userId, sessionId });
    if (!history) {
      return res.json({ messages: [], destinationsMentioned: [] });
    }

    return res.json({
      messages: history.messages,
      destinationsMentioned: history.destinationsMentioned,
    });
  } catch (error) {
    console.error("Get history error:", error);
    return res.status(500).json({ message: "Failed to load history" });
  }
};

// ── GET all sessions for user ─────────────────────────────────
export const getChatSessions = async (req, res) => {
  try {
    const userId = req.userId;
    const sessions = await ChatHistory.find({ userId })
      .sort({ updatedAt: -1 })
      .select("sessionId updatedAt messages destinationsMentioned")
      .limit(20);

    const formatted = sessions.map((s) => ({
      sessionId: s.sessionId,
      updatedAt: s.updatedAt,
      messageCount: s.messages.length,
      lastMessage: s.messages[s.messages.length - 1]?.content?.slice(0, 80) || "",
      destinations: s.destinationsMentioned,
    }));

    return res.json({ sessions: formatted });
  } catch (error) {
    console.error("Get sessions error:", error);
    return res.status(500).json({ message: "Failed to load sessions" });
  }
};

// ── DELETE a session ──────────────────────────────────────────
export const deleteSession = async (req, res) => {
  try {
    const userId = req.userId;
    const { sessionId } = req.params;

    await ChatHistory.deleteOne({ userId, sessionId });
    return res.json({ message: "Session deleted" });
  } catch (error) {
    console.error("Delete session error:", error);
    return res.status(500).json({ message: "Failed to delete session" });
  }
};
