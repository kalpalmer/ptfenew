import Link from "next/link";

const MenuDashboard = ({ href, text, active }) => {
  return (
    <Link href={href}>
      <div
        className={`w-48 lg:w-[240px] rounded lg:rounded-md p-4 gap-3 flex flex-row items-center lg:mt-4 hover:transition hover:duration-300 hover:bg-[#1E50AF] text-[#4F4F4F] hover:text-white hover:shadow-lg hover:rounded-md
        ${active && "!text-white bg-[#4072D6]"}`}
      >
        {/* <DashboardIcon
          className={`${active ? "fill-white" : "fill-[#B3B3B3]"}`}
        /> */}
        <p className="text-xs  lg:text-sm font-medium pt-0.5">{text}</p>
      </div>
    </Link>
  );
};

export default MenuDashboard;
