const StepSection = () => {
  return (
    <section className="px-4 md:px-0">
      <div className="rounded-lg bg-white p-4 lg:p-8 mt-6 space-y-4">
        <div className="mr-1">
          <hr className="z-0 border-4 border-gray-300 mx-6" />
          <hr className="z-10 -mt-2 border-4 border-[#4072D6] mx-6" />
        </div>
        <div className="flex flex-row justify-between">
          <div className="flex flex-col">
            <span className="bg-[#4072D6] w-4 py-2 rounded-full -mt-7 mx-auto" />
            <p>Register</p>
            <img
              alt="icon"
              src="/icon/icon_checklist.svg"
              className="w-6 mx-auto"
            />
          </div>
          <div className="flex flex-col">
            <span className="bg-[#4072D6] w-4 py-2 rounded-full -mt-7 mx-auto" />
            <p>Data Diri</p>
            <img
              alt="icon"
              src="/icon/icon_checklist.svg"
              className="w-6 mx-auto"
            />
          </div>
          <div className="flex flex-col">
            <span className="bg-[#4072D6] w-4 py-2 rounded-full -mt-7 mx-auto" />
            <p>Verifikasi</p>
            <img
              alt="icon"
              src="/icon/icon_checklist.svg"
              className="w-6 mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepSection;
