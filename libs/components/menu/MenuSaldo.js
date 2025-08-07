import Link from "next/link";

const MenuSaldo = ({ text, active, href }) => {
  return (
    <Link href={href}>

    <div
      className={`w-48 rounded lg:rounded-none p-4 gap-3 flex flex-row justify-between items-center hover:transition hover:duration-300 hover:bg-[#4072D6] hover:rounded hover:text-white hover:shadow-lg 
    ${active && "!text-white bg-[#4072D6]"}`}
    >
      <p className="text-sm font-medium">{text}</p>
    </div>
    </Link>
  );
};

export default MenuSaldo;
