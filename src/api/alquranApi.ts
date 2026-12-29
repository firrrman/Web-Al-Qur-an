import axios from "axios";
import type { Surah, SurahDetail } from "../types/Surah";

const BASE_URL = "https://equran.id/api/v2";

export const getSurah = async (): Promise<Surah[]> => {
  const response = await axios.get<{ data: Surah[] }>(`${BASE_URL}/surat`);
  return response.data.data;
};

export const getDetailSurah = async (nomor: number): Promise<SurahDetail> => {
  const response = await axios.get<{ data: SurahDetail }>(
    `${BASE_URL}/surat/${nomor}`
  );
  return response.data.data;
};
