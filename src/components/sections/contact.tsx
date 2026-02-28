import { Twitter, Linkedin, Facebook, Mail, MapPin, Phone } from 'lucide-react';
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
        <div className="mx-auto w-full max-w-md space-y-6 mt-6">
            <div className="flex flex-col items-center gap-6">
                <div className="flex items-center gap-3 text-center">
                    <MapPin className="h-6 w-6 text-primary shrink-0" />
                    <p className="text-muted-foreground text-sm md:text-base">
                        Shahbag, Dhaka, Dhaka University Area, Dhaka, 1000 Dhaka
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Phone className="h-6 w-6 text-primary shrink-0" />
                    <a href="tel:+8801317041181" className="text-lg font-medium text-primary hover:underline">
                        +8801317041181
                    </a>
                </div>
                <div className="flex items-center gap-3">
                    <Mail className="h-6 w-6 text-primary shrink-0" />
                    <a href="mailto:contact@rareflex.store" className="text-lg font-medium text-primary hover:underline">
                        contact@rareflex.store
                    </a>
                </div>
            </div>
            
            <div className="flex justify-center gap-6 pt-4">
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Twitter className="h-6 w-6" />
                    <span className="sr-only">Twitter</span>
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="h-6 w-6" />
                    <span className="sr-only">LinkedIn</span>
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Facebook className="h-6 w-6" />
                    <span className="sr-only">Facebook</span>
                </Link>
            </div>
        </div>
      </div>
    </section>
  );
}
