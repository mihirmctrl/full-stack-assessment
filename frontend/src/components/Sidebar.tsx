import { useState } from 'react';
import { SearchInput } from './SearchInput';
import { CollapsibleSection } from './CollapsibleSection';
import type { FilterState } from '../types/candidate';

interface SidebarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  filters?: Partial<Pick<FilterState, 'application_type' | 'sources'>>;
  onFilterChange?: (key: 'application_type' | 'source', value: string, checked: boolean) => void;
  sort?: FilterState['sort'];
  onSortChange?: (next: FilterState['sort']) => void;
  onResetFilters?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ searchValue, onSearchChange, filters = { application_type: [], source: [] }, onFilterChange, sort, onSortChange, onResetFilters }) => {
  const [fullTextSearch, setFullTextSearch] = useState(false);

  return (
    <aside className="w-[248px] bg-[#f7f8f7] min-h-screen px-6 pt-2 pb-6">
      {/* Search Input */}
      <SearchInput value={searchValue} onChange={onSearchChange} />

      {/* Full Text Search Toggle */}
      <div className="mt-2">
        <div className="flex items-center gap-2">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              id="fullTextSearch"
              checked={fullTextSearch}
              onChange={(e) => setFullTextSearch(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-[50px] h-[25px] bg-[#ccd4d1] rounded-full peer peer-checked:bg-[#047957] peer-focus:ring-2 peer-focus:ring-[#047957]/20 transition-colors duration-200 ease-in-out">
              <div className={`absolute left-0 top-0 w-[25px] h-[25px] bg-white border-[3px] rounded-full transition-transform duration-200 ease-in-out ${fullTextSearch ? 'translate-x-[25px] border-[#047957]' : 'translate-x-0 border-[#ccd4d1]'}`}></div>
            </div>
          </label>
          <label htmlFor="fullTextSearch" className="text-[13px] font-medium text-[#15372c] cursor-pointer leading-[19.5px]">
            Full Text Search
          </label>
        </div>
        <p className="text-[11.6px] text-[#909090] font-light leading-[12px] mt-1">(Includes resumes and notes)</p>
      </div>

      {/* Sort Dropdown */}
      <div className="mt-4">
        <select
          value={sort}
          onChange={(e) => onSortChange && onSortChange(e.target.value as FilterState['sort'])}
          className="w-full h-[36px] px-3 border border-[#e1e1e1] bg-white rounded text-[14px] text-[#333333]"
        >
          <option value="activity_desc">Last Activity (new to old)</option>
          <option value="activity_asc">Last Activity (old to new)</option>
          <option value="name_asc">Name A - Z</option>
          <option value="name_desc">Name Z - A</option>
        </select>
      </div>

      {/* Filter Sections */}
      <div className="mt-6">
        <CollapsibleSection title="Application Type" defaultOpen>
          <div className="space-y-2 px-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={filters.application_type?.includes('active') ?? false}
                onChange={(e) => onFilterChange && onFilterChange('application_type', 'active', e.target.checked)}
              />
              <span className="text-sm">Active</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={filters.application_type?.includes('archived') ?? false}
                onChange={(e) => onFilterChange && onFilterChange('application_type', 'archived', e.target.checked)}
              />
              <span className="text-sm">Archived</span>
            </label>
          </div>
        </CollapsibleSection>

        <CollapsibleSection title="Jobs">
          {/* TODO: Add filter checkboxes here */}
        </CollapsibleSection>

        <CollapsibleSection title="CRM">
          {/* TODO: Add filter checkboxes here */}
        </CollapsibleSection>

        <CollapsibleSection title="Profile Details">
          {/* TODO: Add filter checkboxes here */}
        </CollapsibleSection>

        <CollapsibleSection title="Source" defaultOpen>
          <div className="space-y-2 px-2">
            {['LinkedIn', 'Indeed', 'Career Page', 'Referral'].map((s) => (
              <label key={s} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={filters.source?.includes(s) ?? false}
                  onChange={(e) => onFilterChange && onFilterChange('source', s, e.target.checked)}
                />
                <span className="text-sm">{s}</span>
              </label>
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection title="Responsibility">
          {/* TODO: Add filter checkboxes here */}
        </CollapsibleSection>

        <CollapsibleSection title="Pipeline Tasks">
          {/* TODO: Add filter checkboxes here */}
        </CollapsibleSection>

        <CollapsibleSection title="Education">
          {/* TODO: Add filter checkboxes here */}
        </CollapsibleSection>
      </div>

      {/* Reset Filters Button */}
      <button
        className="mt-6 w-full px-4 py-2 text-[#3574d6] text-[13.9px] font-light flex items-center justify-center gap-2 hover:underline"
        type="button"
        onClick={onResetFilters}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
        <span>Reset Filters</span>
      </button>
    </aside>
  );
};
