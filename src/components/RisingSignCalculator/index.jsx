import React, { useState } from "react";

const risingSigns = [
  { sign: "Qoç", startHour: 6, endHour: 8 },
  { sign: "Buğa", startHour: 8, endHour: 10 },
  { sign: "Əkizlər", startHour: 10, endHour: 12 },
  { sign: "Xərçəng", startHour: 12, endHour: 14 },
  { sign: "Şir", startHour: 14, endHour: 16 },
  { sign: "Qız", startHour: 16, endHour: 18 },
  { sign: "Tərəzi", startHour: 18, endHour: 20 },
  { sign: "Əqrəb", startHour: 20, endHour: 22 },
  { sign: "Oxatan", startHour: 22, endHour: 24 },
  { sign: "Oğlaq", startHour: 0, endHour: 2 },
  { sign: "Dolça", startHour: 2, endHour: 4 },
  { sign: "Balıqlar", startHour: 4, endHour: 6 },
];

function calculateRisingSign(hour, minute) {
  let totalHour = hour + minute / 60;
  for (let i = 0; i < risingSigns.length; i++) {
    let start = risingSigns[i].startHour;
    let end = risingSigns[i].endHour;
    if (end === 0) end = 24;
    if (totalHour >= start && totalHour < end) return risingSigns[i].sign;
  }
  return "Bilinmir";
}

const hourOptions = [...Array(24).keys()];
const minuteOptions = [...Array(60).keys()];
const secondOptions = [...Array(60).keys()];

const CustomSelect = ({ label, options, value, onChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full">
      <label className="block mb-2 font-semibold">{label}</label>
      <div
        onClick={() => setOpen(!open)}
        className="w-full bg-black/30 text-white px-5 py-3 rounded-xl cursor-pointer shadow-sm hover:ring-2 hover:ring-pink-400 transition text-lg"
      >
        {value !== "" ? value.toString().padStart(2, "0") : label}
      </div>
      {open && (
        <ul className="absolute left-0 mt-1 w-full bg-black/70 border border-gray-700 rounded-xl max-h-60 overflow-auto z-30">
          {options.map((opt) => (
            <li
              key={opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className="px-5 py-3 hover:bg-pink-400 cursor-pointer text-lg"
            >
              {opt.toString().padStart(2, "0")}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default function RisingSignCalculator() {
  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const [second, setSecond] = useState("");
  const [risingSign, setRisingSign] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (hour === "" || minute === "" || second === "") {
      alert("Zəhmət olmasa saat, dəqiqə və saniyəni seçin!");
      return;
    }
    const sign = calculateRisingSign(Number(hour), Number(minute));
    setRisingSign(sign);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-pink-300 via-white to-purple-200 text-white px-4 py-12">
      <div className="max-w-md w-full mt-12 p-10 rounded-3xl bg-black/50 shadow-xl border border-gray-700">
        <h2 className="text-3xl font-cinzel font-extrabold mb-8 text-center drop-shadow-md">
          Yüksələn Bürc Hesablama
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col gap-6">
            <CustomSelect label="Saat" options={hourOptions} value={hour} onChange={setHour} />
            <CustomSelect label="Dəqiqə" options={minuteOptions} value={minute} onChange={setMinute} />
            <CustomSelect label="Saniyə" options={secondOptions} value={second} onChange={setSecond} />
          </div>

          <button
            type="submit"
            className="w-full bg-pink-400 text-white font-bold py-3 rounded-xl shadow-md hover:bg-pink-500 active:scale-95 transition-transform duration-150 mt-4"
          >
            Hesabla
          </button>
        </form>

        {risingSign && (
          <div className="mt-8 text-center text-2xl font-extrabold tracking-wide bg-pink-400 p-5 rounded-xl shadow-lg border border-pink-300">
            Sənin Yüksələn Bürcün: <span className="text-4xl text-white ml-2">{risingSign}</span>
          </div>
        )}
      </div>
    </div>
  );
}
