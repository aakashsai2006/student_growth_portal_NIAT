# Copilot Instructions - NxtWave Learning Dashboard

## Project Overview
A React + TypeScript learning dashboard for tracking educational progress across subjects (React JS, Node JS, Gen AI, DSA). Features include roadmap tracking, quiz system, streak counter, and dark mode support.

## Tech Stack & Commands
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom `primary` color palette and `shadow-soft`/`shadow-card` utilities
- **Routing**: React Router v6 (`react-router-dom`)
- **Dev**: `npm run dev` | **Build**: `npm run build` | **Preview**: `npm run preview`

## Architecture

### Context-Based State Management
All global state lives in `src/context/` using React Context + hooks pattern:
- `ThemeContext` - Dark/light/system theme with localStorage persistence (`nxtwave_theme`)
- `UserContext` - User profile with localStorage (`nxtwave_user`)  
- `RoadmapContext` - Learning progress, streak tracking (`nxtwave_roadmap`, `nxtwave_streak`)

**Pattern**: Each context exports a Provider and a custom hook (e.g., `useTheme`, `useUser`, `useRoadmap`)

### Component Structure
- Reusable components in `src/components/` with barrel export via `index.ts`
- Import components as: `import { Button, Card, Navbar } from '../components'`
- Components use variant props pattern: `variant?: 'primary' | 'secondary'`, `size?: 'sm' | 'md' | 'lg'`

### Styling Conventions
- Dark mode: Use `dark:` prefix (e.g., `text-gray-800 dark:text-white`)
- Color variants use maps: `{ blue: 'bg-blue-500', green: 'bg-green-500', ... }`
- Consistent rounded corners: `rounded-xl` for buttons, `rounded-2xl` for cards
- Custom gradient background class: `.gradient-bg`

## Key Patterns

### Adding New Components
```tsx
// Use TypeScript interfaces, extend native HTML attributes when applicable
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}
// Export as default, add to src/components/index.ts
```

### Adding New Routes
Routes defined in `src/App.tsx` inside nested providers:
```tsx
<ThemeProvider>
  <UserProvider>
    <RoadmapProvider>
      <Router><Routes>...</Routes></Router>
    </RoadmapProvider>
  </UserProvider>
</ThemeProvider>
```

### Data Structures
- Roadmap modules: `{ subTopic: string, moduleName: string, status: 'not-started' | 'target' | 'completed' }`
- Subject colors: `'blue' | 'green' | 'purple' | 'orange'` mapped throughout codebase
- Quiz data in `src/data/quizData.ts` - questions organized by topic name matching roadmap subTopics

## File Locations
- **Pages**: `src/pages/` - Dashboard, Login, SignUp, Roadmap
- **Static data**: `src/data/` - quizData.ts, roadmapData.ts
- **Global styles**: `src/index.css` - Tailwind directives + custom gradient backgrounds
- **Tailwind config**: Custom `primary` color scale, `Poppins` font, custom shadows

## Important Notes
- No backend - all persistence via localStorage with `nxtwave_` prefix
- Streak logic in RoadmapContext handles day gaps and completion tracking
- Theme toggle uses `document.documentElement.classList` for dark mode class
