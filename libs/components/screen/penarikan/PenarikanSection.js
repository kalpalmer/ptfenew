import { useState } from "react";

const PenarikanSection = ({ currentBalance, setCurrentBalance }) => {
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [message, setMessage] = useState("");
  const adminBank = "6500";
  function formatWithSeparator(value) {
    return value.toLocaleString("en-EN");
  }

  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount - adminBank);

    if (isNaN(amount) || amount <= 0) {
      setMessage("Nominal Wajib di isi.");
      return;
    }

    if (amount < 93500) {
      setMessage("Minimal penarikan Rp 100,000");
      return;
    }

    if (amount > currentBalance) {
      setMessage("Saldo anda tidak mencukupi!");
      return;
    }

    const updatedBalance = currentBalance - amount;
    setCurrentBalance(updatedBalance);

    setMessage(
      alert(
        `Berhasil melakukan penarikan saldo sebesar ${new Intl.NumberFormat(
          "en-EN",
          {
            style: "currency",
            currency: "IDR",
            currencyDisplay: "symbol",
            minimumSignificantDigits: 3,
          }
        )
          .format(amount)
          .replace("IDR", "Rp")}`
      )
    );
    setWithdrawAmount("");
  };
  return (
    <section className="w-full lg:w-3/4 px-4 md:px-0 md:pl-4 lg:pl-0 md:mt-6">
      {/* SECTION PENARIKAN */}
      <div className="rounded-none md:rounded-l bg-white p-4 lg:p-6 space-y-4">
        <div className="flex flex-col space-y-4">
          <h1 className="text-gray-700 text-base md:text-xl font-semibold">
            Penarikan
          </h1>
          <p>Masukkan jumlah penarikan anda.</p>
          <input
            className="border-2 border-gray-400 rounded p-2"
            type="text"
            placeholder="IDR"
            value={
              withdrawAmount === "" ? "" : formatWithSeparator(withdrawAmount)
            }
            onChange={(e) => {
              const numericValue = parseFloat(e.target.value.replace(/,/g, ""));
              setWithdrawAmount(isNaN(numericValue) ? "" : numericValue);
            }}
          />
          {message?.length ? <p className="text-red-600">{message}</p> : null}
          <div className="flex flex-row items-baseline gap-1">
            <span className="rounded-full border-2 border-gray-300 px-1.5 text-center text-xs font-semibold text-gray-300">
              i
            </span>
            <p className="text-gray-500 text-sm text-justify">
              Jumlah penarikan anda akan dikurangi sebesar Rp 6.500 sebagai
              biaya admin. maksimal penarikan IDR 20.000.000.
            </p>
          </div>
          <div className="bg-yellow-100 rounded border border-yellow-400 p-2 text-xs md:text-sm text-center lg:text-left">
            <p className="text-gray-400">
              Informasi bank anda salah? Kirimkan email konfirmasi perubahan ke
              <a className="text-[#4072D6] ml-1">support@propertree.id</a>
            </p>
          </div>
          <button
            className="bg-[#4072D6] text-white text-sm md:text-base font-semibold p-2 md:p-3 rounded hover:bg-blue-600 w-max md:w-48 ml-auto"
            onClick={handleWithdraw}
          >
            Konfirmasi Penarikan
          </button>
        </div>
      </div>
      <div className="rounded-none md:rounded-l bg-gray-200 p-4 lg:p-6 space-y-2 text-gray-400 text-justify">
        <h1 className="text-base md:text-lg font-extrabold">NOTE</h1>
        <p className="text-xs md:text-sm">
          Penarikan harus diverifikasi melalui email kamu. Pastikan hanya kamu
          yang menerima email verifikasi penarikan. Setelah kamu mengkonfirmasi
          penarikan dana, kami akan mengkonfirmasi kembali dan mengirimkan dana
          penarikan ke rekening yang terdaftar di akun kamu.
        </p>
      </div>
    </section>
  );
};

export default PenarikanSection;
