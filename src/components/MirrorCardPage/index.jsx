import React, { useState } from 'react';

const MirrorCardPage = () => {
  const [selectedSpread, setSelectedSpread] = useState(null);
  const [revealedCards, setRevealedCards] = useState([]);
  const [isReading, setIsReading] = useState(false);

  const spreads = [
    {
      id: 'daily',
      name: 'Günlük Mesaj',
      description: 'Bugün üçün bir kart',
      cards: 1,
      questions: ['Bugün mənim üçün hansı mesaj var?'],
    },
    {
      id: 'insight',
      name: 'Daxili Baxış',
      description: 'Özünüzü daha yaxşı anlamaq üçün',
      cards: 3,
      questions: [
        'Sənin bugünkü dərsin nədir?',
        'Daxilində gizli qalan nədir?',
        'Sənə hansı mesaj lazımdır?',
      ],
    },
  ];

  const cardMeanings = [
    { card: '🌟', title: 'Ulduz', message: 'Ümid və rəhbərlik sizinlədir. Yolunuz aydındır.' },
    { card: '🌙', title: 'Ay', message: 'Intuisiyanızı dinləyin. Gizli həqiqətlər açılacaq.' },
    { card: '☀️', title: 'Günəş', message: 'Sevinc və uğur sizə gəlir. Özünüzə inanın.' },
    { card: '🔮', title: 'Kristal', message: 'Aydınlıq və hikmət axtardığınız cavabları verir.' },
    { card: '🦋', title: 'Transformasiya', message: 'Dəyişim zamanıdır. Yenilənməyə hazır olun.' },
    { card: '🌸', title: 'Böyümə', message: 'Yeni imkanlar və başlanğıclar sizə gəlir.' },
    { card: '🕊️', title: 'Sülh', message: 'Daxili harmoniya və sakitlik tapacaqsınız.' },
    { card: '💎', title: 'Dəyər', message: 'Öz dəyərinizi tanıyın və qiymətləndirin.' },
  ];

  const drawCards = (spread) => {
    setSelectedSpread(spread);
    setIsReading(true);
    const shuffled = [...cardMeanings].sort(() => 0.5 - Math.random());
    const drawn = shuffled.slice(0, spread.cards);
    setTimeout(() => {
      setRevealedCards(drawn);
    }, 1000);
  };

  const resetReading = () => {
    setSelectedSpread(null);
    setRevealedCards([]);
    setIsReading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-pink-200 text-white px-4 py-8">
      <div className="max-w-4xl w-full mt-24">

        {!selectedSpread ? (
          <div className="text-center">
            <div className="animate-fade-in mb-12">
              <div className="text-8xl mb-6 animate-float">🪞</div>
              <h1 className="font-cinzel text-4xl font-bold mb-4 drop-shadow-md">
                Özünlə Söhbət Et
              </h1>
              <p className="font-inter text-lg max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                Daxili səsinizi dinləyin və özünüzlə dürüst söhbət edin. Kartlar sizə lazım olan mesajı çatdıracaq.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {spreads.map((spread) => (
                <div
                  key={spread.id}
                  onClick={() => drawCards(spread)}
                  className="bg-black/50 rounded-2xl p-8 shadow-lg border border-gray-700 hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                    {spread.cards === 1 ? '🔮' : '🌟'}
                  </div>
                  <h3 className="font-cinzel text-xl font-bold mb-2">{spread.name}</h3>
                  <p className="font-inter text-gray-300 mb-4">{spread.description}</p>
                  <div className="text-pink-400 font-inter text-sm font-medium">{spread.cards} kart çək →</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="font-cinzel text-3xl font-bold mb-8 drop-shadow-md">{selectedSpread.name}</h2>

            {isReading && revealedCards.length === 0 && (
              <div className="animate-fade-in mb-8">
                <div className="text-6xl mb-4 animate-float">🔮</div>
                <p className="font-inter text-gray-300 mb-6">Kartlar qarışdırılır... Niyyətinizi düşünün</p>
                <div className="flex justify-center space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-3 h-3 bg-pink-400 rounded-full animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    ></div>
                  ))}
                </div>
              </div>
            )}

            {revealedCards.length > 0 && (
              <div className="animate-fade-in">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                  {revealedCards.map((card, index) => (
                    <div key={index} className="animate-card-flip" style={{ animationDelay: `${index * 0.3}s` }}>
                      <div className="bg-black/50 rounded-2xl p-6 shadow-lg border border-gray-700">
                        <div className="text-6xl mb-4 animate-float">{card.card}</div>
                        <h3 className="font-cinzel text-lg font-bold mb-2">{card.title}</h3>
                        <p className="font-inter text-sm text-pink-400 mb-3">{selectedSpread.questions[index]}</p>
                        <p className="font-inter text-gray-300 leading-relaxed">{card.message}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-black/50 rounded-2xl p-6 mb-8 border border-gray-700">
                  <h3 className="font-cinzel text-xl font-bold mb-4">Ümumiləşdirmə</h3>
                  <p className="font-inter text-gray-300 leading-relaxed">
                    Bu kartlar sizə daxili hikmətinizin səsini çatdırır. Hər mesajı ürəyinizdə hiss edin və həyatınızda necə tətbiq edə biləcəyinizi düşünün. Unutmayın ki, cavablar həmişə sizin daxilinizdədir.
                  </p>
                </div>

                <button
                  onClick={resetReading}
                  className="bg-gradient-to-r from-pink-400 to-pink-500 text-white px-8 py-3 rounded-full font-inter font-medium hover:shadow-lg transition-all duration-300"
                >
                  Yeni Oxuma
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MirrorCardPage;
