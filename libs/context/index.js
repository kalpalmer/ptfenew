import React, { createContext, useContext, useReducer } from "react";
import {
  fetchProject,
  initialState,
  stepperReducer,
} from "./reducers";
import { landFormReducer } from "./reducers/landFormData";

const AuthStateContext = createContext();
const AuthDispatchContext = createContext();

export function useAuthState() {
  const context = useContext(AuthStateContext);
  if (context === undefined) {
    throw new Error("useAuthState must be used within a AuthProvider");
  }

  return context;
}

export function useAuthDispatch() {
  const context = useContext(AuthDispatchContext);
  if (context === undefined) {
    throw new Error("useAuthDispatch must be used within a AuthProvider");
  }

  return context;
}

export const AuthProvider = ({ children }) => {
  const [s1, d1] = useReducer(fetchProject, initialState.project);
  const [stepper, dispatchStepper] = useReducer(
    stepperReducer,
    initialState.stepper
  );
  const [landFormData, dispatchLandForm] = useReducer(
    landFormReducer,
    initialState.landFormData
  );
  const state = { s1, stepper, landFormData };
  const dispatch = { d1, dispatchStepper, dispatchLandForm };
  return (
    <AuthStateContext.Provider value={state}>
      <AuthDispatchContext.Provider value={dispatch}>
        {children}
      </AuthDispatchContext.Provider>
    </AuthStateContext.Provider>
  );
};

export * from "./actions";
