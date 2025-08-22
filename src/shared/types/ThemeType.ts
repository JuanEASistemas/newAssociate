
export interface IThemeContextData {
  theme: ITheme;
  themeName: string;
  toggleTheme: () => void;
}

export interface IThemeProps {
  children: React.ReactNode;
}

export type ThemeColors = {

  primary: string;
  secondary: string;
  success: string;
  info: string;
  warning: string;
  error: string;

  contrastPrimary: string;
  contrastSecondary: string;
  contrastSuccess: string;
  contrastInfo: string;
  contrastWarning: string;
  contrastError: string;

  background: string;

  textPrimary: string;
  textSecondary: string;
  textDisable: string;

  paper: string;
  default: string;
  border: string;
  shadow: string;

  surface: string;
  placeholder: string;
  backdrop: string;

  font: string;
  cardBoder: string;
  cardShadow: string;
  card: string;

};

export type IThemeName = 'light' | 'dark';

export type ITheme = {
  name: IThemeName;
  colors: ThemeColors;
};
