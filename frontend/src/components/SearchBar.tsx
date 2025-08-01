// type Props = {
//   value: string
//   onChange: (value: string) => void
// }

// const SearchBar = ({ value, onChange }: Props) => {
//   return (
//     <input
//       type="text"
//       value={value}
//       onChange={(e) => onChange(e.target.value)}
//       placeholder="Search by name or specialization"
//       className="w-full mb-6 px-4 py-2 border rounded-md shadow-sm"
//     />
//   )
// }

// export default SearchBar
type Props = {
  value: string;
  onChange: (value: string) => void;
};

const SearchBar = ({ value, onChange }: Props) => {
  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name or specialization..."
        aria-label="Search doctors"
        className="w-full px-5 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
      />
    </div>
  );
};

export default SearchBar;
