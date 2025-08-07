import Link from "next/link";

const MenuProfilVerified = ({ href, initial, fullname, status, active }) => {
  return (
    <div
      className={`w-48 rounded lg:rounded-none p-4 gap-3 flex flex-row justify-between items-center hover:transition hover:duration-300 hover:bg-[#4072D6] hover:rounded hover:text-white hover:shadow-lg 
  ${active && "!text-white bg-[#1E50AF]"}`}
    >
      <Link href={href}>
        <div className="flex items-center">
          <span className="px-4 py-3 rounded-full bg-[#1E50AF] text-white font-semibold">
            {initial}
          </span>
          <div className="pl-2 flex flex-col">
            <p className="text-sm">{fullname}</p>
            <div className="items-center flex flex-row gap-1">
              <img
                alt="icon"
                src="/icon/icon_checklist.svg"
                className="w-4 bg-white rounded-full"
              />
              <p className="text-sm leading-7 text-[#27AE60] font-semibold ">{status}</p> 
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default MenuProfilVerified;
