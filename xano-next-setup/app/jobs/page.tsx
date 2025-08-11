import { Suspense } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase, 
  DollarSign, 
  Calendar,
  Search,
  Filter,
  Plus
} from 'lucide-react';
import { getJobs } from '@/app/actions/jobs';
import { getCurrentUser } from '@/app/actions/auth';
import { SearchForm } from './components/search-form';
import { JobCard } from './components/job-card';

// Jobs list component
async function JobsList({ searchParams }: { searchParams: Promise<any> }) {
  try {
    const params = await searchParams;
    const filters = {
      search: params.search,
      min_salary: params.min_salary ? parseInt(params.min_salary) : undefined,
      max_salary: params.max_salary ? parseInt(params.max_salary) : undefined,
    };
    
    const [jobs, currentUser] = await Promise.all([
      getJobs(filters),
      getCurrentUser()
    ]);
    
    if (!jobs || jobs.length === 0) {
      return (
        <div className="text-center py-12">
          <Briefcase className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search criteria or check back later.
          </p>
          <Button asChild>
            <Link href="/jobs/post">
              <Plus className="h-4 w-4 mr-2" />
              Post a Job
            </Link>
          </Button>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {jobs.map((job: any) => (
          <JobCard 
            key={job.id} 
            job={job} 
            isOwner={!!(currentUser && job.hirer_id === currentUser.id)}
          />
        ))}
      </div>
    );
  } catch (error) {
    return (
      <div className="text-center py-12">
        <div className="text-destructive mb-4">
          Failed to load jobs. Please try again later.
        </div>
        <Button asChild>
          <Link href="/jobs">Retry</Link>
        </Button>
      </div>
    );
  }
}

export default async function JobsPage({ searchParams }: { searchParams: Promise<any> }) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight mb-4">Find Your Next Opportunity</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover amazing job opportunities from top companies. Filter by keywords and salary to find the perfect match.
          </p>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search & Filter Jobs
            </CardTitle>
            <CardDescription>
              Use the filters below to narrow down your job search
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SearchForm />
          </CardContent>
        </Card>

        {/* Action Bar */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing all available jobs
          </div>
          <Button asChild>
            <Link href="/jobs/post">
              <Plus className="h-4 w-4 mr-2" />
              Post a Job
            </Link>
          </Button>
        </div>

        {/* Jobs List */}
        <Suspense fallback={
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="h-4 bg-muted rounded w-full"></div>
                    <div className="h-4 bg-muted rounded w-5/6"></div>
                    <div className="h-4 bg-muted rounded w-4/6"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        }>
          <JobsList searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
} 