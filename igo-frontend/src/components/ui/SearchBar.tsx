"use client";

export interface SelectOption {
  value: string; // 주소창/서버로 나가는 값 (예: "TITLE")
  label: string; // 화면에 보이는 글자 (예: "제목")
}

export default function SearchBar({
  value,
  selectOption = [],
  selectedOption = "",
  onSelectChange,
  onChange,
  onSubmit,
  placeholder,
} : {
  value : string;
  selectOption?: SelectOption[];
  selectedOption?: string;
  onSelectChange? : (v: string) => void;
  onChange: (v: string) => void;
  onSubmit: () => void;
  placeholder: string;
}){
  return (
    <form
      className="flex gap-2 relative w-full sm:w-80"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      {selectOption.length > 0 && (
        <select 
          value= {selectedOption} 
          onChange={(e) => onSelectChange?.(e.target.value)} 
          className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white"
        >
          <option value="">전체</option>
          {selectOption.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-3 pr-8 py-1.5 text-xs border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
      />
      <button type="submit" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary-600">
        <i className="fa-solid fa-magnifying-glass text-xs" />
      </button>
    </form>
  );
}