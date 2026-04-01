# Vida Operations Control Center

Real-time content operations dashboard for the Vida Brain 8-agent fleet. Built with Next.js 14, Supabase, and Chart.js.

## Overview

The Vida Operations Control Center provides a comprehensive web interface to monitor and manage the 8-agent content operations fleet. It tracks content through the full pipeline from research to publication, monitors agent health and activity, manages publishing schedules across 7 social platforms, and maintains brand voice consistency.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth (Email/Password, Magic Links)
- **Charting**: Chart.js + React-ChartJS-2
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Features

### Dashboard Pages

1. **Mission Control** - Overview dashboard with KPIs, pipeline flow, agent status
2. **Research Hub** - Evidence gathering, research task management, quality grading
3. **Content Pipeline** - Kanban board, content staging, format/platform analytics
4. **Voice & Brand** - Voice profile management, vocabulary standards, review tracking
5. **Social Command** - 7-platform publishing, schedule management, engagement tracking
6. **Engagement Monitor** - Social response tracking, sentiment analysis, escalation queue
7. **Agent Fleet** - Real-time agent status, health metrics, communication logs
8. **Schedule & Calendar** - Weekly publishing calendar, slot management, cadence tracking

### Technical Features

- Server-side data fetching (Server Components)
- Real-time subscription support via Supabase Realtime
- Protected routes with middleware auth
- Responsive sidebar navigation
- Vida Brain color palette (forest, sage, amber, cream)
- Production-ready error handling and loading states

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account and project

### Installation

1. Clone and install dependencies:

```bash
cd vida-brain/app
npm install
```

2. Set up environment variables:

```bash
cp .env.local.example .env.local
```

3. Configure `.env.local` with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000/Vida](http://localhost:3000/Vida)

## Database Schema

The application expects the following Supabase tables:

- `profiles` - User profiles with tier/role
- `content_packages` - Content items through pipeline stages
- `platform_publications` - Social platform publications
- `agent_tasks` - Task assignments and tracking
- `agent_heartbeats` - Agent health/status updates
- `agent_handoffs` - Agent-to-agent communication log
- `publishing_schedule` - Publishing schedules
- `schedule_slots` - Time slots for publishing
- `social_responses` - Social media responses/comments
- `voice_profiles` - Brand voice definitions
- `voice_reviews` - Content voice compliance reviews
- `research_evidence` - Research evidence items
- `research_vertical` - Research categorization

See the SQL migration file for complete schema definition.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── globals.css          # Tailwind directives & custom CSS
│   ├── login/
│   │   └── page.tsx         # Authentication page
│   └── dashboard/
│       ├── layout.tsx       # Sidebar & main nav
│       ├── page.tsx         # Mission Control
│       ├── research/        # Research Hub
│       ├── content/         # Content Pipeline
│       ├── voice/           # Voice & Brand
│       ├── social/          # Social Command
│       ├── engagement/       # Engagement Monitor
│       ├── agents/          # Agent Fleet
│       └── schedule/        # Schedule & Calendar
├── components/
│   └── ui/
│       ├── KpiCard.tsx      # KPI display component
│       ├── StatusBadge.tsx  # Status badge component
│       ├── PipelineChart.tsx # Chart.js wrapper
│       ├── AgentCard.tsx    # Agent status card
│       ├── ContentCard.tsx  # Content item card
│       └── PlatformIcon.tsx # Platform icons
├── lib/
│   ├── types.ts             # TypeScript types for all tables
│   ├── supabase/
│   │   ├── client.ts        # Browser Supabase client
│   │   ├── server.ts        # Server Supabase client
│   │   └── middleware.ts    # Auth middleware
│   └── hooks/
│       └── useRealtime.ts   # Realtime subscription hooks
└── middleware.ts            # Next.js middleware for auth
```

## Styling

The app uses the Vida Brain color palette defined in `tailwind.config.ts`:

- **Forest**: `#1B4332` (primary, sidebar)
- **Forest Light**: `#2D5A45` (sidebar accent)
- **Sage**: `#4A7C59` (secondary accents)
- **Sage Light**: `#6B9F78` (hover states)
- **Amber**: `#D4A574` (highlights, CTAs)
- **Amber Light**: `#E8C9A0` (hover/light states)
- **Cream**: `#FAF7F2` (background)
- **Cream Dark**: `#F0EDE6` (borders, subtle sections)

## Deployment

### Vercel

The app is configured for Vercel deployment at `kaiminsights.com/Vida`:

1. Connect your GitHub repo to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy - the `basePath: '/Vida'` in `next.config.js` handles routing

### Build

```bash
npm run build
npm start
```

## API Routes

The application is primarily server-side rendered. Client-side data fetching uses the Supabase client for real-time subscriptions.

## Authentication

- Magic link sign-in (email OTP)
- Email/password sign-in
- Session management via Supabase Auth
- Protected routes redirect to `/Vida/login`

## Development

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

### Watch Mode

Development server with hot reload:

```bash
npm run dev
```

## Real-Time Features

The app supports real-time updates via Supabase Realtime:

- Agent heartbeat updates
- Task status changes
- Content package modifications
- Social response tracking

Use the `useRealtime` hook to subscribe to changes:

```typescript
const { data, isConnected } = useRealtime(
  'agent_heartbeats',
  (newData) => console.log('Update:', newData),
  'status=eq.online'
);
```

## Troubleshooting

### Auth Issues
- Ensure Supabase auth is configured in your project
- Check that session cookies are being set correctly
- Verify redirect URLs in Supabase settings

### Database Connection
- Verify `NEXT_PUBLIC_SUPABASE_URL` and keys are correct
- Ensure all required tables exist in your database
- Check Supabase RLS policies if queries return empty results

### Build Errors
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`
- Ensure all environment variables are set
- Check TypeScript errors: `npm run type-check`

## Performance Notes

- Server components fetch data at build/request time
- Client components use React Query patterns for client-side caching
- Real-time subscriptions are debounced to prevent excessive updates
- Images and assets should be stored in Supabase Storage

## Security

- All routes except `/login` require authentication
- Middleware enforces session refresh
- Supabase RLS policies control data access
- No sensitive data in URLs (uses cookies for auth)
- Environment variables are never exposed to client

## Contributing

Follow these patterns for consistency:

- Server components for data fetching
- Client components for interactivity
- TypeScript strict mode enabled
- Tailwind for all styling
- Custom hooks in `src/lib/hooks/`

## License

Internal - Vida Brain Operations
