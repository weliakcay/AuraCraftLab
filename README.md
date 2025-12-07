# 🔮 AuraCraftLab

A modern numerology application that calculates and displays personalized numerology insights based on your name and birth date. Built with React, TypeScript, and Vite.

## ✨ Features

- **Numerology Calculator**: Calculate your life path number, expression number, and soul urge number
- **Archetypes**: Discover your unique archetype based on numerological calculations
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Powered by Gemini AI**: Advanced AI integration for personalized insights

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Gemini API Key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:weliakcay/AuraCraftLab.git
   cd AuraCraftLab
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env.local`
   - Add your Gemini API key:
     ```env
     GEMINI_API_KEY=your_api_key_here
     ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📦 Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Google Gemini AI** - AI-powered insights

## 📝 Project Structure

```
AuraCraftLab/
├── components/          # React components
│   ├── InputSection.tsx
│   ├── HeroResult.tsx
│   ├── GridResult.tsx
│   └── Footer.tsx
├── utils/              # Utility functions
│   └── numerology.ts
├── constants.ts        # App constants and archetypes
├── types.ts           # TypeScript type definitions
├── App.tsx            # Main app component
└── index.tsx          # Entry point
```

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |

Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Veli Akçay**
- GitHub: [@weliakcay](https://github.com/weliakcay)

---

Made with ❤️ by Veli Akçay
