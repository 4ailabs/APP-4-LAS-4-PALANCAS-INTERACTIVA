import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, Ear, Heart, ShieldCheck, Sparkles } from 'lucide-react';

interface ImaginationViewProps {
  onBack: () => void;
}

const ImaginationView: React.FC<ImaginationViewProps> = ({ onBack }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    goal: '',
    see: '',
    hear: '',
    feel: '',
    recover: ''
  });

  const updateAnswer = (key: keyof typeof answers, value: string) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (step < 5) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const steps = [
    {
      icon: <Sparkles className="w-10 h-10 text-imagination" />,
      title: "El Objetivo",
      question: "Piensa en algo que quieres lograr o una situación futura importante. Escríbelo:",
      placeholder: "Ej: Mi presentación del lunes...",
      field: 'goal' as const
    },
    {
      icon: <Eye className="w-10 h-10 text-imagination" />,
      title: "Visualiza el Proceso",
      question: "Cierra los ojos un momento. Imagina el PROCESO de hacerlo bien, no solo el final. ¿Qué VES exactamente?",
      placeholder: "Ej: Me veo de pie, sonriendo, moviendo las manos con confianza...",
      field: 'see' as const
    },
    {
      icon: <Ear className="w-10 h-10 text-imagination" />,
      title: "Auditoria Interna",
      question: "En esa visualización, ¿qué ESCUCHAS? (Voces externas o tu diálogo interno)",
      placeholder: "Ej: Escucho silencio atento, y mi voz firme diciendo...",
      field: 'hear' as const
    },
    {
      icon: <Heart className="w-10 h-10 text-imagination" />,
      title: "Anclaje Kinestésico",
      question: "¿Qué SIENTES en tu cuerpo mientras visualizas esto saliendo bien?",
      placeholder: "Ej: Siento calidez en el pecho y mis pies firmes en el suelo...",
      field: 'feel' as const
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-imagination" />,
      title: "Resiliencia Mental",
      question: "Imagina que surge un pequeño obstáculo. ¿Cómo te ves RECUPERÁNDOTE rápidamente?",
      placeholder: "Ej: Respiro hondo, sonrío y continúo con calma...",
      field: 'recover' as const
    }
  ];

  return (
    <div className="min-h-screen bg-imagination/5 p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <button 
          onClick={onBack} 
          className="flex items-center text-imagination font-semibold mb-6 hover:underline"
        >
          <ArrowLeft className="w-5 h-5 mr-1" /> Volver
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8 border-t-8 border-imagination min-h-[500px] flex flex-col">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">💭 Palanca de Imaginación</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Tu cerebro no diferencia completamente entre lo real y lo vívidamente imaginado.
          </p>

          {step < 5 ? (
            <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-right duration-300 key={step}">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-purple-50 p-4 rounded-full">
                  {steps[step].icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-center text-gray-800 mb-2">{steps[step].title}</h3>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-200 h-2 rounded-full mb-8">
                <div 
                  className="bg-imagination h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${((step + 1) / 5) * 100}%` }}
                ></div>
              </div>

              <label className="block text-lg font-medium text-gray-700 mb-4">
                {steps[step].question}
              </label>
              
              <textarea
                value={answers[steps[step].field]}
                onChange={(e) => updateAnswer(steps[step].field, e.target.value)}
                className="w-full p-4 border border-purple-200 rounded-xl focus:border-imagination focus:ring-1 focus:ring-imagination outline-none min-h-[120px]"
                placeholder={steps[step].placeholder}
                autoFocus
              />

              <div className="mt-auto pt-8 flex justify-between">
                <button
                  onClick={prevStep}
                  disabled={step === 0}
                  className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${step === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <ArrowLeft className="w-5 h-5 mr-2" /> Anterior
                </button>

                <button
                  onClick={nextStep}
                  disabled={!answers[steps[step].field]}
                  className="bg-imagination text-white px-8 py-3 rounded-xl font-bold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
                >
                  Siguiente <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-12 h-12 text-imagination" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">¡Mapa Mental Creado!</h3>
              <p className="text-xl text-gray-600 mb-8 max-w-lg">
                Acabas de ensayar el éxito. Tu sistema nervioso ahora tiene un "recuerdo del futuro" y sabrá cómo actuar cuando llegue el momento.
              </p>
              
              <div className="bg-purple-50 p-6 rounded-xl text-left w-full mb-8">
                <p className="font-bold text-purple-900 mb-2">Tu visualización:</p>
                <p className="text-gray-700 italic">"Lograré {answers.goal}. Veré {answers.see}, escucharé {answers.hear}, y sentiré {answers.feel}."</p>
              </div>

              <button 
                onClick={onBack}
                className="bg-gray-800 text-white px-10 py-4 rounded-full font-bold hover:bg-gray-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Volver al Menú Principal
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImaginationView;