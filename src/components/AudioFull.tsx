interface AudioFullProps {
  src?: string;
}

export default function AudioFull({ src }: AudioFullProps) {
  return (
    <div className="mt-5 w-full px-4 lg:w-fit">
      <audio
        src={src}
        controls
        className="h-8 w-full scale-70 sm:h-10 md:scale-75 md:px-20 lg:w-100 lg:scale-100 lg:px-0"
      />
      <div className="flex w-full justify-center">
        <p className="mt-1 w-fit text-center text-[12px] md:text-sm lg:w-100">
          (Mishary Rashid Alafasy)
        </p>
      </div>
    </div>
  );
}
