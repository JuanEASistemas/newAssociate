import { ITheme } from '@/shared/types';

export const DarkTheme: ITheme = Object.freeze({
  name: 'dark',
  colors: Object.freeze({

    // Cores de Status e Ação
    primary: '#ffc107',
    secondary: '#467119',
    success: '#28a745',
    info: '#17a2b8',
    warning: '#ffc107',
    error: '#dc3545',

    // Cores de Contraste e Texto para Botões
    contrastPrimary: '#000000',
    contrastSecondary: '#ffffff',
    contrastSuccess: '#ffffff',
    contrastInfo: '#ffffff',
    contrastWarning: '#000000',
    contrastError: '#ffffff',

    // Cores de Texto
    textPrimary: '#f8f9fa',
    textSecondary: '#ced4da',
    textDisable: '#6c757d',

    // Cores de Fundo e Componentes
    background: '#232333',
    paper: '#2b2c40',
    default: '#495057',
    border: '#495057',
    shadow: 'rgba(0, 0, 0, 0.4)',

    surface: '#343a40',
    placeholder: '#6c757d',
    backdrop: 'rgba(0, 0, 0, 0.7)',

    // Cores que deixarão de ser usandas para remover (esperar tirar das telas)
    card: '#2b2c40',
    cardBoder: '#495057',
    cardShadow: '0 2px 6px 0 rgba(0, 0, 0, .4)',
    font: '#f8f9fa',

  }),
});
