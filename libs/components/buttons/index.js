/* eslint-disable consistent-return */
import Link from "next/link";

const sizeButton = (size) => {
  if (size === "lg") return "px-6 py-4";
  if (size === "md") return "px-5 py-3";
  if (size === "sm") return "p-1.5";
  if (size === "xs") return "p-1 text-xs";
  return "px-4 py-2";
};

export function Buttons({
  title,
  submit,
  color,
  size,
  icon,
  links,
  onClick,
  target,
  inputProps,
  disabled,
  isLoading,
  fullWidth,
  className,
  actionButton,
  actionButton2,
}) {
  const Button = (
    <button
      type={submit ? "submit" : "button"}
      onClick={onClick}
      {...inputProps}
      disabled={isLoading || disabled}
      className={`
        ${sizeButton(size)}
        ${
          color === "primary" &&
          "bg-[#E1B124] text-black text-base leading-6 font-semibold"
        }
        ${
          color === "primary-white" &&
          "bg-white text-redsy-1 hover:bg-redsy-3 hover:text-white fill-redsy-1 hover:fill-white"
        }
        ${
          color === "white-primaries" &&
          "bg-redsy-1 text-white hover:bg-white hover:text-redsy-1 fill-redsy-1 hover:fill-white"
        }
        ${
          color === "404" &&
          "bg-white border border-[#1E50AF] text-[#1E50AF] hover:bg-[#1E50AF] hover:text-white "
        }
        ${
          color === "propertree" &&
          "border border-[#1E50AF] text-[#1E50AF] rounded-md  "
        }
        ${color === "daftar" && " bg-[#1E50AF] rounded-md text-white "}
      
        ${
          color === "white" &&
          "bg-white text-redsy-1 border-graysy-1 border hover:bg-redsy-3 hover:text-white"
        }
        ${
          color === "white-primary" &&
          "bg-white text-redsy-1 hover:bg-redsy-3 hover:text-white fill-redsy-1 hover:fill-white"
        }
        ${
          color === "primary-white-hover" &&
          "bg-white text-redsy-1 hover:bg-graysy-2 hover:text-redsy-3"
        }
        ${
          color === "black-white-border" &&
          "bg-black text-white border-2 rounded border-white"
        }
        ${color === "secondary" && "button-secondary"}
        ${
          color === "success" &&
          "bg-green-500 rounded shadow text-white transition hover:bg-green-700"
        }
        ${
          color === "successs" &&
          "bg-[#1B5E20] rounded shadow text-white transition hover:bg-green-700"
        }
        ${
          color === "survey" &&
          "bg-white border border-[#FAFBFC] rounded shadow text-black transition hover:bg-green-700"
        }
        ${
          color === "transparent" &&
          "bg-transparent rounded-md text-blacksy-3 hover:bg-redsy-3 hover:!text-white"
        }
        ${
          color === "red-border" &&
          "bg-transparent border-2 rounded border-blacksy-4 text-redsy-3 hover:bg-redsy-3 hover:text-white"
        }
${
  color === "login-new" &&
  "font-semibold rounded-md cursor-pointer select-none flex justify-center items-center px-4 h-12 lg:h-10 bg-[#69530C] hover:bg-[#333333] text-white shadow-lg hover:shadow-none"
}


        ${icon ? "space-x-2 flex" : ""}
        ${fullWidth ? "w-full" : ""}
        transform duration-300 capitalize font-semibold flex justify-center align-center gap-2
  

        ${
          actionButton2 &&
          "p-4 lg:p-0 md:mb-0 font-semibold  rounded-md cursor-pointer select-none flex justify-center items-center px-4 h-12 lg:h-10 hover:!text-white bg-redsy-1 hover:!bg-redsy-3 !text-white shadow-lg shadow-redsy-1/50 hover:shadow-none"
        }
        ${className}
      `}
    >
      {title}
      {isLoading ? (
        <svg
          className="animate-spin duration-75 h-5 w-5 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : (
        icon
      )}
    </button>
  );
  return (
    <>
      {links ? (
        <Link legacyBehavior href={links}>
          <a
            tabIndex="-1"
            target={target}
            className={fullWidth ? "block" : "inline-block"}
            aria-label="Read more about Beli Rumah"
          >
            {Button}
          </a>
        </Link>
      ) : (
        Button
      )}
    </>
  );
}
