

import { create } from 'zustand';
import { IHappening } from '@/shared/types';


interface ICheckinStore {
  happening: IHappening | null;
  storeHappening: (appening: IHappening) => void;
  removeHappening: () => void;
}



export const CheckinStore = create<ICheckinStore>((set) => ({
  happening: null,
  storeHappening: (happening: IHappening) => set({happening}),
  removeHappening: () => set({}),
}));

