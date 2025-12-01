export enum ViewState {
  HOME = 'HOME',
  PHYSIOLOGY = 'PHYSIOLOGY',
  FOCUS = 'FOCUS',
  LANGUAGE = 'LANGUAGE',
  IMAGINATION = 'IMAGINATION',
}

export interface LeversConfig {
  id: ViewState;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  bgColor: string;
  textColor: string;
}
