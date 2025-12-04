# Next.js Template

A modern Next.js template with all the essential tools pre-configured:

- **Next.js 15** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS framework
- **Shadcn UI** - Beautiful component library
- **Zustand** - Lightweight state management
- **Sonner** - Toast notifications
- **Axios** - HTTP client
- **Next Themes** - Dark mode support

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
.
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── global.css         # Global styles
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   └── theme-provider.tsx # Theme provider
├── lib/                   # Utility functions
│   └── shadcn-utils.ts    # Shadcn utility functions
├── hooks/                 # Custom React hooks
└── theme.css              # Tailwind CSS theme configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Adding Shadcn Components

To add more Shadcn UI components:

```bash
npx shadcn@latest add [component-name]
```

For example:
```bash
npx shadcn@latest add card
npx shadcn@latest add dialog
```

## State Management with Zustand

Create a store in `lib/stores/`:

```typescript
import { create } from 'zustand'

interface StoreState {
  count: number
  increment: () => void
}

export const useStore = create<StoreState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}))
```

## Toast Notifications with Sonner

Use Sonner for toast notifications:

```typescript
import { toast } from 'sonner'

toast.success('Success message')
toast.error('Error message')
toast.info('Info message')
```

## HTTP Requests with Axios

Create an axios instance in `lib/axios.ts`:

```typescript
import axios from 'axios'

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
})
```

## Customization

- **Theme**: Edit `theme.css` to customize colors and design tokens
- **Components**: Add your components in `components/`
- **Utilities**: Add utility functions in `lib/`
- **Hooks**: Add custom hooks in `hooks/`

## License

MIT


