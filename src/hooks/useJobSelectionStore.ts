import { create } from 'zustand'

type JobSelectionState = {
  selectedJobIds: string[]
  toggleJob: (jobId: string) => void
  resetJobSelection: () => void
}

export const useJobSelectionStore = create<JobSelectionState>((set) => ({
  selectedJobIds: [],
  toggleJob: (jobId) =>
    set((state) => ({
      selectedJobIds: state.selectedJobIds.includes(jobId)
        ? state.selectedJobIds.filter((id) => id !== jobId)
        : [...state.selectedJobIds, jobId],
    })),
  resetJobSelection: () => set({ selectedJobIds: [] }),
}))
