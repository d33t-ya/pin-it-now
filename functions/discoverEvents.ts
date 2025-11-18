import { createClientFromRequest } from 'npm:@base44/sdk@0.8.4';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    
    // Verify admin access
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Fixed locations: Bothell, Snohomish, Mill Creek
    const locations = [
      { name: "Bothell, WA", lat: 47.7623, lng: -122.2054 },
      { name: "Snohomish, WA", lat: 47.9129, lng: -122.0982 },
      { name: "Mill Creek, WA", lat: 47.8601, lng: -122.2043 }
    ];

    const currentDate = new Date().toISOString().split('T')[0];
    
    // Get Google API credentials
    const GOOGLE_API_KEY = Deno.env.get('GOOGLE_SEARCH_API_KEY');
    const GOOGLE_CX = Deno.env.get('GOOGLE_SEARCH_ENGINE_ID');

    // Step 2: First, gather raw data from Google Custom Search API
    const allDiscoveredEvents = [];
    
    for (const location of locations) {
      // Step 2a: Use Google Custom Search API - Targeted event sites + Social Media
      const searchQueries = [
        // General searches
        `events in ${location.name} ${new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`,
        `things to do ${location.name} this weekend`,
        `${location.name} community events calendar`,
        
        // Specialized event listing sites
        `site:eventful.com ${location.name}`,
        `site:meetup.com ${location.name}`,
        `site:allevents.in ${location.name}`,
        `site:visitseattle.org ${location.name} events`,
        
        // Local government and community sites
        `site:gov ${location.name} events`,
        `site:bothellwa.gov events`,
        `site:snohomishwa.gov events`,
        `site:cityofmillcreek.com events`,
        
        // Social media specific
        `site:instagram.com ${location.name} event`,
        `site:facebook.com/events ${location.name}`,
        `site:tiktok.com ${location.name} event`,
        
        // Local news and community boards
        `site:patch.com ${location.name} events`,
        `site:nextdoor.com ${location.name}`,
        
        // Specific event types
        `${location.name} farmers market`,
        `${location.name} festival`,
        `${location.name} concert`,
        `${location.name} family event`
      ];
      
      let rawWebContent = `TODAY'S DATE: ${currentDate}\nLOCATION: ${location.name}\n\nSEARCH RESULTS:\n\n`;
      
      for (const query of searchQueries) {
        try {
          // Google Custom Search API call
          const searchUrl = `https://www.googleapis.com/customsearch/v1?key=${GOOGLE_API_KEY}&cx=${GOOGLE_CX}&q=${encodeURIComponent(query)}&num=10`;
          const response = await fetch(searchUrl);
          const data = await response.json();
          
          if (data.items) {
            rawWebContent += `\n--- Search: "${query}" ---\n`;
            for (const item of data.items) {
              rawWebContent += `\nTitle: ${item.title}\n`;
              rawWebContent += `URL: ${item.link}\n`;
              rawWebContent += `Snippet: ${item.snippet}\n`;
              
              // Extract additional metadata
              if (item.pagemap?.metatags?.[0]) {
                const meta = item.pagemap.metatags[0];
                if (meta['og:description']) {
                  rawWebContent += `Description: ${meta['og:description']}\n`;
                }
                if (meta['og:title']) {
                  rawWebContent += `OG Title: ${meta['og:title']}\n`;
                }
              }
              
              // Extract structured data if available
              if (item.pagemap?.event) {
                rawWebContent += `Structured Event Data: ${JSON.stringify(item.pagemap.event)}\n`;
              }
              
              rawWebContent += `---\n`;
            }
          }
        } catch (error) {
          console.error(`Google Search error for "${query}":`, error);
          rawWebContent += `\n--- Search: "${query}" ---\nError fetching results\n`;
        }
      }
      
      // Step 2b: Use OpenAI to PARSE the scraped content (no web search)
      const parsingPrompt = `You are an event-extraction AI. You ONLY analyze content provided below — you do NOT search the internet.

Your job:
1. Identify events occurring in the real world
2. Only return events in: ${location.name}
3. Only events happening AFTER ${currentDate}
4. Extract this structure for each event:

{
  "title": "event name",
  "description": "1-2 sentence description",
  "date": "YYYY-MM-DD (must be after ${currentDate})",
  "time": "HH:MM in 24-hour format",
  "end_time": "HH:MM if available",
  "location_name": "venue name",
  "address": "full street address",
  "latitude": actual_latitude_number,
  "longitude": actual_longitude_number,
  "price": number_or_0_if_free,
  "is_free": true_or_false,
  "event_url": "source URL where event was found",
  "category": "pet_friendly|music|food|garage_sale|religious|sports|arts|community|other",
  "age_range": "all_ages|family_friendly|13+|18+|21+",
  "keywords": ["keyword1", "keyword2"],
  "is_family_friendly": true,
  "organizer_contact": "email or phone if found"
}

Return JSON object with "events" array. Only family-friendly events. Max 15 events.

Here is the scraped content:
${rawWebContent}`;

      const result = await base44.integrations.Core.InvokeLLM({
        prompt: parsingPrompt,
        add_context_from_internet: false,
        response_json_schema: {
          type: "object",
          properties: {
            events: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  date: { type: "string" },
                  time: { type: "string" },
                  end_time: { type: "string" },
                  location_name: { type: "string" },
                  address: { type: "string" },
                  latitude: { type: "number" },
                  longitude: { type: "number" },
                  price: { type: "number" },
                  is_free: { type: "boolean" },
                  event_url: { type: "string" },
                  category: { type: "string" },
                  age_range: { type: "string" },
                  keywords: { type: "array", items: { type: "string" } },
                  is_family_friendly: { type: "boolean" },
                  organizer_contact: { type: "string" }
                }
              }
            }
          }
        }
      });

      if (result.events && Array.isArray(result.events)) {
        const futureEvents = result.events.filter(e => e.date >= currentDate);
        allDiscoveredEvents.push(...futureEvents);
      }
    }

    const discoveredEvents = allDiscoveredEvents;

    // Step 3: Check for duplicates and save events
    const existingEvents = await base44.asServiceRole.entities.Event.list();
    const savedEvents = [];
    const skippedDuplicates = [];

    for (const eventData of discoveredEvents) {
      // Check for duplicates based on title, date, and location
      const isDuplicate = existingEvents.some(existing => 
        existing.title.toLowerCase() === eventData.title.toLowerCase() &&
        existing.date === eventData.date &&
        existing.location_name.toLowerCase() === eventData.location_name.toLowerCase()
      );

      if (isDuplicate) {
        skippedDuplicates.push(eventData.title);
        continue;
      }

      // No image generation for AI events
      const imageUrl = "";

      // Create event
      const newEvent = await base44.asServiceRole.entities.Event.create({
        title: eventData.title,
        description: eventData.description,
        image_url: imageUrl,
        date: eventData.date,
        time: eventData.time,
        end_time: eventData.end_time || null,
        location_name: eventData.location_name,
        address: eventData.address,
        zipcode: null,
        latitude: eventData.latitude,
        longitude: eventData.longitude,
        category: eventData.category,
        is_free: eventData.is_free,
        price: eventData.price || 0,
        age_range: eventData.age_range,
        is_pet_friendly: eventData.category === 'pet_friendly',
        external_url: eventData.event_url,
        organizer_contact: eventData.organizer_contact || null,
        source_type: 'ai',
        keywords: eventData.keywords || [],
        view_count: 0,
        interested_count: 0,
        cool_count: 0,
        never_count: 0,
        reactions: [],
        saved_by: []
      });

      // Create AI metadata
      await base44.asServiceRole.entities.AIEventMetadata.create({
        event_id: newEvent.id,
        source: 'scraped',
        source_url: eventData.event_url,
        discovered_at: new Date().toISOString(),
        last_synced: new Date().toISOString(),
        quality_score: 85,
        safety_score: 95,
        ai_confidence: 0.9,
        extracted_keywords: eventData.keywords || [],
        requires_review: false,
        approved_by: user.email,
        approved_at: new Date().toISOString()
      });

      savedEvents.push(newEvent);
    }

    // Step 4: Auto-cleanup old events
    const now = new Date();
    const oldEvents = existingEvents.filter(event => {
      try {
        const eventDate = new Date(event.date);
        return eventDate < now;
      } catch {
        return false;
      }
    });

    for (const oldEvent of oldEvents) {
      await base44.asServiceRole.entities.Event.delete(oldEvent.id);
    }

    return Response.json({
      success: true,
      discovered: discoveredEvents.length,
      saved: savedEvents.length,
      duplicates: skippedDuplicates.length,
      cleaned: oldEvents.length,
      events: savedEvents.map(e => ({
        id: e.id,
        title: e.title,
        date: e.date,
        location: e.location_name,
        url: e.external_url
      }))
    });

  } catch (error) {
    console.error('Event discovery error:', error);
    return Response.json({ 
      error: error.message,
      success: false 
    }, { status: 500 });
  }
});