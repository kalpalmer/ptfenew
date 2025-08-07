export const landFormReducer = (initialState, action) => {
    switch (action.type) {
      case 'PUT_DATA':
        return {
          ...initialState,
          ...action.payload,
        };
      case 'CLEAR_DATA':
        return null
      default:
        throw new Error(`Unhandled action type: ${action.type}`);
    }
  };
  