import PenarikanIcon from "@assets/icon/PenarikanIcon";
import Link from "next/link";

const MenuPenarikan = ({ href, text, active }) => {
  return (
    <Link href={href}>
      <div
        className={`w-48 lg:w-[300px] rounded lg:rounded-none p-4 gap-3 flex flex-row items-center lg:mt-4 hover:transition hover:duration-300 hover:bg-[#4072D6] hover:text-white hover:shadow-lg 
          ${active && "!text-white bg-[#4072D6]"}`}
      >
        <PenarikanIcon
          className={`${active ? "fill-white" : "fill-[#B3B3B3]"}`}
        />
        <p className="text-xs lg:text-sm font-medium pt-0.5">{text}</p>
      </div>
    </Link>
  );
};

export default MenuPenarikan;
