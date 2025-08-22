import React, { useState, useCallback } from 'react';


const tarotMessages = [
  { card: "🌟", title: "Ulduz", message: "Ümidlərinizi yüksək tutun, kainat sizə dəstək verir" },
  { card: "🌙", title: "Ay", message: "Daxili səsinizi dinləyin, intuisiyanız güclüdür" },
  { card: "☀️", title: "Günəş", message: "Uğur və sevinc yolunuzdadır" },
  { card: "🔮", title: "Kristal", message: "Aydınlıq və hikmət axtardığınız cavabları gətirəcək" },
  { card: "🦋", title: "Kəpənək", message: "Transformasiya zamanıdır, dəyişimə açıq olun" },
  { card: "🌸", title: "Çiçək", message: "Yeni başlanğıclar və böyümə sizə gəlir" }
];

const ChakraTest = () => {
  const questions = [
    "Gündəlik həyatda özünüzü enerjisiz hiss edirsiniz?",
    "Emosional olaraq tez yüklənirsiniz?",
    "Stresslə başa çıxmaqda çətinlik yaşayırsınız?",
    "Bədəninizdə tez-tez gərginlik və ya ağrı hiss edirsiniz?",
    "Yuxu keyfiyyətinizdə problemlər olur?"
  ];

  const chakraMapping = [
    "Root (Əsas) Çakrası",
    "Sacral (Həzm) Çakrası",
    "Solar Plexus (Günəş Sinəsi) Çakrası",
    "Heart (Ürək) Çakrası",
    "Throat (Boğaz) Çakrası"
  ];

  const [answers, setAnswers] = useState(Array(questions.length).fill(""));
  const [result, setResult] = useState("");

  const handleAnswer = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    if (answers.includes("")) {
      alert("Xahiş edirik testi sona qədər tamamlayın!");
      return;
    }

    let problemIndex = -1;
    for (let i = 0; i < answers.length; i++) {
      if (answers[i] === "Bəli" || answers[i] === "Bəzən") {
        problemIndex = i;
        break;
      }
    }

    if (problemIndex === -1) {
      setResult("Hal-hazırda heç bir çakra balanssız görünmür.");
    } else {
      setResult(`${chakraMapping[problemIndex]} balanssız ola bilər.`);
    }
  };

  return (
    <section className="px-4 py-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-cinzel text-3xl font-bold mb-8 drop-shadow-md">Çakra Balansı Testi</h2>

        {questions.map((q, i) => (
          <div key={i} className="mb-6 p-6 rounded-2xl shadow-lg border border-gray-700 bg-black/50 text-left">
            <p className="text-lg font-bold mb-3">{q}</p>
            <div className="flex flex-wrap gap-4">
              {["Bəli", "Xeyr", "Bəzən", "Heç vaxt"].map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(i, opt)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${answers[i] === opt
                      ? "bg-white/20 text-white"
                      : "bg-gray-700/80 text-gray-200 hover:bg-gray-600"
                    }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}

        <button
          onClick={handleSubmit}
          className="mt-4 bg-pink-400 text-white px-8 py-4 rounded-xl font-bold hover:bg-pink-500 transition-all duration-300"
        >
          Hansi Çakrada Problem Var?
        </button>

        {result && (
          <div className="mt-8 p-6 rounded-2xl shadow-lg border border-gray-700 bg-pink-400 text-center">
            <p className="text-white text-lg font-bold">{result}</p>
          </div>
        )}
      </div>
    </section>
  );
};


const HomePage = () => {
  const [dailyCards, setDailyCards] = useState([]);
  const [isCardsRevealed, setIsCardsRevealed] = useState(false);

  const revealDailyCards = useCallback(() => {
    const shuffled = [...tarotMessages].sort(() => 0.5 - Math.random());
    setDailyCards(shuffled.slice(0, 3));
    setIsCardsRevealed(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center  bg-pink-200 text-white">
      <section className="px-4 py-12 mt-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-cinzel text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
            Ruhani Yolculuğunuza
            <span className="block text-white drop-shadow-lg">Xoş Gəlmisiniz</span>
          </h1>
          <p className="font-inter text-white text-lg mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Daxili hikmətinizi kəşf edin, ruhunuzun səsini dinləyin və həyatınızın yolunu tapın
          </p>
        </div>
      </section>

      <section className="px-4 py-8 w-full max-w-6xl text-center">
        <h2 className="font-cinzel text-3xl font-bold mb-4 drop-shadow-md">Günün Mesajı</h2>
        <p className="font-inter text-white mb-8 drop-shadow-md">Kainatın sizə göndərdiyi 3 xüsusi mesaj</p>

        {!isCardsRevealed ? (
          <button
            onClick={revealDailyCards}
            className="bg-black/50 text-white px-8 py-3 rounded-full font-inter font-medium hover:shadow-xl transition-all duration-300"
          >
            Kartları Aç ✨
          </button>
        ) : (
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {dailyCards.map((card, index) => (
              <div key={index} className="bg-black/50 rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-700">
                <div className="text-6xl mb-4">{card.card}</div>
                <h3 className="font-cinzel text-xl font-bold mb-3">{card.title}</h3>
                <p className="font-inter text-gray-300 leading-relaxed">{card.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <ChakraTest />

      <section className="px-4 py-8 pb-15 w-full max-w-4xl text-center">
        <h2 className="font-cinzel text-3xl font-bold mb-8 drop-shadow-md">Ruhani Məsləhətlər</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: "🌿", title: "Sakitlik", text: "Hər gün bir neçə dəqiqə nəfəsinizə diqqət edin." },
            { icon: "📖", title: "Öyrən", text: "Ruhunuzu qidalandıracaq kitab oxumağa vaxt ayırın." },
            { icon: "🪷", title: "Meditasiya", text: "Günün sonunda sakit bir mühitdə özünüzlə qalın." },
            { icon: "🌙", title: "Ayın Fazası", text: "Bu gün Ayın enerjisi niyyətlərinizi dəstəkləyir." },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-black/50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-700"
            >
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="font-cinzel text-xl font-bold mb-2">{item.title}</h3>
              <p className="font-inter text-gray-300">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
