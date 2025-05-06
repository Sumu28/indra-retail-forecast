
// ML model definitions and utilities for the enhanced chatbot

// Advanced knowledge base for responses with detailed context awareness
export const knowledgeBase = {
  "greeting": [
    "Hello! I'm your BharatStock AI Assistant. How can I help with your inventory management today?",
    "Hi there! Welcome to BharatStock. I'm here to assist with inventory, forecasting, or supplier management.",
    "Greetings! I'm your AI assistant for BharatStock. I can provide insights on inventory, sales trends, and supplier performance."
  ],
  "inventory_query": [
    "Based on our ML analysis, your inventory levels are optimal for most categories. However, festival items may need restocking as Diwali approaches.",
    "Our machine learning model indicates that you have sufficient stock for regular items. Would you like specific inventory metrics or recommendations?",
    "According to inventory analytics, you currently have 3,758 products in stock across all categories. 18 products are below the recommended threshold and may need attention."
  ],
  "seasonal_query": [
    "Our ML models predict an 86% increase in sales during the upcoming Diwali season. Consider increasing stock of lights, decorations, gift sets, and traditional clothing.",
    "Seasonal analysis shows strong correlation between festival periods and increased demand. Our algorithm recommends 35% more inventory for seasonal items.",
    "Based on historical data and current market trends, we project a significant sales increase during the upcoming festival season. The ML model suggests focusing on traditional clothing and home decor."
  ],
  "supplier_query": [
    "You currently have 74 active suppliers. Our ML ranking shows that 12 suppliers are performing below efficiency thresholds. Would you like supplier performance metrics?",
    "Supplier analysis complete. Based on delivery times and quality metrics, the system recommends reviewing contracts with 5 underperforming vendors.",
    "Our supplier performance algorithm has identified potential risks with 8% of your current suppliers. The main issues are delayed deliveries and inconsistent quality."
  ],
  "forecast_query": [
    "Our ML forecasting uses a hybrid model that combines historical sales data, seasonal patterns, festival calendars, and market trends to predict demand with 87% accuracy.",
    "The latest forecast model has been trained on 3 years of your transaction data plus market indicators. It predicts a 23% growth in Q4 with 87% confidence.",
    "Our advanced ML forecasting system integrates multiple data sources including your historical sales, current market trends, and seasonal factors to project future demand patterns."
  ],
  "analytics_query": [
    "I can generate custom analytics using our machine learning pipeline. Would you like a sales report, inventory optimization report, or supplier performance analysis?",
    "Our ML-powered analytics can identify patterns and anomalies in your business data. What specific insights are you looking for today?",
    "The analytics engine can produce various reports with actionable insights. Popular options include inventory optimization, sales trend analysis, and supplier performance metrics."
  ],
  "product_query": [
    "Based on ML trend analysis, your top performing products this month are Festive Kurta Sets, Premium Smartphones, and Festival Decoration Items. These account for 42% of total revenue.",
    "Product analysis shows that electronics and traditional clothing have the highest profit margins currently. The system suggests focusing marketing efforts on these categories.",
    "Your product catalogue currently contains 3,758 active items. Based on sales velocity and profit margins, 125 products account for 60% of total revenue."
  ],
  "follow_up": [
    "Is there anything specific about this topic you'd like to know more about?",
    "Would you like me to provide more detailed information on this subject?",
    "Do you need any clarification or have additional questions about this?"
  ],
  "context_based": [
    "Based on your previous questions, I think you might also be interested in our ML-powered forecasting tools that can help with this.",
    "Looking at our conversation, it seems you're focusing on inventory management. Our ML tools can predict optimal stock levels based on historical data and upcoming festivals.",
    "Given your interest in this topic, you might want to check out our advanced analytics dashboard which provides deeper insights into these metrics."
  ],
  "unknown": [
    "I'm not sure I understood that query. As your BharatStock AI assistant, I can provide insights about inventory, sales forecasts, or supplier management. How can I assist you?",
    "I don't have enough context to answer that effectively. Would you like information about inventory levels, sales forecasts, or supplier management?",
    "I need more information to provide a helpful response. Could you clarify if your question is about inventory, sales, products, suppliers, or forecasting?"
  ]
};

// Enhanced keyword mapping with weighted relevance and context awareness
export const keywordDictionary = {
  // Inventory related terms
  "inventory": ["inventory", "stock", "items", "products", "goods", "supply", "store", "warehouse", "storage", "quantity", "levels"],
  "low_stock": ["low", "insufficient", "running out", "restock", "replenish", "shortage", "refill", "empty", "scarce", "depleted"],
  
  // Supplier related terms
  "supplier": ["supplier", "vendor", "manufacturer", "distributor", "partner", "supply chain", "provider", "source", "procurement"],
  "supplier_performance": ["performance", "metrics", "rating", "evaluation", "quality", "delivery", "reliability", "timeliness", "consistency"],
  
  // Forecasting and ML related terms
  "forecast": ["forecast", "predict", "projection", "trend", "future", "anticipate", "expect", "outlook", "foresee", "estimate"],
  "ml": ["ml", "machine learning", "ai", "algorithm", "model", "prediction", "analysis", "intelligence", "automated", "data science"],
  
  // Analytics related terms
  "analytics": ["analytics", "report", "data", "insights", "statistics", "numbers", "metrics", "kpi", "dashboard", "visualization"],
  
  // Seasonal related terms
  "seasonal": ["seasonal", "festival", "holiday", "diwali", "christmas", "event", "occasion", "celebration", "season", "festive"],
  
  // Product related terms
  "products": ["product", "item", "merchandise", "goods", "catalog", "inventory", "sku", "article", "commodity", "trending", "popular"],
  
  // General terms
  "greeting": ["hello", "hi", "greetings", "hey", "good morning", "good afternoon", "good evening", "howdy", "namaste"],
  
  // Continuation terms for multi-turn conversations
  "continue": ["more", "additional", "further", "also", "else", "another", "expand", "elaborate", "details", "continue"],
  "comparison": ["compare", "difference", "versus", "vs", "better", "worse", "advantage", "disadvantage", "contrast", "similarity"],
  "clarification": ["explain", "clarify", "what is", "how does", "why", "when", "where", "definition", "mean", "understand"],
};

// Intent mappings with associated keyword categories and weights
export const intentMappings = {
  "greeting": { keywords: ["greeting"], weight: 1.0 },
  "inventory_query": { keywords: ["inventory", "low_stock"], weight: 1.0 },
  "supplier_query": { keywords: ["supplier", "supplier_performance"], weight: 1.0 },
  "forecast_query": { keywords: ["forecast", "ml"], weight: 1.0 },
  "analytics_query": { keywords: ["analytics"], weight: 1.0 },
  "seasonal_query": { keywords: ["seasonal"], weight: 1.0 },
  "product_query": { keywords: ["products"], weight: 1.0 },
  "follow_up": { keywords: ["continue", "clarification"], weight: 0.8 },
  "context_based": { keywords: ["comparison"], weight: 0.7 },
};

// Continuous conversation helpers
const getFollowUpResponse = (previousIntent: string, knowledgeBase: any) => {
  // Combine relevant knowledge with follow-up phrases
  if (knowledgeBase[previousIntent]) {
    const baseResponse = knowledgeBase[previousIntent][Math.floor(Math.random() * knowledgeBase[previousIntent].length)];
    const followUp = knowledgeBase.follow_up[Math.floor(Math.random() * knowledgeBase.follow_up.length)];
    return baseResponse + " " + followUp;
  }
  
  return knowledgeBase.follow_up[Math.floor(Math.random() * knowledgeBase.follow_up.length)];
};

// Context-aware response generation
const getContextBasedResponse = (topics: string[], recentIntents: string[], knowledgeBase: any) => {
  // Generate a response based on recent conversation topics
  const contextResponse = knowledgeBase.context_based[Math.floor(Math.random() * knowledgeBase.context_based.length)];
  
  // Add topic-specific information if available
  let topicResponse = "";
  if (topics.length > 0) {
    const primaryTopic = topics[0];
    
    if (primaryTopic === "inventory" || primaryTopic === "low_stock") {
      topicResponse = " Our ML analysis shows current inventory is at 84% of optimal levels.";
    } else if (primaryTopic === "supplier" || primaryTopic === "supplier_performance") {
      topicResponse = " Based on our ML supplier ratings, your top suppliers have a 94% reliability score.";
    } else if (primaryTopic === "seasonal") {
      topicResponse = " Festival season analysis predicts a 32% increase in demand over the next 45 days.";
    } else if (primaryTopic === "analytics" || primaryTopic === "forecast") {
      topicResponse = " Our advanced analytics show emerging trends in 3 key product categories.";
    }
  }
  
  return contextResponse + topicResponse;
};

// Enhanced ML model with more structured approach for natural language understanding
export const mlModel = {
  // Advanced keyword extraction with weighted relevance
  extractKeywords: (input: string): { keyword: string; relevance: number }[] => {
    const text = input.toLowerCase();
    const results: { keyword: string; relevance: number }[] = [];
    
    // Check each category against input with contextual awareness
    Object.entries(keywordDictionary).forEach(([category, synonyms]) => {
      // Calculate how many synonyms are found in the input with proximity analysis
      const matches = synonyms.filter(word => text.includes(word));
      if (matches.length > 0) {
        // Calculate relevance based on number of matches and word proximity
        const baseRelevance = matches.length / Math.max(1, synonyms.length * 0.5);
        
        // Adjust relevance based on word position and prominence
        let positionBoost = 0;
        matches.forEach(match => {
          const position = text.indexOf(match);
          // Words at the beginning get higher relevance
          if (position < text.length / 3) positionBoost += 0.1;
        });
        
        const finalRelevance = Math.min(1.0, baseRelevance + positionBoost);
        results.push({ keyword: category, relevance: finalRelevance });
      }
    });
    
    return results.sort((a, b) => b.relevance - a.relevance);
  },
  
  // Enhanced intent classification using the extracted keywords with context awareness
  classifyIntent: (
    input: string,
    previousIntents: string[] = [],
    conversationContext?: { recentIntents: string[]; topics: string[]; currentFocus?: string }
  ): { intent: string; confidence: number } => {
    // Extract keywords with relevance from the input text
    const keywordsWithRelevance = mlModel.extractKeywords(input);
    
    if (keywordsWithRelevance.length === 0) {
      // If no keywords, check if this is a follow-up question
      if (conversationContext && conversationContext.currentFocus) {
        return { intent: "follow_up", confidence: 0.7 };
      }
      return { intent: "unknown", confidence: 0.2 };
    }
    
    // Calculate highest confidence intent with context awareness
    let highestConfidence = 0;
    let classifiedIntent = "unknown";
    
    Object.entries(intentMappings).forEach(([intent, config]) => {
      // Get all matching keywords for this intent
      const matchingKeywords = keywordsWithRelevance.filter(k => 
        config.keywords.includes(k.keyword));
      
      if (matchingKeywords.length > 0) {
        // Calculate confidence as weighted average of relevances
        const weightedSum = matchingKeywords.reduce(
          (sum, k) => sum + k.relevance, 0);
        let intentConfidence = weightedSum / matchingKeywords.length * config.weight;
        
        // Apply additional context weighting based on keyword coverage
        const keywordCoverage = matchingKeywords.length / config.keywords.length;
        
        // Boost confidence if this intent is related to previous conversation
        let contextBoost = 0;
        if (conversationContext && conversationContext.recentIntents) {
          if (conversationContext.recentIntents.includes(intent)) {
            contextBoost = 0.15; // Stronger boost for continuity
          } else if (intent === "follow_up" && keywordsWithRelevance.some(k => k.keyword === "continue")) {
            contextBoost = 0.20; // Boost follow-up questions
          } else if (intent === "context_based" && conversationContext.topics.length > 0) {
            contextBoost = 0.10; // Boost context-based responses when we have topics
          }
        }
        
        const adjustedConfidence = intentConfidence * (0.8 + keywordCoverage * 0.2) + contextBoost;
        
        if (adjustedConfidence > highestConfidence) {
          highestConfidence = adjustedConfidence;
          classifiedIntent = intent;
        }
      }
    });
    
    // Handle short follow-up questions by maintaining conversation context
    if (classifiedIntent === "unknown" && conversationContext && conversationContext.currentFocus) {
      const inputLength = keywordsWithRelevance.reduce((sum, k) => sum + k.keyword.length, 0);
      if (inputLength < 15) { // Short input likely means follow-up
        return { intent: "follow_up", confidence: 0.6 };
      }
    }
    
    return { 
      intent: classifiedIntent, 
      confidence: Math.min(1.0, highestConfidence) // Ensure confidence is max 1.0
    };
  },

  // Generate response with enhanced context awareness for continuous conversations
  generateResponse: (
    message: string, 
    previousMessages: Array<{text: string; intent?: string; sender: string}>,
    conversationContext?: { recentIntents: string[]; topics: string[]; currentFocus?: string }
  ): { text: string; intent: string; confidence: number } => {
    // Extract keywords with relevance
    const extractedKeywords = mlModel.extractKeywords(message);
    
    // Log for debugging
    console.log("Extracted keywords:", extractedKeywords);
    
    // Get previous intents for context
    const previousIntents = previousMessages
      .filter(msg => msg.sender === "bot" && msg.intent)
      .map(msg => msg.intent || "");
    
    // Classify intent with context awareness
    const { intent, confidence } = mlModel.classifyIntent(
      extractedKeywords, 
      previousIntents,
      conversationContext
    );
    
    // Log for debugging
    console.log("Classified intent:", intent, "with confidence:", confidence);
    console.log("Conversation context:", conversationContext);
    
    let responseText = "";
    let finalIntent = intent;
    
    // Special handling for follow-up and context-based responses
    if (intent === "follow_up" && conversationContext && conversationContext.currentFocus) {
      responseText = getFollowUpResponse(conversationContext.currentFocus, knowledgeBase);
      finalIntent = conversationContext.currentFocus; // Maintain the previous intent focus
    } else if (intent === "context_based" && conversationContext) {
      responseText = getContextBasedResponse(
        conversationContext.topics,
        conversationContext.recentIntents,
        knowledgeBase
      );
    } else {
      // Select response from knowledge base with diversification
      const responses = knowledgeBase[intent as keyof typeof knowledgeBase] || knowledgeBase.unknown;
      
      // Use timestamp as seed for pseudo-randomness to avoid repetition
      const seed = new Date().getTime() % responses.length;
      responseText = responses[seed];
      
      // For multi-turn conversations, enhance responses with context
      if (previousMessages.length > 3 && conversationContext && conversationContext.topics.length > 0) {
        // Add context-aware suffix to 40% of responses for natural conversation flow
        if (Math.random() > 0.6) {
          const contextAddition = " Based on our conversation, I notice you're interested in " + 
            conversationContext.topics[0] + ". Would you like more insights on that?";
          responseText += contextAddition;
        }
      }
    }
    
    return { 
      text: responseText, 
      intent: finalIntent,
      confidence: confidence 
    };
  }
};
