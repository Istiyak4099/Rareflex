import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
           <Image
            src="https://placehold.co/600x600.png"
            width="600"
            height="600"
            alt="Diverse team collaborating in a modern office"
            className="mx-auto aspect-square overflow-hidden rounded-xl object-cover object-center sm:w-full"
            data-ai-hint="team business collaboration"
          />
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">About Us</div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Our Mission: Empowering Businesses</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              At Rareflex, our mission is to empower small and medium-sized businesses with the same advanced AI tools used by large corporations. We believe that by automating routine communication and tasks, we can free up entrepreneurs to focus on what they do best: building great products and relationships.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our 24/7 AI agent not only enhances customer satisfaction through instant responses but also drives sales by ensuring no lead is ever missed. Join us in revolutionizing customer engagement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
