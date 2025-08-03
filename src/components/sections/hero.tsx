import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter font-headline sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                Rareflex — AI-Powered Customer Assistant
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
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
          <Image
            src="https://storage.googleapis.com/aai-web-samples/app-prototyping/rareflex-hero.png"
            width={600}
            height={400}
            alt="AI assistant interacting with users on a screen"
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
            data-ai-hint="abstract technology"
          />
        </div>
      </div>
    </section>
  );
}
