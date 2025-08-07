import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className={`fixed right-3 bottom-3 md:right-6 md:bottom-6 transition duration-300 z-30 ${show ? 'translate-y-0' : 'translate-y-[80px]'}`}>
      <button className="bg-[#1E50AF] p-3 shadow-md rounded-full border border-white shadow-redsy-2/50" onClick={scrollToTop}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.43269 0.632812L0.747534 9.4875C0.68894 9.55547 0.656128 9.64219 0.656128 9.73359L0.656128 11.8078C0.656128 11.9812 0.871753 12.0609 0.984253 11.9297L8.10925 3.72187V17.4375C8.10925 17.5406 8.19363 17.625 8.29675 17.625H9.703C9.80613 17.625 9.8905 17.5406 9.8905 17.4375V3.72422L17.0155 11.932C17.1303 12.0633 17.3436 11.9836 17.3436 11.8102V9.66562C17.3436 9.62109 17.3272 9.57656 17.2968 9.54375L9.56707 0.632812C9.49651 0.551676 9.40937 0.48662 9.31152 0.442038C9.21367 0.397457 9.1074 0.374388 8.99988 0.374388C8.89235 0.374388 8.78608 0.397457 8.68824 0.442038C8.59039 0.48662 8.50325 0.551676 8.43269 0.632812Z" fill="white"/>
        </svg>
      </button>
    </div>
  );
}
