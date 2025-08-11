import { notFound } from 'next/navigation';
import { use } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  Briefcase, 
  DollarSign, 
  Calendar, 
  Edit, 
  Trash2 
} from 'lucide-react';
import { getJob, deleteJob, deleteJobAction } from '@/app/actions/jobs';
import { getCurrentUser } from '@/app/actions/auth';
import { formatSalary, formatDate } from '@/lib/jobs';

interface JobDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function JobDetailsPage({ params }: JobDetailsPageProps) {
  try {
    const { id } = await params;
    const [job, currentUser] = await Promise.all([
      getJob(id),
      getCurrentUser(),
    ]);

    if (!job) {
      notFound();
    }

    const isOwner = currentUser && job.hirer_id === currentUser.id;

    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/jobs">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Jobs
              </Link>
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold tracking-tight">{job.title}</h1>
              <p className="text-xl text-muted-foreground">{formatSalary(job.salary)}</p>
            </div>
            {isOwner && (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/jobs/${job.id}/edit`}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Link>
                </Button>
                <form action={deleteJobAction}>
                  <input type="hidden" name="jobId" value={job.id} />
                  <Button 
                    type="submit" 
                    variant="destructive" 
                    size="sm"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </form>
              </div>
            )}
          </div>

          {/* Job Information */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Job Description */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Job Description
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <p className="whitespace-pre-wrap">{job.description}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Job Details */}
            <div className="space-y-6">
              {/* Job Details Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Job Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{formatSalary(job.salary)}</p>
                      <p className="text-sm text-muted-foreground">Salary</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{formatDate(job.created_at)}</p>
                      <p className="text-sm text-muted-foreground">Posted Date</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Apply Button */}
              <Card>
                <CardContent className="pt-6">
                  <Button className="w-full" size="lg">
                    Apply for this Position
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-2">
                    You'll be redirected to the company's application process
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error loading job:', error);
    notFound();
  }
} 