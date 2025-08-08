# Phone Compare करो

A comprehensive smartphone comparison platform built for the Indian market, featuring Hindi-English bilingual interface and real-time price tracking across major Indian retailers.

## 🇮🇳 Features

- **Bilingual Interface**: Hindi-English mixed UI with Devanagari script support
- **Price Comparison**: Real-time pricing from Amazon.in, Flipkart, Croma, and more
- **Smart Search**: Advanced filtering by brand, price, specifications
- **Phone Comparison**: Side-by-side comparison of up to 4 phones
- **Indian Market Focus**: INR pricing, Indian retailers, festival deals
- **Responsive Design**: Mobile-first approach for Indian users

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom Indian color palette
- **Database**: Supabase (PostgreSQL)
- **State Management**: React Context API
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd phone-compare-karo
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your Supabase credentials to `.env`:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. Run database migrations:
```bash
npx supabase db reset
```

6. Start the development server:
```bash
npm run dev
```

## 📱 Database Schema

The application uses three core tables:

- **phones**: Store phone specifications, images, and metadata
- **retailers**: Indian market retailers with display names and URLs
- **prices**: Real-time price tracking with INR pricing and discounts

## 🎨 Design System

- **Primary Color**: Saffron Orange (#FF9933) - representing the Indian flag
- **Secondary Color**: Navy Blue (#000080) - representing trust and reliability
- **Typography**: Inter for English, Noto Sans Devanagari for Hindi
- **Spacing**: 8px grid system for consistent layouts

## 🌐 Internationalization

The app supports:
- English interface elements
- Hindi CTAs and cultural elements
- Mixed Hindi-English navigation
- INR currency formatting
- Indian date/time formats

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── services/           # API services
├── context/            # React context providers
├── types/              # TypeScript type definitions
├── data/               # Mock data and constants
└── lib/                # Utility libraries
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Indian smartphone market data
- Tailwind CSS for styling
- Supabase for backend services
- React community for excellent tooling