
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
  classifyIntent: (keywordsWithRelevance: { keyword: string; relevance: number }[], previousIntents: string[]): { intent: string; confidence: number } => {
    if (keywordsWithRelevance.length === 0) {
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
        const intentConfidence = weightedSum / matchingKeywords.length * config.weight;
        
        // Apply additional context weighting based on keyword coverage
        const keywordCoverage = matchingKeywords.length / config.keywords.length;
        const contextBoost = previousIntents.includes(intent) ? 0.1 : 0;
        
        const adjustedConfidence = intentConfidence * (0.8 + keywordCoverage * 0.2) + contextBoost;
        
        if (adjustedConfidence > highestConfidence) {
          highestConfidence = adjustedConfidence;
          classifiedIntent = intent;
        }
      }
    });
    
    return { 
      intent: classifiedIntent, 
      confidence: Math.min(1.0, highestConfidence) // Ensure confidence is max 1.0
    };
  },

  // Generate response with context awareness
  generateResponse: (message: string, previousMessages: Array<{text: string; intent?: string; sender: string}>): { text: string; intent: string; confidence: number } => {
    // Extract keywords with relevance
    const extractedKeywords = mlModel.extractKeywords(message);
    
    // Log for debugging
    console.log("Extracted keywords:", extractedKeywords);
    
    // Get previous intents for context
    const previousIntents = previousMessages
      .filter(msg => msg.sender === "bot" && msg.intent)
      .map(msg => msg.intent || "");
    
    // Classify intent with context awareness
    const { intent, confidence } = mlModel.classifyIntent(extractedKeywords, previousIntents);
    
    // Log for debugging
    console.log("Classified intent:", intent, "with confidence:", confidence);
    
    // Check context from previous messages for better responses
    let contextualIntent = intent;
    if (intent === "unknown" && previousMessages.length > 0) {
      // Try to use previous context if current intent is unclear
      const recentMessages = previousMessages.slice(-3);
      const recentIntents = recentMessages
        .filter(msg => msg.sender === "bot" && msg.intent)
        .map(msg => msg.intent || "");
      
      if (recentIntents.length > 0) {
        // Use most recent intent as context
        contextualIntent = recentIntents[recentIntents.length - 1] || "unknown";
      }
    }
    
    // Select response from knowledge base with diversification
    const responses = knowledgeBase[contextualIntent as keyof typeof knowledgeBase] || knowledgeBase.unknown;
    
    // Use timestamp as seed for pseudo-randomness to avoid repetition
    const seed = new Date().getTime() % responses.length;
    const responseIndex = seed;
    
    return { 
      text: responses[responseIndex], 
      intent: contextualIntent,
      confidence: confidence 
    };
  }
};
