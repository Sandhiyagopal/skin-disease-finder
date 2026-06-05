import HistoryService, { CreateHistoryRequest, HistoryItem } from '@/services/HistoryService';
import { create } from 'zustand';

interface HistoryState {
  history: HistoryItem[];
  isLoading: boolean;
  error: string | null;

  fetchHistory: () => Promise<void>;

  addToHistory: (
    data: CreateHistoryRequest
  ) => Promise<void>;

  deleteFromHistory: (
    id: string
  ) => Promise<void>;

  clearHistory: () => Promise<void>;
}

export const useHistoryStore =
  create<HistoryState>((set) => ({
    history: [],
    isLoading: false,
    error: null,

    fetchHistory: async () => {
      set({
        isLoading: true,
        error: null,
      });

      try {
        const response =
          await HistoryService.getHistory();

        set({
          history: response.history ?? [],
          isLoading: false,
        });
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.detail ||
            error?.message,
          isLoading: false,
        });
      }
    },

    addToHistory: async (
      data: CreateHistoryRequest
    ) => {
      try {
        const response =
          await HistoryService.addHistory(data);

        if (response.analysis) {
          set((state) => ({
            history: [
              response.analysis,
              ...state.history,
            ],
          }));
        }
      } catch (error: any) {
        console.error(
          'Add history error:',
          error
        );

        set({
          error:
            error?.response?.data?.detail ||
            error?.message ||
            'Failed to save history',
        });
      }
    },

    deleteFromHistory: async (
      id: string
    ) => {
      try {
        await HistoryService.deleteHistoryItem(
          id
        );

        set((state) => ({
          history: state.history.filter(
            (item) => item.id !== id
          ),
        }));
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.detail ||
            error?.message,
        });
      }
    },

    clearHistory: async () => {
      try {
        await HistoryService.clearHistory();

        set({
          history: [],
        });
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.detail ||
            error?.message,
        });
      }
    },
  }));