import { Twitter, Linkedin, Facebook, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold font-headline tracking-tighter md:text-4xl/tight">Get in Touch</h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have questions or want to learn more? We'd love to hear from you.
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm space-y-2">
            <div className="flex justify-center items-center gap-4 mt-4">
                <a href="mailto:contact@rareflex.store" className="inline-flex items-center gap-2 text-lg font-medium text-primary hover:underline">
                    <Mail className="h-6 w-6" />
                    contact@rareflex.store
                </a>
            </div>
            <div className="flex justify-center gap-4 mt-8">
                <Link href="#" className="text-muted-foreground hover:text-primary">
                    <Twitter className="h-6 w-6" />
                    <span className="sr-only">Twitter</span>
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-primary">
                    <Linkedin className="h-6 w-6" />
                    <span className="sr-only">LinkedIn</span>
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-primary">
                    <Facebook className="h-6 w-6" />
                    <span className="sr-only">Facebook</span>
                </Link>
            </div>
        </div>
      </div>
    </section>
  );
}