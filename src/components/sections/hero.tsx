import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-1 lg:gap-12 xl:gap-16">
          <div className="flex flex-col justify-center space-y-4 text-center items-center">
            <div className="space-y-4 flex flex-col items-center">
              <h1 className="text-4xl font-bold tracking-tighter font-headline sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent text-center">
                Rareflex — AI-Powered Customer Assistant
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl mx-auto text-center">
                Automate your customer messaging, respond instantly on any platform, and handle digital tasks 24/7. Save time, delight customers, and grow your business with Rareflex.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="#contact">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
