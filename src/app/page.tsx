"use client";
import data from '@/data.json';
import JobCard from '@/components/JobCard';
import FilterBar from '@/components/FilterBar';
import { useFilterStore } from '@/store/useFilterStore';

export default function Home() {
  const { filters } = useFilterStore();

  // Filtering Logic
  const filteredJobs = data.filter((job) => {
    const tags = [job.role, job.level, ...job.languages, ...job.tools];
    return filters.every((f) => tags.includes(f));
  });

  return (
    <main className="min-h-screen pb-20">
      {/* Header Background */}
      <header className="h-40 bg-[#5ca5a5] bg-[url('/images/bg-header-desktop.svg')] bg-cover" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Filter Bar (Sirf tab dikhegi jab filters active honge) */}
        {filters.length > 0 && <FilterBar />}

        {/* Job List */}
        <div className={`flex flex-col gap-12 md:gap-6 ${filters.length > 0 ? 'mt-10' : 'mt-16'}`}>
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </main>
  );
}