import {create} from "zustand";

export const useProviderStore = create(set => ({
  providerId: 0,
  setProviderId: ({providerId}) => set(() => ({providerId})), // Fix: correctly updating the state
}));
