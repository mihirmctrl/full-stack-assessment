import { useState, useEffect } from 'react';
import './App.css';
import { Sidebar } from './components/Sidebar';
import { CandidateCard } from './components/CandidateCard';
import { Pagination } from './components/Pagination';
import { useCandidates } from './hooks/useCandidates';
import type { FilterState } from './types/candidate';

function App() {
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const { candidates, total, totalPages, loading, fetchCandidates } = useCandidates();

  // Filter & sort state
  const [sort, setSort] = useState<FilterState['sort']>('activity_desc');
  const [filters, setFilters] = useState<Partial<FilterState>>({
    application_type: [],
    jobs: [],
    source: [],
  });

  // TODO: Implement data fetching
  // You should call the backend API here to get candidates
  // Use the searchValue and currentPage state
  // Example:
  // useEffect(() => {
  //   fetch(`http://localhost:8000/api/candidates?page=${currentPage}&search=${searchValue}`)
  //     .then(res => res.json())
  //     .then(data => {
  //       setCandidates(data.candidates);
  //       setTotalPages(data.total_pages);
  //       setTotal(data.total);
  //     });
  // }, [currentPage, searchValue]);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    setCurrentPage(1); // Reset to page 1 on new search
  };

  const handleFilterChange = (key: 'application_type' | 'source', value: string, checked: boolean) => {
    setFilters((prev) => {
      const prevArr = prev[key] || [];
      const next = checked ? [...prevArr, value] : prevArr.filter((v) => v !== value);

      return { ...prev, [key]: next } as any;
    });
    setCurrentPage(1);
  };

  const handleSortChange = (next: FilterState['sort']) => {
    setSort(next);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // TODO: Fetch new page of data
  };

  useEffect(() => {
    fetchCandidates(currentPage, searchValue, { sort, filters: { application_type: filters.application_type, source: filters.source } as any });
  }, [currentPage, searchValue, filters, sort]);

  return (
    <div className="min-h-screen bg-[#f7f8f7]">
      {/* Page Title */}
      <h1 className="text-[34.59px] font-normal text-[#15372c] px-6 pt-4 pb-3 leading-[46.67px]">All Candidates</h1>

      <div className="flex">
        {/* Sidebar with pre-built components */}
        <Sidebar
          searchValue={searchValue}
          onSearchChange={handleSearchChange}
          filters={filters}
          onFilterChange={handleFilterChange}
          sort={sort}
          onSortChange={handleSortChange}
          onResetFilters={() => {
            setFilters({ application_type: [], jobs: [], source: [] });
            setSearchValue('');
            setSort('activity_desc');
            setCurrentPage(1);
          }}
        />

        {/* Main Content */}
        <main className="flex-1 px-6">

          {/* Results Summary */}
          <div className="mb-4 flex items-center gap-4 mt-[9px]">
            <p className="text-[13.8px] text-[#222222]">
              Showing {total} candidate applications
            </p>

            <div className="ml-auto flex items-center gap-3">
              <button className="px-3 py-2 text-sm border border-[#d1d5db] rounded bg-white text-[#374151] hover:bg-gray-50">Generate Report ▾</button>
              <button className="px-3 py-2 text-sm bg-[#3B7FBF] hover:bg-[#2B6FA8] text-white rounded">+ Add Candidate</button>
              <button className="px-3 py-2 text-sm border border-[#d1d5db] rounded bg-white text-[#374151] hover:bg-gray-50">Bulk Actions</button>
            </div>
          </div>

          {/* Candidate List Header */}
          <div className="bg-neutral-50 border border-[#e1e1e1] border-b-0 rounded-t mb-0">
            <div className="grid grid-cols-[360px_1fr] h-[40px]">
              <div className="px-[15px] text-[12.4px] font-normal text-[#909090] flex items-center border-r border-[#e1e1e1]">Name</div>
              <div className="px-[15px] text-[12.4px] font-normal text-[#909090] flex items-center">Job/Status</div>
            </div>
          </div>

          {/* Candidate List */}
          {loading ? (
            <p className="text-center text-gray-500 py-8 bg-white border border-[#e1e1e1]">Loading...</p>
          ) : candidates.length > 0 ? (
            <div className="bg-white border-l border-r border-[#e1e1e1]">
              {candidates.map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8 bg-white border border-[#e1e1e1]">
              No candidates found.
            </p>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
