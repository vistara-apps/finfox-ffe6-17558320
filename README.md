
# FinFox - Your AI CFO

A Base MiniApp that acts as your personal AI CFO, proactively hunting down hidden fees, negotiating recurring bills, and providing actionable financial insights.

## Features

- **Automated Fee Detection & Alerting**: Scans linked financial accounts to identify and flag unnecessary bank fees, subscription overcharges, and hidden service charges
- **Agentic Bill Negotiation**: Leverages AI agents to automatically negotiate lower rates on recurring bills such as internet, phone, and insurance
- **Personal CFO Dashboard**: A consolidated view within the Base MiniApp frame showing key financial metrics, spending overview, identified savings, upcoming bills, and alerts
- **Intelligent Spending Insights**: AI-driven suggestions on how to optimize spending, identify new savings opportunities, and create smarter budgets

## Tech Stack

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Base (Ethereum L2)
- **MiniApp**: Base MiniKit for Farcaster integration
- **Wallet**: OnchainKit for wallet management
- **AI**: OpenAI GPT-4 for intelligent financial analysis
- **State Management**: React Query for data fetching

## Getting Started

1. **Clone and install dependencies**:
```bash
git clone <repository-url>
cd finfox-miniapp
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env.local
```

Fill in your API keys:
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
- `OPENAI_API_KEY`: Your OpenAI API key for AI features
- Other optional keys for extended functionality

3. **Run the development server**:
```bash
npm run dev
```

4. **Open the app**:
Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Onboarding**: Complete the guided onboarding flow to understand FinFox capabilities
2. **Connect Wallet**: Use your Base wallet for enhanced features
3. **Dashboard**: View detected fees, negotiated bills, and savings summary
4. **AI Chat**: Interact with your AI CFO for personalized financial advice
5. **Take Action**: Dispute fees and authorize bill negotiations with simple taps

## Design System

The app uses a carefully crafted design system with:

- **Colors**: Dark theme with accent colors for different financial states
- **Typography**: Clean, readable text hierarchy
- **Motion**: Smooth transitions and micro-interactions
- **Components**: Reusable financial cards, action buttons, and notifications

## API Integration

- **OpenAI**: Powers AI-driven fee detection and bill negotiation
- **Base RPC**: Blockchain interactions for wallet features
- **MiniKit**: Farcaster integration for notifications and social features

## Development

### Key Components

- `FinancialDashboard`: Main dashboard showing financial overview
- `AgentChat`: AI chat interface for financial assistance
- `FinancialCard`: Reusable card component for financial data
- `ActionButton`: Consistent button component with variants
- `OnboardingFlow`: Guided introduction to app features

### Project Structure

```
app/
├── components/          # Reusable UI components
├── api/                # API routes for AI chat and data
├── globals.css         # Global styles with design tokens
├── page.tsx           # Main app page
├── layout.tsx         # App layout and metadata
└── providers.tsx      # Context providers
```

## Business Model

- **Freemium**: Core fee detection is free
- **Micro-transactions**: Small fee (5-10%) for successful bill negotiations
- **Premium Features**: Advanced analytics and deeper insights

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For support, please open an issue on GitHub or contact the development team.
