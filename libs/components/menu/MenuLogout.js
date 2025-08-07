import LogoutIcon from "@assets/icon/LogoutIcon";
import Link from "next/link";
import React from "react";

const MenuLogout = ({ href, text, active }) => {
  return (
    <Link href={href}>
      <div
        className={`w-48 rounded lg:rounded-none p-4 gap-3 flex flex-row items-center hover:transition hover:duration-300 hover:bg-[#4072D6] hover:rounded hover:text-white hover:shadow-lg 
          ${active && "!text-white bg-[#4072D6]"}`}
      >
        <LogoutIcon
          className={`${active ? "stroke-[#999999]" : "stroke-[#999999]"}`}
        />
        <p className="text-sm pt-0.5  font-medium leading-6">{text}</p>
      </div>
    </Link>
  );
};

export default MenuLogout;
