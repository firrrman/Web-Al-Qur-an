import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDetailSurah } from "../api/alquranApi";
import AyatList from "../components/AyatList";
import DetailDeskripsi from "../components/DetailDeskripsi";
import SurahNavigation from "../components/SurahNavigation";
import type { SurahDetail } from "../types/Surah";

export default function DetailSurah() {
  const { nomor } = useParams();
  const [detailSurah, setDetailSurah] = useState<SurahDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!nomor) return;

    let isActive = true;
    setIsLoading(true);
    setError(null);
    setDetailSurah(null);

    getDetailSurah(Number(nomor))
      .then((data) => {
        if (isActive) setDetailSurah(data);
      })
      .catch((err) => {
        console.error("Gagal mengambil detail surah:", err);
        if (isActive) setError("Gagal memuat detail surah.");
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [nomor]);

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-t-2 border-green-500" />
        <p className="ml-4">Memuat detail surah...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded bg-red-100 p-4 text-red-700">
        <p>{error}</p>
        <button
          type="button"
          className="mt-2 rounded bg-red-500 px-4 py-1 text-white"
          onClick={() => window.location.reload()}
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  if (!detailSurah) {
    return null;
  }

  return (
    <div className="px-10 pb-24 lg:px-16">
      <DetailDeskripsi surah={detailSurah} />
      <AyatList ayat={detailSurah.ayat} />
      <SurahNavigation surah={detailSurah} />
    </div>
  );
}
