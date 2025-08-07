import PeluangIcon from "@assets/icon/PeluangIcon";
import Link from "next/link";

const MenuPeluang = ({ href, text, active }) => {
  return (
    <Link href={href}>
      <div
        className={`w-48 lg:w-[300px] rounded lg:rounded-none p-4 gap-3 flex flex-row items-center hover:transition hover:duration-300 hover:bg-[#4072D6] hover:text-white hover:shadow-lg 
          ${active && "!text-white bg-[#4072D6]"}`}
      >
        <PeluangIcon
          className={`${active ? "fill-white" : "fill-[#B3B3B3]"}`}
        />
        <p className="text-xs lg:text-sm font-medium pt-0.5">{text}</p>
      </div>
    </Link>
  );
};

export default MenuPeluang;
