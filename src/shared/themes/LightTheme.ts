import { ITheme } from '@/shared/types';

export const LightTheme: ITheme = Object.freeze({
  name: 'light',
  colors: Object.freeze({

    //Cores de Status e Ação
    primary: '#385F30',
    secondary: '#ffa918',
    success:  '#33B56E' ,
    info: '#0D6EFD',
    warning: '#FFD700',
    error: '#D40E33',

    //Cores de Contraste e Texto para Botões
    contrastPrimary: '#ffffff',
    contrastSecondary: '#000000',
    contrastSuccess: '#ffffff',
    contrastInfo: '#ffffff',
    contrastWarning: '#000000',
    contrastError: '#ffffff',

    //Cores de Texto
    textPrimary: '#000000',
    textSecondary: '#6c757d' ,
    textDisable: '#a1a1a1',

    //Cores de Fundo e Componentes
    background: '#f8f9fa',
    paper: '#ffffff',
    default: '#e9ecef',
    border: '#dee2e6',
    shadow: 'rgba(0, 0, 0, 0.1)',

    surface: '#f8f9fa' ,
    placeholder: '#adb5bd' ,
    backdrop: 'rgba(0, 0, 0, 0.5)',

    // Cores que deixarão de ser usandas para remover (esperar tirar das telas)
    card: '#ffffff',
    cardBoder: '#d9dee3',
    cardShadow: '0 2px 6px 0 rgba(67, 89, 113, .12)',
    font: '#566a7f',

  }),
});
