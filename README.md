# ContentSynth AI

A Base Mini App for content remixing and social media optimization.

## Features

- **Snippet Extractor**: Extract key information from URLs or text
- **Format Shifter**: Convert content for different social platforms
- **Tone Adjuster**: Adapt content tone for target audiences
- **Contextual Rephraser**: Reword content for specific contexts

## Tech Stack

- Next.js 15 with TypeScript
- OnchainKit for Base integration
- OpenRouter for LLM access
- Tailwind CSS for styling
- Farcaster Frame support

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your API keys:
   - `OPENROUTER_API_KEY`: Get from OpenRouter
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Get from Coinbase Developer Platform

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Input Content**: Paste your content or URL
2. **Select Format**: Choose output format (Farcaster, Twitter, LinkedIn, etc.)
3. **Choose Tone**: Select target tone (casual, professional, witty, etc.)
4. **Extract (Optional)**: Highlight specific sections to focus on
5. **Remix**: Generate optimized content for 1 credit
6. **Copy & Share**: Use the remixed content across platforms

## Business Model

- **Micro-transactions**: $0.05 per content remix
- **Credit System**: Start with 25 free credits
- **Bulk Discounts**: Available for frequent users

## API Endpoints

- `/api/remix` - Content remixing endpoint
- `/api/frame` - Farcaster frame interactions
- `/api/og` - Open graph image generation

## Deployment

Deploy to Vercel or any Next.js compatible platform:

```bash
npm run build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details
