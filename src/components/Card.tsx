import type { Surah } from "../types/Surah";

interface CardProps {
  surah: Surah;
  onClick: () => void;
}

export default function Card({ surah, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
    >
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md hover:shadow-lg">
        <div className="p-4">
          <div className="flex items-start justify-between">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full pb-1 text-[8px] font-semibold text-green-800">
              <img src="/img/symbol.png" alt="" className="absolute" />
              {surah.nomor}
            </div>
            <div className="ml-3 flex-1 text-right">
              <h3 className="text-lg font-semibold text-gray-800">
                {surah.namaLatin}
              </h3>
              <p className="text-sm text-gray-500">
                {surah.tempatTurun} • {surah.jumlahAyat} ayat
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <h2 className="w-full text-right font-arabic text-2xl">
              {surah.nama}
            </h2>
          </div>
          <p className="mt-2 text-sm text-gray-600">"{surah.arti}"</p>
        </div>
      </div>
    </div>
  );
}
