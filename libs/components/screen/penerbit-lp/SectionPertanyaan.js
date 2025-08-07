export function SectionPertanyaanPenerbit() {
  return (
    <section className="md:mx-12 mt-12 lg:mt-24 rounded-2xl">
      <div className="max-w-7xl mx-auto pr-5 pl-5">
        <p className="md:text-2xl text-lg font-bold leading-10">
          Mengapa Bergabung Bersama Kami?
        </p>
        <div className="grid md:grid-cols-2 grid-cols-1 md:gap-24">
          <div className="md:inline-flex pt-12">
            <img src="/illustration/aman.svg" />
            <p className="text-xl text-black leading-8 font-semibold md:pl-6">
              Aman dan Terintegrasi <br />
              <span className="text-[#4F4F4F] text-base font-normal leading-7">
                Kami bekerjasama dan terintegrasi dengan baik dengan lembaga
                terpercaya seperti KSEI, Bank Kustodian, dan Rekening Escrow
                agar setiap transaksi dan keamanan data di platform kami aman.
              </span>
            </p>
          </div>
          <div className="md:inline-flex pt-12">
            <img src="/illustration/live-support.svg" />
            <p className="text-xl text-black leading-8 font-semibold md:pl-6">
              Live Support <br />
              <span className="text-[#4F4F4F] text-base font-normal leading-7">
                Tim support kami akan membantu menjawab setiap pertanyaan anda.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
