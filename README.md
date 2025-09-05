# CardSearch.pro

A production-ready MVP for searching and comparing trading card prices across multiple marketplaces. Built with modern web technologies and designed for speed and scalability.

## Features

- **Universal Search**: Search trading card listings with intelligent query parsing
- **Multi-Marketplace Support**: Currently supports eBay with architecture for future marketplace expansion
- **Advanced Filtering**: Filter by price range, date range, condition, auction type, grader, grade, and more
- **Active & Sold Listings**: Toggle between current market listings and historical sold data
- **Search Management**: Save searches and manage recent search history
- **Responsive Design**: Optimized for desktop and mobile devices
- **Dark Theme**: Modern dark interface with green accent colors

## Tech Stack

### Frontend
- **Next.js 14** (App Router) with TypeScript
- **Material-UI v6** with custom dark theme
- **TanStack Query** for data fetching and caching
- **Zustand** for client-side state management
- **Zod** for runtime type validation

### Backend
- **Next.js API Routes** for server-side logic
- **Prisma ORM** with SQLite (development) / PostgreSQL (production)
- **Axios** for external API communication
- **Rate limiting** by IP address

### Data Sources
- **eBay Developer APIs**: Browse API (active listings) and Finding API (sold listings)
- **Typed adapters** for marketplace abstraction
- **Server-side proxy** to protect API credentials

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- eBay Developer Account (for API access)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/fjeffkirk/cardsearch.pro.git
cd cardsearch.pro
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# eBay API Configuration
EBAY_CLIENT_ID=your_ebay_client_id
EBAY_CLIENT_SECRET=your_ebay_client_secret
EBAY_ENV=PRODUCTION
EBAY_SCOPE=https://api.ebay.com/oauth/api_scope https://api.ebay.com/oauth/api_scope/buy.marketplace.insights

# Database
DATABASE_URL=file:./dev.db

# Optional
REDIS_URL=
MEILISEARCH_HOST=
MEILISEARCH_KEY=
```

4. Initialize the database:
```bash
npx prisma migrate dev --name init
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages and API routes
│   ├── api/               # Server-side API endpoints
│   ├── results/           # Search results page
│   └── page.tsx           # Homepage
├── components/            # Reusable React components
├── lib/                   # Utility libraries and configurations
│   ├── adapters/          # Marketplace API adapters
│   ├── ebay/             # eBay-specific API logic
│   └── ...
└── styles/               # Global CSS styles
```

## API Architecture

### Unified Search Endpoint
- **GET /api/search**: Single endpoint for all marketplace searches
- **Query validation**: Zod schemas ensure type safety
- **Rate limiting**: IP-based throttling to prevent abuse
- **Caching**: Results cached with TTL for performance

### Marketplace Adapters
- **Abstracted interface**: Common API for all marketplaces
- **eBay adapter**: Production-ready eBay integration
- **Mock adapters**: Placeholder implementations for future marketplaces
- **Type safety**: Full TypeScript coverage

## Database Schema

### SavedSearch
- User-saved search queries with filters
- Local storage for MVP (anonymous users)

### ResultCache
- Cached API responses with TTL
- Improves performance and reduces API calls

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `EBAY_CLIENT_ID` | eBay Developer Program Client ID | Yes |
| `EBAY_CLIENT_SECRET` | eBay Developer Program Client Secret | Yes |
| `EBAY_ENV` | eBay environment (SANDBOX/PRODUCTION) | Yes |
| `DATABASE_URL` | Database connection string | Yes |
| `REDIS_URL` | Redis connection for caching | No |
| `MEILISEARCH_HOST` | Search engine host | No |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please open an issue on GitHub or contact the development team.