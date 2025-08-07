import Link from "next/link";

export const NavMenu = ({
  text,
  icon_white,
  icon,
  active,
  pengajuan,
  href,
  target,
}) => {
  return (
    <li className={`relative list-none`}>
      <Link href={href} legacyBehavior>
        <a
          target={target}
          className={`
            flex justify-start text-[#4F4F4F] py-3 rounded-lg pl-3 items-center transition
          hover:!bg-[#1E50AF]  hover:!text-white font-semibold
       ${
            active &&
            "py-3 bg-[#F2F8FD]"
          }
          `}
        >
          {" "}
          {text}
        </a>
      </Link>
    </li>
  );
};
