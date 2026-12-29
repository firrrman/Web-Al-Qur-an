import { Link } from "react-router-dom";
import type { SurahDetail } from "../types/Surah";
import AudioFull from "./AudioFull";

interface DetailDeskripsiProps {
  surah: SurahDetail;
}

export default function DetailDeskripsi({ surah }: DetailDeskripsiProps) {
  return (
    <div>
      <div className="flex items-center gap-5 pt-10 font-semibold text-green-800">
        {/* Kembali ke daftar surah */}
        <Link to="/" className="mb-2 text-4xl font-bold">
          ←
        </Link>
        <h1 className="md:text-lg lg:text-xl">{surah.namaLatin}</h1>
      </div>

      <div className="relative mt-8 h-80 overflow-hidden rounded-3xl bg-black">
        <img
          src="/img/background.jpg"
          alt=""
          className="h-full w-full object-cover object-bottom"
        />

        <div className="absolute inset-0 bg-green-800 opacity-80 brightness-50" />

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white lg:flex-row lg:justify-between lg:p-20">
          <div className="flex flex-col items-center justify-center gap-1 lg:items-start lg:gap-7">
            <h2 className="text-4xl md:text-5xl lg:text-8xl xl:text-9xl">
              {surah.nama}
            </h2>
            <p className="md:text-xl lg:text-2xl">{surah.arti}</p>
            <div className="w-full border-t opacity-50 lg:hidden" />
            <p className="text-[12px] md:text-sm">
              {surah.tempatTurun} | {surah.jumlahAyat} Ayat
            </p>
          </div>

          <AudioFull src={surah.audioFull["05"]} />
        </div>
      </div>
    </div>
  );
}
