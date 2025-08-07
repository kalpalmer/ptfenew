import Link from "next/link";

const MenuPenarikanNoIcon = ({ href, text, active }) => {
  return (
    <Link href={href}>
      <div
        className={`w-48 rounded lg:rounded-none p-4 gap-3 flex flex-row items-center hover:transition hover:duration-300 hover:bg-[#4072D6] hover:rounded hover:text-white hover:shadow-lg 
            ${active && "!text-white bg-[#4072D6]"}`}
      >
        <p className="text-sm font-medium pt-0.5 text-[#1E50AF]">{text}</p>
      </div>
    </Link>
  );
};

export default MenuPenarikanNoIcon;
