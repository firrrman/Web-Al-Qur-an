import RotatingText from "./RotatingText";

export default function HeroSection() {
  return (
    <div className="relative h-[450px] w-full">
      <img
        src="/img/background.jpg"
        alt=""
        className="h-full w-full object-cover object-bottom brightness-40"
      />

      <div className="absolute inset-0 flex items-center justify-center gap-2 text-3xl text-white sm:text-4xl lg:text-5xl">
        <h1 className="font-semibold">Al-Qur'an</h1>
        <RotatingText
          texts={["30 Juz", "114 Surah", "6.236 Ayat"]}
          mainClassName="px-2 font-semibold shadow-sm shadow-black text-white sm:px-2 md:px-3 bg-green-800 overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
          staggerFrom="last"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-120%" }}
          staggerDuration={0.025}
          splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          rotationInterval={4000}
        />
      </div>
    </div>
  );
}
