import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Zap, Workflow, BarChart3 } from 'lucide-react';

const featuresData = [
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Instant Auto-Replies',
    description: 'Provide immediate, AI-powered responses to customer inquiries. Address FAQs, resolve common issues, and boost customer satisfaction around the clock.',
  },
  {
    icon: <Workflow className="h-8 w-8 text-primary" />,
    title: 'Smart Workflow Automation',
    description: 'Automate key business processes like appointment booking, lead qualification, and task assignment with intelligent, customizable AI workflows.',
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-primary" />,
    title: 'Customer Insights',
    description: 'Analyze customer interactions to identify key trends, preferences, and pain points. Use AI-driven insights to improve your services and tailor solutions.',
  },
];

export default function Features() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm text-secondary-foreground">Key Features</div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Everything You Need to Succeed</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Rareflex is packed with powerful features to help your business thrive in the digital age.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
          {featuresData.map((feature, index) => (
            <Card key={index} className="bg-background shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <CardHeader className="gap-4">
                {feature.icon}
                <div className="grid gap-1">
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
