import { CheckCircleIcon } from "@heroicons/react/20/solid";
import React, { useState } from "react";
import { CheckCircle, ChevronDown } from "react-feather";

const AccordionItem = ({ title, children, isOpen, onClick }) => {
  return (
    <div className="border rounded-lg overflow-hidden">
      <div
        className="flex p-3 items-center justify-between cursor-pointer bg-[#F2F8FD]"
        onClick={onClick}
      >
        <p className="text-[#4D4D4D] text-sm font-bold leading-6">{title}</p>
        <ChevronDown
          className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>
      {isOpen && (
        <div className="p-4 border-t">
          {children}
        </div>
      )}
    </div>
  );
};

export default function SectionMetodePembayaran() {
  const [openAccordion, setOpenAccordion] = useState(null);

  const handleAccordionClick = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };
  
  return (
    <section>
      <div className="bg-white shadow-md border rounded-lg p-4 md:p-6 h-full">
        <h1 className="text-[#4F4F4F] text-base font-semibold leading-8">
          Pilih metode pembayaran
        </h1>
        <hr className="border border-[#E0E0E0] mt-3 mb-6" />
        
        <div className="space-y-4">
          <AccordionItem
            title="Transfer Virtual Account"
            isOpen={openAccordion === 0}
            onClick={() => handleAccordionClick(0)}
          >
            {/* Virtual Account */}
            <p className="text-sm text-gray-600">Opsi pembayaran Virtual Account akan muncul di sini.</p>
          </AccordionItem>

          <AccordionItem
            title="Transfer Bank (Verifikasi Manual)"
            isOpen={openAccordion === 1}
            onClick={() => handleAccordionClick(1)}
          >
             {/* Transfer Bank */}
            <p className="text-sm text-gray-600">Opsi pembayaran Transfer Bank akan muncul di sini.</p>
          </AccordionItem>
        </div>

        <button className="bg-[#1E50AF] w-full rounded-md p-2.5 mt-6 text-white text-base font-semibold hover:bg-opacity-90 transition">
          Bayar
        </button>
        <p className="text-xs text-[#4F4F4F] italic font-normal leading-relaxed text-center mt-6">
          *Dengan berinvestasi melalui Propertree.id, Anda sudah membaca dan
          mengerti akan segala resiko yang dapat terjadi di kemudian hari,
          PROPERTREE.ID TIDAK BERTANGGUNG JAWAB atas segala risiko dan gugatan
          hukum, yang timbul dikemudian hari atas hasil investasi bisnis anda.
        </p>
      </div>
    </section>
  );
}