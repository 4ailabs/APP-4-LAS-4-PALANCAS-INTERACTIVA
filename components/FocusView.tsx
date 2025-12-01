import React, { useState } from 'react';
import { ArrowLeft, Check, AlertCircle, Target } from 'lucide-react';

interface FocusViewProps {
  onBack: () => void;
}

const FocusView: React.FC<FocusViewProps> = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [focusInput, setFocusInput] = useState('');
  const [newFocusInput, setNewFocusInput] = useState('');

  const handleFocusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (focusInput.trim()) setStep(2);
  };

  const handleHelpful = () => {
    // If it's helpful, we just reinforce it.
    setNewFocusInput(focusInput); // The new focus is the same as the old one
    setStep(4);
  };

  const handleLimiting = () => {
    setStep(3);
  };

  const handleNewFocusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newFocusInput.trim()) setStep(4);
  };

  return (
    <div className="min-h-screen bg-focus/5 p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <button 
          onClick={onBack} 
          className="flex items-center text-focus font-semibold mb-6 hover:underline"
        >
          <ArrowLeft className="w-5 h-5 mr-1" /> Volver
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8 border-t-8 border-focus">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">🎯 Palanca de Enfoque</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Tu atención es tu filtro de la realidad. Lo que buscas, encuentras.
          </p>

          <div className="min-h-[300px] flex flex-col justify-center">
            {step === 1 && (
              <form onSubmit={handleFocusSubmit} className="animate-in fade-in slide-in-from-right duration-300">
                <label className="block text-2xl font-bold text-gray-800 mb-4">
                  ¿En qué has estado enfocándote últimamente?
                </label>
                <textarea
                  value={focusInput}
                  onChange={(e) => setFocusInput(e.target.value)}
                  className="w-full p-4 text-lg border-2 border-green-100 rounded-xl focus:border-focus focus:ring-0 outline-none transition-colors mb-6"
                  placeholder="Ej: En todo lo que tengo pendiente..."
                  rows={3}
                  autoFocus
                />
                <button 
                  type="submit"
                  disabled={!focusInput.trim()}
                  className="w-full bg-focus text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Continuar
                </button>
              </form>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right duration-300 text-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Reflexiona</h3>
                <p className="text-xl text-gray-600 italic mb-8">"{focusInput}"</p>
                <p className="text-lg font-medium text-gray-700 mb-8">
                  ¿Enfocarte en esto te ayuda o te limita en este momento?
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={handleHelpful}
                    className="flex flex-col items-center p-6 border-2 border-green-100 rounded-xl hover:bg-green-50 transition-colors"
                  >
                    <Check className="w-8 h-8 text-focus mb-2" />
                    <span className="font-bold text-gray-800">Me ayuda</span>
                  </button>
                  <button 
                    onClick={handleLimiting}
                    className="flex flex-col items-center p-6 border-2 border-red-100 rounded-xl hover:bg-red-50 transition-colors"
                  >
                    <AlertCircle className="w-8 h-8 text-red-500 mb-2" />
                    <span className="font-bold text-gray-800">Me limita</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleNewFocusSubmit} className="animate-in fade-in slide-in-from-right duration-300">
                <label className="block text-2xl font-bold text-gray-800 mb-4">
                  ¿En qué <span className="text-focus">QUIERES</span> enfocarte en su lugar?
                </label>
                <p className="text-gray-500 mb-4 text-sm">Elige algo que te empodere o te de solución.</p>
                <textarea
                  value={newFocusInput}
                  onChange={(e) => setNewFocusInput(e.target.value)}
                  className="w-full p-4 text-lg border-2 border-green-100 rounded-xl focus:border-focus focus:ring-0 outline-none transition-colors mb-6"
                  placeholder="Ej: En lo que sí puedo controlar..."
                  rows={3}
                  autoFocus
                />
                <button 
                  type="submit"
                  disabled={!newFocusInput.trim()}
                  className="w-full bg-focus text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Establecer Nuevo Enfoque
                </button>
              </form>
            )}

            {step === 4 && (
              <div className="animate-in zoom-in duration-500 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-10 h-10 text-focus" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Tu Nuevo Enfoque</h3>
                <div className="bg-focus text-white p-6 rounded-2xl shadow-lg my-6 transform rotate-1">
                  <p className="text-2xl font-medium">"{newFocusInput}"</p>
                </div>
                <p className="text-gray-600 max-w-md mx-auto mb-8">
                  Repite esto mentalmente varias veces ahora. Tu Sistema de Activación Reticular (SAR) comenzará a buscar evidencia de esto inmediatamente.
                </p>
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
    </div>
  );
};

export default FocusView;