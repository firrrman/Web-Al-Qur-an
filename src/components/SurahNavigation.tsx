import { Link } from "react-router-dom";
import type { SurahDetail, SurahLink } from "../types/Surah";

interface SurahNavigationProps {
  surah: SurahDetail;
}

export default function SurahNavigation({ surah }: SurahNavigationProps) {
  const previous: SurahLink | null = surah.suratSebelumnya || null;
  const next: SurahLink | null = surah.suratSelanjutnya || null;

  return (
    <div className="fixed bottom-0 left-0 right-0 flex items-center justify-between rounded-t-3xl border-t-2 border-gray-500 bg-white p-5 px-10 md:p-7 lg:px-16">
      <div className="flex items-center gap-2">
        {previous ? (
          <Link
            to={`/surah/${previous.nomor}`}
            aria-label={`Surah sebelumnya: ${previous.namaLatin}`}
          >
            <img src="/img/left-arrow.png" className="w-7 lg:w-10" alt="" />
          </Link>
        ) : (
          <span className="w-7 lg:w-10" />
        )}
        <p className="mb-1 text-sm font-semibold">{previous?.namaLatin}</p>
      </div>

      <div className="flex items-center gap-2">
        <p className="mb-1 text-sm font-semibold">{next?.namaLatin}</p>
        {next ? (
          <Link
            to={`/surah/${next.nomor}`}
            aria-label={`Surah selanjutnya: ${next.namaLatin}`}
          >
            <img
              src="/img/left-arrow.png"
              className="w-7 rotate-180 lg:w-10"
              alt=""
            />
          </Link>
        ) : (
          <span className="w-7 lg:w-10" />
        )}
      </div>
    </div>
  );
}
