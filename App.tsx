import React, { useState } from 'react';
import MainMenu from './components/MainMenu';
import PhysiologyView from './components/PhysiologyView';
import FocusView from './components/FocusView';
import LanguageView from './components/LanguageView';
import ImaginationView from './components/ImaginationView';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);

  const goBack = () => setCurrentView(ViewState.HOME);

  return (
    <div className="font-sans">
      {currentView === ViewState.HOME && <MainMenu onSelect={setCurrentView} />}
      {currentView === ViewState.PHYSIOLOGY && <PhysiologyView onBack={goBack} />}
      {currentView === ViewState.FOCUS && <FocusView onBack={goBack} />}
      {currentView === ViewState.LANGUAGE && <LanguageView onBack={goBack} />}
      {currentView === ViewState.IMAGINATION && <ImaginationView onBack={goBack} />}
    </div>
  );
};

export default App;