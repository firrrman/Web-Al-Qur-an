import { useMemo, useState } from "react";
import type { Ayat } from "../types/Surah";

type SearchField = "all" | "arab" | "latin" | "indonesia" | "nomor";

interface AyatListProps {
  ayat: Ayat[];
}

const searchOptions: { value: SearchField; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "arab", label: "Teks Arab" },
  { value: "latin", label: "Teks Latin" },
  { value: "indonesia", label: "Terjemahan Indonesia" },
  { value: "nomor", label: "Nomor Ayat" },
];

export default function AyatList({ ayat }: AyatListProps) {
  const [currentAyat, setCurrentAyat] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchType, setSearchType] = useState<SearchField>("all");

  const filteredAyat = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return ayat;

    return ayat.filter((item) => {
      switch (searchType) {
        case "arab":
          return item.teksArab.toLowerCase().includes(query);
        case "latin":
          return item.teksLatin.toLowerCase().includes(query);
        case "indonesia":
          return item.teksIndonesia.toLowerCase().includes(query);
        case "nomor":
          return item.nomorAyat.toString().includes(query);
        default:
          return (
            item.teksArab.toLowerCase().includes(query) ||
            item.teksLatin.toLowerCase().includes(query) ||
            item.teksIndonesia.toLowerCase().includes(query) ||
            item.nomorAyat.toString().includes(query)
          );
      }
    });
  }, [ayat, searchQuery, searchType]);

  function audioPlay(nomorAyat: number) {
    const audioElement = document.getElementById(
      `audioAyat-${nomorAyat}`
    ) as HTMLAudioElement | null;
    if (!audioElement) return;

    if (currentAyat !== null && currentAyat !== nomorAyat) {
      const previousAudio = document.getElementById(
        `audioAyat-${currentAyat}`
      ) as HTMLAudioElement | null;
      if (previousAudio) {
        previousAudio.pause();
        previousAudio.currentTime = 0;
      }
    }

    audioElement.play();
    setCurrentAyat(nomorAyat);
  }

  return (
    <div>
      <div className="mb-4 mt-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            value={searchType}
            onChange={(event) =>
              setSearchType(event.target.value as SearchField)
            }
            className="rounded-lg border border-green-300 bg-white px-4 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {searchOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="flex-1">
            <input
              type="text"
              placeholder="Cari ayat..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full rounded-lg border border-green-300 px-4 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        <p className="mt-2 text-sm text-green-700">
          {filteredAyat.length} ayat ditemukan
        </p>
      </div>

      <div className="mt-8">
        {filteredAyat.length > 0 ? (
          filteredAyat.map((item) => (
            <div
              className="flex w-full items-center justify-between border-b border-green-100 py-10"
              key={item.nomorAyat}
            >
              <div className="relative">
                <img src="/img/symbol.png" alt="" className="w-10" />
                <p className="absolute inset-0 flex items-center justify-center text-[8px] font-semibold text-green-800">
                  {item.nomorAyat}
                </p>
              </div>
              <div
                className="group flex flex-1/2 cursor-pointer flex-col gap-5 pl-12 text-right sm:pl-20 lg:pl-72"
                onClick={() => audioPlay(item.nomorAyat)}
              >
                <h2 className="text-2xl group-hover:text-green-900 md:text-3xl lg:text-4xl">
                  {item.teksArab}
                </h2>
                <p className="text-[12px] text-green-800 group-hover:text-green-900 md:text-[13px] lg:text-[15px]">
                  {item.teksLatin}
                </p>
                <p className="text-[12px] group-hover:text-green-900 md:text-[13px] lg:text-[15px]">
                  {item.teksIndonesia}
                </p>
                <audio
                  src={item.audio?.["05"]}
                  id={`audioAyat-${item.nomorAyat}`}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="py-16 text-center">
            <p className="text-green-800">Tidak ada ayat yang ditemukan.</p>
          </div>
        )}
      </div>
    </div>
  );
}
