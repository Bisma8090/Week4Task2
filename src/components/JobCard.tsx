"use client";
import { useFilterStore } from '@/store/useFilterStore';

export default function JobCard({ job }: { job: any }) {
  const addFilter = useFilterStore((state) => state.addFilter);
  const tags = [job.role, job.level, ...job.languages, ...job.tools];

  return (
    <div className={`relative bg-white p-8 rounded-lg shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 ${job.featured ? 'border-l-8 border-[#5ca5a5]' : ''}`}>
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        {/* Logo - Mobile pe upar shift hoga */}
        <div className="absolute -top-6 left-8 md:static w-12 h-12 md:w-20 md:h-20">
          <img src={job.logo} alt={job.company} className="w-full h-full object-contain" />
        </div>
        
        <div className="mt-4 md:mt-0">
          <div className="flex items-center gap-4 mb-2">
            <span className="text-[#5ca5a5] font-bold">{job.company}</span>
            {job.new && <span className="bg-[#5ca5a5] text-white text-xs px-2 py-1 rounded-full uppercase font-bold">New!</span>}
            {job.featured && <span className="bg-[#2b3939] text-white text-xs px-2 py-1 rounded-full uppercase font-bold">Featured</span>}
          </div>
          <h2 className="text-[#2b3939] font-bold text-lg hover:text-[#5ca5a5] cursor-pointer">{job.position}</h2>
          <div className="flex gap-2 text-[#7c8e8e] text-sm mt-2">
            {job.postedAt} • {job.contract} • {job.location}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 border-t md:border-none pt-4 md:pt-0">
        {tags.map((tag) => (
          <button key={tag} onClick={() => addFilter(tag)} className="bg-[#effafa] text-[#5ca5a5] font-bold px-3 py-1.5 rounded hover:bg-[#5ca5a5] hover:text-white transition">
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}