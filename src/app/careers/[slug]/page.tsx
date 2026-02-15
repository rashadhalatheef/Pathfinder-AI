import { careerData } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    Bar,
    BarChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
  } from 'recharts';
import {
  DollarSign,
  TrendingUp,
  Globe,
  MapPin,
  Building,
  BookOpen,
  Youtube,
  Award,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

type Props = {
  params: { slug: string };
};

const iconMap = {
    Course: <BookOpen className="h-5 w-5 text-accent" />,
    YouTube: <Youtube className="h-5 w-5 text-accent" />,
    Certification: <Award className="h-5 w-5 text-accent" />,
};

export default function CareerPage({ params }: Props) {
  const { slug } = params;
  const data = careerData[slug];

  if (!data) {
    notFound();
  }

  const bannerImage = PlaceHolderImages.find(
    (img) => img.id === data.bannerImageId
  );

  const salaryChartData = [
    { name: 'Local Avg.', salary: data.salary.local.average / 1000 },
    { name: 'Global Avg.', salary: data.salary.global.average },
  ];

  return (
    <div>
      <section className="relative h-64 w-full">
        {bannerImage && (
          <Image
            src={bannerImage.imageUrl}
            alt={data.title}
            fill
            className="object-cover"
            data-ai-hint={bannerImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white font-headline">
            {data.title}
          </h1>
        </div>
      </section>

      <div className="container py-12">
        <p className="max-w-3xl mx-auto text-center text-lg text-muted-foreground mb-12">
          {data.description}
        </p>

        <Tabs defaultValue="roadmap" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto">
            <TabsTrigger value="roadmap">Learning Roadmap</TabsTrigger>
            <TabsTrigger value="insights">Salary & Demand</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>
          
          <TabsContent value="roadmap" className="mt-8">
            <div className="relative max-w-3xl mx-auto">
              <div className="absolute left-4 top-4 h-full w-0.5 bg-border -z-10"></div>
              {data.roadmap.map((step, index) => (
                <div key={index} className="flex items-start gap-6 mb-8">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{step.title}</h3>
                    <p className="text-muted-foreground mt-1">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="mt-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    Salary Insights
                  </CardTitle>
                  <CardDescription>Average annual salary (in K USD for Global, K LKR for local)</CardDescription>
                </CardHeader>
                <CardContent className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={salaryChartData}>
                        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                        <Tooltip cursor={{fill: 'hsl(var(--muted))'}} contentStyle={{backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))'}} />
                        <Bar dataKey="salary" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Job Demand
                  </CardTitle>
                  <CardDescription>Trends and top hiring companies.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" />Local (Sri Lanka)</h4>
                    <p className="text-sm text-muted-foreground">Job growth trend: <span className="font-bold text-foreground">{data.jobDemand.local.trend}%</span></p>
                    <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2"><Building className="h-4 w-4" />Top companies: {data.jobDemand.local.topCompanies.join(', ')}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold flex items-center gap-2"><Globe className="h-4 w-4 text-accent" />Global</h4>
                    <p className="text-sm text-muted-foreground">Job growth trend: <span className="font-bold text-foreground">{data.jobDemand.global.trend}%</span></p>
                    <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2"><Building className="h-4 w-4" />Top companies: {data.jobDemand.global.topCompanies.join(', ')}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="resources" className="mt-8">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {data.resources.map((resource, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader className="flex-row items-center gap-4">
                            {iconMap[resource.type]}
                            <div>
                                <CardTitle>{resource.title}</CardTitle>
                                <CardDescription>{resource.type}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow"></CardContent>
                        <CardFooter>
                            <Button asChild variant="outline" className="w-full">
                                <Link href={resource.url} target="_blank" rel="noopener noreferrer">
                                    Visit Resource
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
