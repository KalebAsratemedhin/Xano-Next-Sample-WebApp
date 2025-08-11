'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Search, Filter, X } from 'lucide-react';

export function SearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [minSalary, setMinSalary] = useState(searchParams.get('min_salary') || '');
  const [maxSalary, setMaxSalary] = useState(searchParams.get('max_salary') || '');

  // Update form when URL params change
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setMinSalary(searchParams.get('min_salary') || '');
    setMaxSalary(searchParams.get('max_salary') || '');
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (minSalary.trim()) params.set('min_salary', minSalary.trim());
    if (maxSalary.trim()) params.set('max_salary', maxSalary.trim());
    
    const queryString = params.toString();
    const url = queryString ? `/jobs?${queryString}` : '/jobs';
    
    router.push(url);
  };

  const handleClear = () => {
    setSearch('');
    setMinSalary('');
    setMaxSalary('');
    router.push('/jobs');
  };

  const hasFilters = search || minSalary || maxSalary;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search Jobs</Label>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              name="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Job title or description keywords"
              className="pl-10"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="min_salary">Min Salary (USD)</Label>
          <Input
            id="min_salary"
            name="min_salary"
            type="number"
            value={minSalary}
            onChange={(e) => setMinSalary(e.target.value)}
            placeholder="0"
            min="0"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="max_salary">Max Salary (USD)</Label>
          <Input
            id="max_salary"
            name="max_salary"
            type="number"
            value={maxSalary}
            onChange={(e) => setMaxSalary(e.target.value)}
            placeholder="0"
            min="0"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Button type="submit" className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Apply Filters
        </Button>
        {hasFilters && (
          <Button 
            type="button" 
            variant="outline" 
            onClick={handleClear}
            className="flex items-center gap-2"
          >
            <X className="h-4 w-4" />
            Clear Filters
          </Button>
        )}
      </div>
    </form>
  );
} 