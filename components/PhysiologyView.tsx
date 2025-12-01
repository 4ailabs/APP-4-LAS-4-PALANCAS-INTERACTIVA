import React, { useState, useEffect } from 'react';
import { ArrowLeft, Play, RefreshCw } from 'lucide-react';

interface PhysiologyViewProps {
  onBack: () => void;
}

type ExerciseType = 'breathing' | 'posture' | 'shaking' | null;

const PhysiologyView: React.FC<PhysiologyViewProps> = ({ onBack }) => {
  const [activeExercise, setActiveExercise] = useState<ExerciseType>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<string>('');

  // Timer Logic
  useEffect(() => {
    let interval: number | null = null;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (activeExercise === 'breathing') setBreathingPhase('¡Completado!');
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, activeExercise]);

  // Breathing Phase Logic (4-7-8)
  useEffect(() => {
    if (activeExercise === 'breathing' && isActive) {
      // Total cycle is 19 seconds. 
      // We calculate elapsed time (Total - Current) to find position in cycle.
      const totalTime = 57; // 3 cycles * 19s
      const elapsed = totalTime - timeLeft;
      const cycleTime = elapsed % 19;

      if (cycleTime < 4) {
        setBreathingPhase('INHALA (nariz)');
      } else if (cycleTime < 11) {
        setBreathingPhase('RETÉN');
      } else {
        setBreathingPhase('EXHALA (boca)');
      }
    }
  }, [timeLeft, activeExercise, isActive]);

  const startBreathing = () => {
    setActiveExercise('breathing');
    setTimeLeft(57); // 3 reps of 19 seconds
    setIsActive(true);
    setBreathingPhase('Prepárate...');
  };

  const startPosture = () => {
    setActiveExercise('posture');
    setTimeLeft(30);
    setIsActive(true);
  };

  const startShaking = () => {
    setActiveExercise('shaking');
    setTimeLeft(30);
    setIsActive(true);
  };

  const reset = () => {
    setIsActive(false);
    setActiveExercise(null);
    setTimeLeft(0);
    setBreathingPhase('');
  };

  return (
    <div className="min-h-screen bg-physio/5 p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <button 
          onClick={onBack} 
          className="flex items-center text-physio font-semibold mb-6 hover:underline"
        >
          <ArrowLeft className="w-5 h-5 mr-1" /> Volver
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8 border-t-8 border-physio">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">🫁 Palanca de Fisiología</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Tu cuerpo y tu mente son un sistema. Cambiar tu cuerpo cambia tu estado inmediatamente.
          </p>

          {!activeExercise ? (
            <div className="grid gap-4">
              <button 
                onClick={startBreathing}
                className="p-6 border-2 border-blue-100 rounded-xl hover:bg-blue-50 transition-colors text-left flex items-center justify-between group"
              >
                <div>
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-physio transition-colors">Respiración 4-7-8</h3>
                  <p className="text-sm text-gray-500">Calma el sistema nervioso rápidamente</p>
                </div>
                <Play className="text-physio opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              <button 
                onClick={startPosture}
                className="p-6 border-2 border-blue-100 rounded-xl hover:bg-blue-50 transition-colors text-left flex items-center justify-between group"
              >
                <div>
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-physio transition-colors">Postura de Poder</h3>
                  <p className="text-sm text-gray-500">Aumenta testosterona, baja cortisol</p>
                </div>
                <Play className="text-physio opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              <button 
                onClick={startShaking}
                className="p-6 border-2 border-blue-100 rounded-xl hover:bg-blue-50 transition-colors text-left flex items-center justify-between group"
              >
                <div>
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-physio transition-colors">Sacudir el Cuerpo</h3>
                  <p className="text-sm text-gray-500">Libera tensión física acumulada</p>
                </div>
                <Play className="text-physio opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {activeExercise === 'breathing' && (
                <>
                  <div className="text-6xl font-black text-physio mb-4">
                    {breathingPhase}
                  </div>
                  <p className="text-gray-500 mb-8">Inhala 4s, Retén 7s, Exhala 8s</p>
                </>
              )}

              {activeExercise === 'posture' && (
                <>
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Instrucciones</h3>
                    <ul className="text-left space-y-2 text-gray-600 bg-blue-50 p-4 rounded-lg">
                      <li>• Ponte de pie.</li>
                      <li>• Hombros hacia atrás y abajo.</li>
                      <li>• Pecho abierto y amplio.</li>
                      <li>• Barbilla ligeramente arriba.</li>
                      <li>• Manos en la cintura o brazos en 'V'.</li>
                    </ul>
                  </div>
                </>
              )}

              {activeExercise === 'shaking' && (
                <>
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">¡Muévete!</h3>
                    <p className="text-lg text-gray-600">
                      Sacude todo tu cuerpo. Manos, pies, torso. <br/>
                      Haz ruidos si lo necesitas. <br/>
                      ¡Suelta toda la rigidez!
                    </p>
                  </div>
                </>
              )}

              <div className="text-5xl font-mono font-bold text-gray-700 mb-8 bg-gray-100 px-8 py-4 rounded-2xl">
                00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
              </div>

              <button 
                onClick={reset}
                className="flex items-center space-x-2 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-full font-semibold transition-colors"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Elegir otro ejercicio</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhysiologyView;