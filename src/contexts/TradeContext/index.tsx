import { useMemo, useReducer } from 'react';

import TradeContext from './context';
import { reducer } from './reducer';

export const initialState = {
  loading: false,
  error: null,
  result: null,
};
export type InitialState = typeof initialState;

export type Action = { type: string; payload: any };

export default function TradeContextProvider({ children }: { children: any }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <TradeContext.Provider value={value}>{children}</TradeContext.Provider>;
}
