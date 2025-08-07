import { useRouter } from "next/navigation";

const BreadcrumbSection = ({ title }) => {
  const router = useRouter();
  return (
    <div className="pt-20 lg:pt-28 mx-auto px-6 max-w-7xl items-center text-xs md:text-base">
      <p className="text-gray-600">
        <a className="cursor-pointer" onClick={() => router.push("/investasi")}>Pendanaan</a> {">"} Detail{" "}
        {">"}
        <a className=" pl-1 font-semibold text-[#4072D6]">{title}</a>
      </p>
    </div>
  );
};

export default BreadcrumbSection;
