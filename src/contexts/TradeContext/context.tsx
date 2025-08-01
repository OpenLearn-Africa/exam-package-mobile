import { type Dispatch, createContext } from 'react';

import type { Action, InitialState } from '.';

const TradeContext = createContext<{
  state: InitialState;
  dispatch: Dispatch<Action>;
}>({
  state: {} as InitialState,
  dispatch: {} as Dispatch<Action>,
});

export default TradeContext;
