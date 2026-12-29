import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSurah } from "../api/alquranApi";
import Card from "../components/Card";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import SearchBar from "../components/SearchBar";
import { fuzzyMatch } from "../lib/LevenshteinDistance";
import type { SearchType } from "../types/SearchType";
import type { Surah } from "../types/Surah";

export default function Home() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState<SearchType>("nama");
  const [numberInput, setNumberInput] = useState("");
  const [fuzzyThreshold, setFuzzyThreshold] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        setSurahs(await getSurah());
      } catch (error) {
        console.error("Gagal mengambil data surah:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSurahs();
  }, []);

  const filteredSurahs = useMemo(() => {
    if (searchType === "nomor") {
      const nomor = numberInput.trim();
      if (!nomor) return surahs;
      return surahs.filter((surah) => surah.nomor.toString() === nomor);
    }

    const query = searchTerm.trim();
    if (!query) return surahs;

    return surahs.filter((surah) =>
      [surah.namaLatin, surah.nama, surah.arti].some((field) =>
        fuzzyMatch(field, query, fuzzyThreshold)
      )
    );
  }, [surahs, searchType, numberInput, searchTerm, fuzzyThreshold]);

  const handleSearchTypeChange = (type: SearchType) => {
    setSearchType(type);
    if (type === "nomor") {
      setSearchTerm("");
    } else {
      setNumberInput("");
    }
  };

  return (
    <div className="relative min-h-screen bg-gray-50 pb-10">
      <Header className="bg-transparent" />
      <HeroSection />
      <SearchBar
        searchType={searchType}
        searchTerm={searchTerm}
        numberInput={numberInput}
        fuzzyThreshold={fuzzyThreshold}
        resultCount={filteredSurahs.length}
        onSearchTypeChange={handleSearchTypeChange}
        onSearchTermChange={setSearchTerm}
        onNumberInputChange={setNumberInput}
        onFuzzyThresholdChange={setFuzzyThreshold}
      />

      <div className="relative z-10 -mt-5 w-full rounded-t-4xl bg-white p-4 md:px-8 lg:px-16">
        {isLoading ? (
          <div className="mt-10 text-center text-gray-500">Memuat data...</div>
        ) : filteredSurahs.length === 0 ? (
          <div className="mt-10 text-center text-gray-500">
            Tidak ditemukan surah yang sesuai dengan pencarian Anda.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredSurahs.map((surah) => (
              <Card
                key={surah.nomor}
                surah={surah}
                onClick={() => navigate(`/surah/${surah.nomor}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
