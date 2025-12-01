import React, { useState } from 'react';
import { ArrowLeft, MessageCircle, ArrowRight } from 'lucide-react';

interface LanguageViewProps {
  onBack: () => void;
}

const LanguageView: React.FC<LanguageViewProps> = ({ onBack }) => {
  const [oldPhrase, setOldPhrase] = useState('');
  const [newPhrase, setNewPhrase] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (oldPhrase && newPhrase) {
      setIsSubmitted(true);
    }
  };

  const reframes = [
    { from: "Estoy ansioso", to: "Estoy activado/emocionado" },
    { from: "Tengo un problema", to: "Tengo un desafío" },
    { from: "No puedo hacerlo", to: "Todavía no sé cómo" },
    { from: "Fracasé", to: "Aprendí qué no funciona" },
    { from: "Es terrible", to: "Es diferente a lo que esperaba" },
  ];

  return (
    <div className="min-h-screen bg-language/5 p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <button 
          onClick={onBack} 
          className="flex items-center text-language font-semibold mb-6 hover:underline"
        >
          <ArrowLeft className="w-5 h-5 mr-1" /> Volver
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8 border-t-8 border-language">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">💬 Palanca de Lenguaje</h2>
          <p className="text-gray-600 mb-6 text-lg">
            Las palabras que usas crean tu bioquímica emocional. Cambia tu vocabulario para cambiar tu experiencia.
          </p>

          {!isSubmitted ? (
            <>
              <div className="bg-orange-50 rounded-xl p-6 mb-8">
                <h3 className="text-lg font-bold text-orange-800 mb-4 flex items-center">
                  <MessageCircle className="w-5 h-5 mr-2" /> Ejemplos de Transformación
                </h3>
                <div className="space-y-3">
                  {reframes.map((item, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between text-sm sm:text-base border-b border-orange-200 pb-2 last:border-0 last:pb-0">
                      <span className="text-gray-500 line-through decoration-red-400">{item.from}</span>
                      <ArrowRight className="hidden sm:block text-language w-4 h-4 mx-2" />
                      <span className="sm:hidden text-center text-language text-xs my-1">▼</span>
                      <span className="font-bold text-gray-800">{item.to}</span>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-bold mb-2">Escribe una frase limitante que uses hoy:</label>
                  <input
                    type="text"
                    value={oldPhrase}
                    onChange={(e) => setOldPhrase(e.target.value)}
                    className="w-full p-4 rounded-xl border border-gray-300 focus:border-language focus:ring-1 focus:ring-language outline-none"
                    placeholder="Ej: Esto es un desastre..."
                  />
                </div>
                
                {oldPhrase && (
                  <div className="animate-in fade-in slide-in-from-top-2">
                    <label className="block text-gray-700 font-bold mb-2">Ahora re-etiquétala para bajar su intensidad:</label>
                    <input
                      type="text"
                      value={newPhrase}
                      onChange={(e) => setNewPhrase(e.target.value)}
                      className="w-full p-4 rounded-xl border-2 border-language/30 focus:border-language outline-none font-medium"
                      placeholder="Ej: Esto es una curva de aprendizaje..."
                    />
                  </div>
                )}

                <button 
                  type="submit"
                  disabled={!oldPhrase || !newPhrase}
                  className="w-full bg-language text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Transformar Estado
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-10 animate-in zoom-in duration-300">
              <h3 className="text-2xl text-gray-600 mb-2">Antes decías:</h3>
              <p className="text-xl text-gray-400 line-through mb-8">"{oldPhrase}"</p>
              
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <ArrowRight className="w-8 h-8 text-language transform rotate-90" />
              </div>

              <h3 className="text-2xl text-gray-800 font-bold mb-4">Ahora tu verdad es:</h3>
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-8 rounded-2xl shadow-lg mb-8">
                <p className="text-3xl font-bold">"{newPhrase}"</p>
              </div>

              <button 
                onClick={onBack}
                className="bg-gray-800 text-white px-8 py-3 rounded-full font-bold hover:bg-gray-700 transition-colors"
              >
                Volver al Menú
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LanguageView;