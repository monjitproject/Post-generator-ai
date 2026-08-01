import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
        Create Viral Content in <span className="text-primary">Seconds</span>
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl">
        Generate high-quality Facebook, Instagram, and LinkedIn posts — with matching AI images — using our advanced AI-powered generator.
      </p>
      <div className="flex gap-4">
        <Button asChild size="lg">
          <Link href="/generator">Start Creating</Link>
        </Button>
        <Button variant="outline" size="lg">
          View Tools
        </Button>
      </div>
    </div>
  )
}
