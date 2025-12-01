import React from 'react';
import { ViewState } from '../types';
import { Activity, Target, MessageCircle, Cloud } from 'lucide-react';

interface MainMenuProps {
  onSelect: (view: ViewState) => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onSelect }) => {
  const cards = [
    {
      id: ViewState.PHYSIOLOGY,
      title: 'Fisiología',
      subtitle: 'Cambia tu cuerpo',
      icon: <Activity className="w-12 h-12 mb-4" />,
      color: 'bg-[#3182ce]',
      hover: 'hover:bg-blue-600',
    },
    {
      id: ViewState.FOCUS,
      title: 'Enfoque',
      subtitle: 'Cambia tu atención',
      icon: <Target className="w-12 h-12 mb-4" />,
      color: 'bg-[#38a169]',
      hover: 'hover:bg-green-600',
    },
    {
      id: ViewState.LANGUAGE,
      title: 'Lenguaje',
      subtitle: 'Cambia tus palabras',
      icon: <MessageCircle className="w-12 h-12 mb-4" />,
      color: 'bg-[#dd6b20]',
      hover: 'hover:bg-orange-600',
    },
    {
      id: ViewState.IMAGINATION,
      title: 'Imaginación',
      subtitle: 'Cambia tu visualización',
      icon: <Cloud className="w-12 h-12 mb-4" />,
      color: 'bg-[#805ad5]',
      hover: 'hover:bg-purple-600',
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="text-center mb-10 animate-fade-in-down">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">Las 4 Palancas del Estado</h1>
        <p className="text-lg text-gray-600">Elige una palanca para cambiar tu estado ahora</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => onSelect(card.id)}
            className={`${card.color} ${card.hover} text-white p-8 rounded-2xl shadow-xl transform transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl flex flex-col items-center justify-center text-center group`}
          >
            <div className="transform group-hover:scale-110 transition-transform duration-300">
              {card.icon}
            </div>
            <h2 className="text-2xl font-bold mb-2">{card.title}</h2>
            <p className="text-white/90 font-medium">{card.subtitle}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MainMenu;