import InstallButton from "./InstallButton";

interface HeaderProps {
  className?: string;
}

export default function Header({ className = "" }: HeaderProps) {
  return (
    <div
      className={`absolute z-50 flex w-full items-center gap-2 p-4 px-8 lg:px-16 ${className}`}
    >
      <InstallButton />
      <img src="/img/islam.png" alt="" className="w-[30px]" />
      <p className="text-white">Al-Qur'an Digital</p>
    </div>
  );
}
