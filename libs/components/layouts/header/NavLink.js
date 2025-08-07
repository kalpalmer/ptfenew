import { useRef, useState } from "react";
import Link from "next/link";
import { useOutsideClick } from "libs/helpers/useOutsideClick";

export const NavLink = ({ text, active, href, child, newNavbar, actionButton, target }) => {
  const [expand, setExpand] = useState(false);
  const ref = useRef();

  useOutsideClick(ref, () => setExpand(false));

  const toggle = () => setExpand(!expand);

  if (child)
    return (
      <li ref={ref} className="relative">
        <button
          onClick={toggle}
          className={`
        font-semibold rounded-md w-full cursor-pointer select-none flex justify-center text-sm text-[#E8C661] items-center px-4 h-12 lg:h-10 transition
        hover:!bg-[#1E50AF] hover:!text-white 
        ${
          active &&
          "bg-redsy-1/10 dark:bg-white/5 lg:bg-none font-semibold text-redsy-3 dark:text-redsy-1"
        }
        ${
          actionButton &&
          "bg-[#1E50AF] hover:bg-[#1E50AF] text-white shadow-lg shadow-redsy-1/5 hover:shadow-none"
        }
        ${newNavbar && "lg:h-8"}
        `}
        >
          {text}
          <svg
            width="8"
            height="5"
            viewBox="0 0 8 5"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className="ml-2"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M0.234315 0.33429C0.546734 0.0218708 1.05327 0.0218708 1.36569 0.33429L4 2.9686L6.63432 0.33429C6.94673 0.0218707 7.45327 0.0218707 7.76569 0.33429C8.0781 0.64671 8.0781 1.15324 7.76569 1.46566L4.56569 4.66566C4.25327 4.97808 3.74673 4.97808 3.43431 4.66566L0.234315 1.46566C-0.0781049 1.15324 -0.0781049 0.64671 0.234315 0.33429Z"
            />
          </svg>
        </button>
        <div
          className={`rounded-md lg:absolute top-full right-0 lg:mt-2 bg-white dark:bg-[#1E50AF] border-[#1E50AF] transition-all duration-500 font-semibold text-[#E8C661] overflow-hidden ${
            expand ? "max-h-[1000px] shadow-lg border" : "max-h-0"
          }`}
        >
          <ul className="text-center lg:text-start">
            {child.map((e, i) => (
              <li key={i}>
                <Link legacyBehavior href={e.href}>
                  <a
                    className={`font-semibold text-[#414548] rounded-md py-3 px-6 lg:pr-12 border-b border-blacksy-2/10 dark:border-blacksy-2 w-full whitespace-nowrap hover:!bg-[#1E50AF] hover:!text-white block
                  ${
                    e.active &&
                    "rounded-md bg-redsy-1/10 dark:bg-white/5 lg:bg-none font-semibold text-[#E8C661] dark:text-redsy-1"
                  }
                `}
                  >
                    {e.text}
                  </a>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </li>
    );

  return (
    <li className={`relative ${actionButton && "p-4 lg:p-0 mt-auto mb-16 md:mb-0"}`}>
      <Link legacyBehavior href={href}>
        <a
          target={target}
          className={`
          rounded-md w-full flex items-center justify-center px-4 h-12 lg:h-10 transition
          hover:!bg-[#1E50AF] hover:!text-white font-semibold
          text-base text-[#414548]
          ${
            active &&
            "bg-redsy-1/10 dark:bg-white/5 lg:bg-none font-semibold text-redsy-3 dark:text-redsy-1"
          }
          ${
            actionButton &&
            "bg-redsy-1 hover:!bg-redsy-3 !text-white shadow-lg shadow-redsy-1/50 hover:shadow-none"
          }
          `}
        >
          {text}
        </a>
      </Link>
    </li>
  );
};
