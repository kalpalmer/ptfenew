export const stepperReducer = (initialState, action) => {
    switch (action.type) {
      case 'NEXT_STEP':
        return {
          ...initialState,
          steps: action.payload,
        };
      default:
        throw new Error(`Unhandled action type: ${action.type}`);
    }
  };
  