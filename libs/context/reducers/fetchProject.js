export const fetchProject = (initialState, action) => {
  switch (action.type) {
    case 'REQUEST_PROJECT':
      return {
        ...initialState,
        loading: true,
      };
    case 'PROJECT_SUCCESS':
      return {
        ...initialState,
        statusFetching: action.status,
        project: action.payload,
        loading: false,
      };
    case 'PROJECT_ERROR':
      return {
        ...initialState,
        statusFetching: action.status,
        project: action.error,
        loading: false,
      };
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
};
