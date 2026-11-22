import { PURCHASING_PAGE_LOADED, PURCHASING_PAGE_UNLOADED, PURCHASING_SAVED } from './constants';

const initialState = { items: [], loading: false, error: null };

export default (state = initialState, action) => {
  switch (action.type) {
    case PURCHASING_PAGE_LOADED:
      return { ...state, items: action.payload, loading: false, error: action.error ? action.payload : null };
    case PURCHASING_PAGE_UNLOADED:
      return initialState;
    case PURCHASING_SAVED:
      return { ...state, items: state.items.map(item => (item.id === action.payload.id ? action.payload : item)) };
    default:
      return state;
  }
};
