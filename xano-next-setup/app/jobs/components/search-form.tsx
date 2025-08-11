'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Search, Filter } from 'lucide-react';
import Link from 'next/link';

export function SearchForm() {
  return (
    <form className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              name="search"
              placeholder="Job title or description keywords"
              className="pl-10"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="min_salary">Min Salary</Label>
          <Input
            id="min_salary"
            name="min_salary"
            type="number"
            placeholder="0"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="max_salary">Max Salary</Label>
          <Input
            id="max_salary"
            name="max_salary"
            type="number"
            placeholder="0"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Button type="submit" className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Apply Filters
        </Button>
        <Button type="button" variant="outline" asChild>
          <Link href="/jobs">Clear Filters</Link>
        </Button>
      </div>
    </form>
  );
} 