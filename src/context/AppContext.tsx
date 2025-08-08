import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { PriceAlert } from '../lib/supabase';
import { Phone } from '../lib/supabase';

export interface CompareItem {
  phone: Phone;
  addedAt: number;
}

interface AppState {
  compareList: CompareItem[];
  priceAlerts: PriceAlert[];
  language: 'en' | 'hi';
}

type AppAction = 
  | { type: 'ADD_TO_COMPARE'; payload: Phone }
  | { type: 'REMOVE_FROM_COMPARE'; payload: string }
  | { type: 'CLEAR_COMPARE' }
  | { type: 'ADD_PRICE_ALERT'; payload: PriceAlert }
  | { type: 'SET_LANGUAGE'; payload: 'en' | 'hi' }

const initialState: AppState = {
  compareList: [],
  priceAlerts: [],
  language: 'en',
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TO_COMPARE':
      if (state.compareList.length >= 4) return state;
      if (state.compareList.find(item => item.phone.id === action.payload.id.toString())) return state;
      return {
        ...state,
        compareList: [...state.compareList, { phone: action.payload, addedAt: Date.now() }],
      };
    case 'REMOVE_FROM_COMPARE':
      return {
        ...state,
        compareList: state.compareList.filter(item => item.phone.id.toString() !== action.payload),
      };
    case 'CLEAR_COMPARE':
      return { ...state, compareList: [] };
    case 'ADD_PRICE_ALERT':
      return { ...state, priceAlerts: [...state.priceAlerts, action.payload] };
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}