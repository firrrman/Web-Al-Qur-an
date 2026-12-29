import type { SearchType } from "../types/SearchType";

interface SearchBarProps {
  searchType: SearchType;
  searchTerm: string;
  numberInput: string;
  fuzzyThreshold: number;
  resultCount: number;
  onSearchTypeChange: (type: SearchType) => void;
  onSearchTermChange: (value: string) => void;
  onNumberInputChange: (value: string) => void;
  onFuzzyThresholdChange: (value: number) => void;
}

const searchTypes: { value: SearchType; label: string }[] = [
  { value: "nama", label: "Nama Surah" },
  { value: "nomor", label: "Nomor Surah" },
];

export default function SearchBar({
  searchType,
  searchTerm,
  numberInput,
  fuzzyThreshold,
  resultCount,
  onSearchTypeChange,
  onSearchTermChange,
  onNumberInputChange,
  onFuzzyThresholdChange,
}: SearchBarProps) {
  return (
    <div className="relative z-20 -mt-8 px-4 md:px-8 lg:px-16">
      <div className="w-full rounded-lg bg-white p-4 shadow-md">
        <div className="mb-4 flex flex-col gap-4 md:flex-row">
          <div className="w-full md:w-48">
            <select
              value={searchType}
              onChange={(event) =>
                onSearchTypeChange(event.target.value as SearchType)
              }
              className="w-full rounded-md border border-green-300 bg-white p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {searchTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          <div className="grow">
            {searchType === "nomor" ? (
              <input
                type="number"
                placeholder="Masukkan nomor surah..."
                value={numberInput}
                onChange={(event) => onNumberInputChange(event.target.value)}
                className="w-full rounded-md border border-green-300 bg-white p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            ) : (
              <input
                type="text"
                placeholder="Cari nama surah..."
                value={searchTerm}
                onChange={(event) => onSearchTermChange(event.target.value)}
                className="w-full rounded-md border border-green-300 bg-white p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            )}
          </div>
        </div>

        {searchType !== "nomor" && (
          <div className="rounded-md bg-gray-50 p-3">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Tingkat Toleransi Kesalahan: {fuzzyThreshold}
            </label>
            <input
              type="range"
              min="0"
              max="3"
              value={fuzzyThreshold}
              onChange={(event) =>
                onFuzzyThresholdChange(Number(event.target.value))
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
            />
            <div className="mt-1 flex justify-between text-xs text-gray-500">
              <span>Ketat (0)</span>
              <span>Longgar (3)</span>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Nilai 0 berarti pencarian harus sama persis. Nilai 3 berarti
              toleransi kesalahan tinggi. Semakin tinggi nilainya, semakin
              banyak hasil mirip yang ditemukan.
            </p>
          </div>
        )}
      </div>

      {resultCount > 0 && (
        <p className="mt-2 text-sm text-green-700">
          {resultCount} surah ditemukan
        </p>
      )}
    </div>
  );
}
