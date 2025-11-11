import { useState, useCallback } from 'react';
import type { Candidate, CandidatesResponse } from '../types/candidate';

// Read backend base URL from Vite env (VITE_API_URL). Fallback to localhost.
const BASE_URL = (import.meta.env.VITE_API_URL as string) ?? 'http://localhost:8000';

export type CandidatesFetchOptions = {
  sort?: 'activity_desc' | 'activity_asc' | 'name_asc' | 'name_desc';
  filters?: {
    application_type?: string;
    source?: string;
    jobs?: string[];
  };
};

export function useCandidates(initialPerPage = 5) {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const perPage = initialPerPage;

  const fetchCandidates = useCallback(async (page: number, search?: string, opts?: CandidatesFetchOptions) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        per_page: String(perPage),
      });

      if (search) params.set('search', search);

      const sort = opts?.sort;
      if (sort) {
        params.set('sort', sort);
        const [by, order] = sort.split('_');
        params.set('sort_by', by);
        params.set('sort_order', order);
      }

      if (opts?.filters) {
        const { application_type, source, jobs } = opts.filters;
        if (application_type && application_type.length) params.set('application_type', application_type.join(','));
        if (source && source.length) params.set('source', source.join(','));
        if (jobs && jobs.length) params.set('jobs', JSON.stringify(jobs));
      }
      const res = await fetch(`${BASE_URL}/api/candidates?${params.toString()}`);
      if (!res.ok) throw new Error(`API responded with ${res.status}`);
      const data = (await res.json()) as CandidatesResponse;

      setCandidates(data.candidates || []);
      setTotal(data.total || 0);
      setTotalPages(data.total_pages || 1);
    } catch (err: any) {
      console.error('Failed to fetch candidates', err);
      setCandidates([]);
      setTotal(0);
      setTotalPages(1);
      setError(err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  }, [perPage]);

  return { candidates, total, totalPages, loading, error, fetchCandidates, perPage };
}
