import React from "react";

export default function SectionCustomerService() {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8 md:my-16">
        <div
          className="
            bg-[#1E50AF] md:rounded-lg 
            flex flex-col md:flex-row justify-between items-center 
            p-6 md:p-8 
            text-center md:text-left 
            bg-no-repeat bg-right-bottom
          "
          // Background image hanya aktif di layar md ke atas menggunakan CSS media query di dalam style
          style={{ backgroundImage: "url('/illustration/ellipse.svg')" }}
        >
          {/* Bagian Kiri: Gambar & Teks Deskripsi */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            <img
              src="/illustration/customer-service.svg"
              alt="Customer Service"
              className="w-24 h-24 md:w-auto md:h-auto"
            />
            <p className="text-white text-base font-normal leading-7 max-w-sm">
              Jika kamu memiliki pertanyaan lebih lanjut silahkan hubungi salah
              satu layanan support kami
            </p>
          </div>

          {/* Bagian Kanan: Kontak */}
          <div className="flex flex-col space-y-3 mt-6 md:mt-0">
            <a
              href="mailto:support@propertree.id"
              className="flex items-center gap-3 group"
            >
              <img src="/icon/email.svg" className="w-6 h-6" />
              <p className="text-[#F2F2F2] font-semibold leading-7 text-sm sm:text-base group-hover:underline">
                support@propertree.id
              </p>
            </a>
            <a
              href="tel:+622111180602"
              className="flex items-center gap-3 group"
            >
              <img src="/icon/telephone.svg" className="w-6 h-6" />
              <p className="text-[#F2F2F2] font-semibold leading-7 text-sm sm:text-base group-hover:underline">
                +62 21 1118 0602
              </p>
            </a>
            <a
              href="https://wa.me/622111180602"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
            >
              <img src="/icon/wa.svg" className="w-6 h-6" />
              <p className="text-[#F2F2F2] font-semibold leading-7 text-sm sm:text-base group-hover:underline">
                +62 21 1118 0602
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
