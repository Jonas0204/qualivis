import { REPORTS_PAGE_LOADED, REPORTS_PAGE_UNLOADED, REPORTS_SAVED } from './constants';

const initialState = { items: [], loading: false, error: null };

export default (state = initialState, action) => {
  switch (action.type) {
    case REPORTS_PAGE_LOADED:
      return { ...state, items: action.payload, loading: false, error: action.error ? action.payload : null };
    case REPORTS_PAGE_UNLOADED:
      return initialState;
    case REPORTS_SAVED:
      return { ...state, items: state.items.map(item => (item.id === action.payload.id ? action.payload : item)) };
    default:
      return state;
  }
};
