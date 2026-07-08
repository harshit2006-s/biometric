import { MdSearch } from 'react-icons/md';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full sm:w-80">
      <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
      <input 
        type="text" 
        placeholder="Search by Name, ID, Dept, or Card..." 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
      />
    </div>
  );
}
