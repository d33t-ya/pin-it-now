import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, AlertTriangle, DollarSign, Zap, Database, Shield, Calendar, Settings } from "lucide-react";

export default function AIEventAggregationPlan() {
  return (
    <div className="space-y-6">
      <Card className="clay-card rounded-3xl border-2 border-purple-300">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Zap className="w-6 h-6 text-yellow-500" />
            AI Event Aggregation System - Development Plan
          </CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Complete architecture and implementation roadmap
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="architecture">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="architecture">Architecture</TabsTrigger>
              <TabsTrigger value="apis">APIs & Cost</TabsTrigger>
              <TabsTrigger value="workflow">Workflow</TabsTrigger>
              <TabsTrigger value="mvp">MVP Plan</TabsTrigger>
            </TabsList>

            {/* Architecture Tab */}
            <TabsContent value="architecture" className="space-y-6">
              <Section title="System Architecture" icon={Database}>
                <div className="space-y-4">
                  <SubSection title="1. Event Discovery Layer">
                    <ul className="list-disc pl-6 space-y-2">
                      <li><strong>Multi-Source Aggregation:</strong> Parallel API calls to multiple event sources</li>
                      <li><strong>Web Scraping Module:</strong> Puppeteer/Playwright for sites without APIs</li>
                      <li><strong>Rate Limiting:</strong> Respect API limits, queue management</li>
                      <li><strong>Geo-Location Service:</strong> Convert addresses to coordinates</li>
                    </ul>
                  </SubSection>

                  <SubSection title="2. AI Processing Pipeline">
                    <ul className="list-disc pl-6 space-y-2">
                      <li><strong>LLM Integration:</strong> GPT-4 for event parsing, categorization, description enhancement</li>
                      <li><strong>Content Moderation:</strong> OpenAI Moderation API for safety checks</li>
                      <li><strong>Image Processing:</strong> Vision API for photo validation</li>
                      <li><strong>Duplicate Detection:</strong> Embeddings + cosine similarity (title, location, date)</li>
                      <li><strong>Quality Scoring:</strong> ML model to rate event completeness (0-100)</li>
                    </ul>
                  </SubSection>

                  <SubSection title="3. Storage & Database">
                    <ul className="list-disc pl-6 space-y-2">
                      <li><strong>Event Records:</strong> Existing Event entity + new fields</li>
                      <li><strong>AI Metadata:</strong> New AIEventMetadata entity for tracking</li>
                      <li><strong>Vector Store:</strong> Pinecone/Weaviate for embeddings (duplicate detection)</li>
                      <li><strong>Job Queue:</strong> Redis for background tasks</li>
                    </ul>
                  </SubSection>

                  <SubSection title="4. Automation & Scheduling">
                    <ul className="list-disc pl-6 space-y-2">
                      <li><strong>Cron Jobs:</strong> Daily scan (3 AM), weekly cleanup, hourly updates</li>
                      <li><strong>Background Workers:</strong> Separate process for long-running jobs</li>
                      <li><strong>Manual Triggers:</strong> Admin dashboard control</li>
                    </ul>
                  </SubSection>
                </div>
              </Section>

              <Section title="Database Schema Changes" icon={Database}>
                <div className="bg-slate-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                  {`// New Entity: AIEventMetadata
{
  "event_id": "string",
  "source": "eventbrite | facebook | scraped",
  "source_url": "string",
  "discovered_at": "date-time",
  "last_updated": "date-time",
  "quality_score": "number (0-100)",
  "moderation_flags": ["string"],
  "duplicate_check_hash": "string",
  "ai_confidence": "number (0-1)",
  "requires_review": "boolean",
  "approved_by": "string (admin email)",
  "raw_data": "object"
}

// Event Entity - Additional Fields
{
  "source_type": "ai | user",
  "external_id": "string",
  "last_synced": "date-time",
  "auto_updated": "boolean"
}`}
                </div>
              </Section>
            </TabsContent>

            {/* APIs & Cost Tab */}
            <TabsContent value="apis" className="space-y-6">
              <Section title="Recommended APIs & Data Sources" icon={Zap}>
                <div className="space-y-4">
                  <ApiCard 
                    name="Eventbrite API" 
                    cost="Free (10k requests/day)"
                    features={["Comprehensive event data", "Categories & tags", "Ticket info", "High-quality images"]}
                    rating={5}
                  />
                  <ApiCard 
                    name="Ticketmaster Discovery API" 
                    cost="Free (5k requests/day)"
                    features={["Major events & concerts", "Venue details", "Pricing tiers", "Artist info"]}
                    rating={4}
                  />
                  <ApiCard 
                    name="Facebook Events API" 
                    cost="Free (rate limited)"
                    features={["Community events", "Local gatherings", "RSVP counts", "Limited after 2018"]}
                    rating={3}
                    notes="Requires page access tokens, limited data"
                  />
                  <ApiCard 
                    name="Meetup API" 
                    cost="Free for basic"
                    features={["Community meetups", "Group events", "RSVP data", "Categories"]}
                    rating={4}
                  />
                  <ApiCard 
                    name="Google Places API" 
                    cost="$0.032 per request"
                    features={["Local business events", "Photos", "Reviews", "Coordinates"]}
                    rating={3}
                    notes="Better for venues than events"
                  />
                  <ApiCard 
                    name="OpenAI GPT-4" 
                    cost="$0.03/1k input, $0.06/1k output"
                    features={["Event parsing", "Categorization", "Description enhancement", "Moderation"]}
                    rating={5}
                  />
                  <ApiCard 
                    name="Web Scraping (Custom)" 
                    cost="Server costs (~$50/mo)"
                    features={["Municipal calendars", "Library events", "Parks & rec", "Local venues"]}
                    rating={3}
                    notes="Legal considerations, maintenance required"
                  />
                </div>
              </Section>

              <Section title="Cost Projection (10k Users)" icon={DollarSign}>
                <div className="grid md:grid-cols-2 gap-4">
                  <CostCard 
                    tier="MVP Version"
                    monthly="$150-300"
                    breakdown={[
                      "OpenAI API: $100-200",
                      "Server/Workers: $50",
                      "APIs: Free tiers",
                      "Storage: $20"
                    ]}
                  />
                  <CostCard 
                    tier="Full Production"
                    monthly="$500-1000"
                    breakdown={[
                      "OpenAI API: $300-500",
                      "Vector DB (Pinecone): $70",
                      "Workers (Heroku/AWS): $150",
                      "APIs: $100",
                      "Storage: $50",
                      "Monitoring: $30"
                    ]}
                  />
                </div>
                <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    <strong>Note:</strong> Costs scale with event volume. At 10k users with 100 new events/day, expect 3-5k AI requests daily.
                  </p>
                </div>
              </Section>
            </TabsContent>

            {/* Workflow Tab */}
            <TabsContent value="workflow" className="space-y-6">
              <Section title="Event Ingestion Workflow" icon={Calendar}>
                <div className="space-y-4">
                  <WorkflowStep 
                    number={1}
                    title="Discovery & Collection"
                    description="AI scans multiple sources for events within radius"
                    details={[
                      "Query Eventbrite, Ticketmaster, Meetup APIs",
                      "Scrape local government event calendars",
                      "Check Facebook Events (if available)",
                      "Aggregate results into raw event objects"
                    ]}
                  />
                  <WorkflowStep 
                    number={2}
                    title="Data Extraction & Normalization"
                    description="Parse and standardize event data"
                    details={[
                      "Extract: title, description, date, time, location, price",
                      "Geocode addresses to lat/lng",
                      "Download and validate images",
                      "Convert to unified schema"
                    ]}
                  />
                  <WorkflowStep 
                    number={3}
                    title="AI Enhancement & Categorization"
                    description="LLM improves quality and adds metadata"
                    details={[
                      "Generate better descriptions if missing",
                      "Auto-categorize (music, food, sports, etc.)",
                      "Assign age ranges based on content",
                      "Extract keywords for search",
                      "Calculate quality score (0-100)"
                    ]}
                  />
                  <WorkflowStep 
                    number={4}
                    title="Duplicate Detection"
                    description="Prevent duplicate events"
                    details={[
                      "Generate embedding from title + location + date",
                      "Search vector DB for similar events (>0.9 similarity)",
                      "If duplicate found: merge data, update existing",
                      "If new: continue to moderation"
                    ]}
                  />
                  <WorkflowStep 
                    number={5}
                    title="Safety & Moderation"
                    description="AI checks for inappropriate content"
                    details={[
                      "OpenAI Moderation API scan",
                      "Check for scam keywords (free iPhone, click here, etc.)",
                      "Validate event makes sense (valid date, location)",
                      "If suspicious: flag for admin review",
                      "If safe: continue to publishing"
                    ]}
                  />
                  <WorkflowStep 
                    number={6}
                    title="Publishing or Review Queue"
                    description="Event goes live or awaits approval"
                    details={[
                      "High confidence (>90%): Auto-publish to platform",
                      "Medium confidence (70-90%): Flag for quick review",
                      "Low confidence (<70%): Hold in review queue",
                      "Create AIEventMetadata record",
                      "Schedule follow-up sync (24h)"
                    ]}
                  />
                  <WorkflowStep 
                    number={7}
                    title="Ongoing Maintenance"
                    description="Keep events up-to-date"
                    details={[
                      "Daily: Re-check all AI events for updates",
                      "Weekly: Remove expired events (past date + 1 day)",
                      "Monthly: Re-validate external URLs",
                      "Update changed details (price, time, description)"
                    ]}
                  />
                </div>
              </Section>
            </TabsContent>

            {/* MVP Plan Tab */}
            <TabsContent value="mvp" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="clay-card rounded-2xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      MVP Version (2-3 weeks)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Eventbrite API integration only</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Basic GPT-4 categorization</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Simple duplicate check (title match)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Manual trigger only (no cron)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>All events require admin approval</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Basic admin dashboard UI</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Hardcoded location (Seattle)</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="clay-card rounded-2xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-purple-500" />
                      Full Version (6-8 weeks)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span>5+ API sources + web scraping</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span>Vector DB for smart duplicate detection</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span>Automated daily cron jobs</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span>Auto-publish high confidence events</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span>Full moderation pipeline</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span>Automatic event updates & cleanup</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span>Multi-location support</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Zap className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span>Advanced analytics & reporting</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Section title="Implementation Priority" icon={Settings}>
                <div className="space-y-3">
                  <PriorityItem priority="P0" title="Core Event Discovery" description="Eventbrite API + basic GPT-4 parsing" />
                  <PriorityItem priority="P0" title="Admin Dashboard" description="View, approve/reject AI events" />
                  <PriorityItem priority="P1" title="Duplicate Detection" description="Prevent duplicate events" />
                  <PriorityItem priority="P1" title="Moderation Pipeline" description="Safety checks before publishing" />
                  <PriorityItem priority="P2" title="Additional APIs" description="Ticketmaster, Meetup, etc." />
                  <PriorityItem priority="P2" title="Automation" description="Daily cron jobs" />
                  <PriorityItem priority="P3" title="Web Scraping" description="Local government sites" />
                  <PriorityItem priority="P3" title="Vector DB" description="Advanced duplicate detection" />
                </div>
              </Section>

              <div className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-purple-600" />
                  Legal & Safety Considerations
                </h4>
                <ul className="text-sm space-y-1 list-disc pl-6">
                  <li>Respect robots.txt when scraping</li>
                  <li>Attribute event sources (link back)</li>
                  <li>COPPA compliance for children's events</li>
                  <li>GDPR if storing user location data</li>
                  <li>API terms of service compliance</li>
                  <li>Regular moderation audits</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

function Section({ title, icon: Icon, children }) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold flex items-center gap-2 text-gray-800 dark:text-gray-200">
        {Icon && <Icon className="w-5 h-5 text-purple-600" />}
        {title}
      </h3>
      {children}
    </div>
  );
}

function SubSection({ title, children }) {
  return (
    <div>
      <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">{title}</h4>
      {children}
    </div>
  );
}

function ApiCard({ name, cost, features, rating, notes }) {
  return (
    <div className="p-4 border border-purple-200 dark:border-purple-800 rounded-lg">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h4 className="font-semibold text-gray-800 dark:text-gray-200">{name}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">{cost}</p>
        </div>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < rating ? "text-yellow-500" : "text-gray-300"}>★</span>
          ))}
        </div>
      </div>
      <ul className="text-sm space-y-1 mb-2">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2">
            <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>
      {notes && (
        <p className="text-xs text-orange-600 dark:text-orange-400 mt-2">⚠️ {notes}</p>
      )}
    </div>
  );
}

function CostCard({ tier, monthly, breakdown }) {
  return (
    <div className="p-4 border-2 border-purple-300 dark:border-purple-700 rounded-lg">
      <div className="text-center mb-4">
        <h4 className="font-semibold text-gray-800 dark:text-gray-200">{tier}</h4>
        <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{monthly}</p>
        <p className="text-xs text-gray-500">per month</p>
      </div>
      <ul className="text-sm space-y-1">
        {breakdown.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <DollarSign className="w-3 h-3 text-green-500 flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function WorkflowStep({ number, title, description, details }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
          {number}
        </div>
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-gray-800 dark:text-gray-200">{title}</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{description}</p>
        <ul className="text-sm space-y-1 list-disc pl-4">
          {details.map((d, i) => (
            <li key={i} className="text-gray-600 dark:text-gray-400">{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PriorityItem({ priority, title, description }) {
  const colors = {
    P0: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    P1: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
    P2: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    P3: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400"
  };
  
  return (
    <div className="flex items-center gap-3 p-3 bg-white/50 dark:bg-slate-800/50 rounded-lg">
      <Badge className={`${colors[priority]} px-2 py-1 text-xs font-bold`}>{priority}</Badge>
      <div>
        <p className="font-medium text-gray-800 dark:text-gray-200">{title}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
      </div>
    </div>
  );
}