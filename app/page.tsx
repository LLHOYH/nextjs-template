'use client'

import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

export default function Home() {
  const handleClick = () => {
    toast.success('Hello from Sonner!')
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Next.js Template
        </h1>
        <p className="text-center mb-8 text-muted-foreground">
          A Next.js template with Tailwind CSS v4, Shadcn UI, Zustand, and Sonner
        </p>
        <div className="flex justify-center gap-4">
          <Button onClick={handleClick}>Test Sonner Toast</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="secondary">Secondary Button</Button>
        </div>
      </div>
    </main>
  )
}

