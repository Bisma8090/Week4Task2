"use client";
import { useFilterStore } from '@/store/useFilterStore';

export default function FilterBar() {
  const { filters, removeFilter, clearFilters } = useFilterStore();

  return (
    <div className="relative -mt-10 bg-white p-6 rounded-lg shadow-lg flex items-center justify-between gap-4">
      <div className="flex flex-wrap gap-4">
        {filters.map((f) => (
          <div key={f} className="flex items-center rounded overflow-hidden">
            <span className="bg-[#effafa] text-[#5ca5a5] font-bold px-3 py-1 text-sm">{f}</span>
            <button onClick={() => removeFilter(f)} className="bg-[#5ca5a5] hover:bg-[#2b3939] p-2 h-full flex items-center">
               <img src="/images/icon-remove.svg" alt="remove" className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
      <button onClick={clearFilters} className="text-[#7c8e8e] font-bold hover:text-[#5ca5a5] hover:underline">Clear</button>
    </div>
  );
}