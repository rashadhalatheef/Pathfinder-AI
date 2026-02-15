'use client';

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
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { dashboardData } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useUser } from '@/firebase';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const avatar = PlaceHolderImages.find((img) => img.id === 'user-avatar-1');

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    // This should ideally be handled by routing logic in a layout or middleware
    // For now, just show a message.
    return (
        <div className="flex flex-col items-center justify-center h-screen text-center">
            <p className='text-xl mb-4'>Please log in to view your dashboard.</p>
            <Button asChild>
                <Link href="/login">Log In</Link>
            </Button>
        </div>
    );
  }
  
  return (
    <div className="container py-8">
      <div className="flex items-center gap-4 mb-8">
        <Avatar className="h-16 w-16">
          {user.photoURL ? <AvatarImage src={user.photoURL} alt={user.displayName || 'User Avatar'} /> : avatar && <AvatarImage src={avatar.imageUrl} alt="User Avatar" />}
          <AvatarFallback>
            {user.displayName?.charAt(0).toUpperCase() || 'U'}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold font-headline">Welcome Back, {user.displayName || 'User'}!</h1>
          <p className="text-muted-foreground">Here is your career progress overview.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Skill Progress</CardTitle>
            <CardDescription>
              Your assessment score improvements over time.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full">
            <ResponsiveContainer>
              <BarChart data={dashboardData.progress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                  }}
                />
                <Legend />
                <Bar
                  dataKey="Problem Solving"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="Programming Logic"
                  fill="hsl(var(--accent))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Latest Assessment</CardTitle>
            <CardDescription>
              From {dashboardData.lastAssessment.date}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {dashboardData.lastAssessment.scores.map((score) => (
                <li key={score.name} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{score.name}</span>
                  <span className="font-medium">{score.value}%</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" className="w-full mt-4">
              Retake Assessment
            </Button>
          </CardContent>
        </Card>
        <Card className="md:col-span-2 lg:col-span-3">
          <CardHeader>
            <CardTitle>Top Career Matches</CardTitle>
            <CardDescription>
              Based on your latest assessment results.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Career Path</TableHead>
                  <TableHead className="text-center">Match Score</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dashboardData.topCareerMatches.map((match) => (
                  <TableRow key={match.name}>
                    <TableCell className="font-medium">{match.name}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant={match.match > 90 ? 'default' : 'secondary'}>
                        {match.match}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/careers/${match.slug}`}>
                          View Roadmap <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
