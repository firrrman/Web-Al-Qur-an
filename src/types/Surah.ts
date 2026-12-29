export interface Surah {
  nomor: number;
  namaLatin: string;
  nama: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
  deskripsi: string;
}

export interface Ayat {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
  audio: Record<string, string>;
}

export interface SurahLink {
  nomor: number;
  namaLatin: string;
}

export interface SurahDetail extends Surah {
  audioFull: Record<string, string>;
  ayat: Ayat[];
  suratSebelumnya?: SurahLink | false | null;
  suratSelanjutnya?: SurahLink | false | null;
}
