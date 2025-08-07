export * from './fetchProject';
export * from './stepper';

export const initialState = {
  project: {
    loading: false,
    errorMessage: null,
    project: [],
    statusFetching: null,
  },
  stepper: {
    steps: 1,
  },
  landFormData: null,
};
