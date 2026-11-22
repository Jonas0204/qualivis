import { SUPPLIERS_PAGE_LOADED, SUPPLIERS_PAGE_UNLOADED, SUPPLIERS_SAVED } from './constants';

const initialState = { items: [], loading: false, error: null };

export default (state = initialState, action) => {
  switch (action.type) {
    case SUPPLIERS_PAGE_LOADED:
      return { ...state, items: action.payload, loading: false, error: action.error ? action.payload : null };
    case SUPPLIERS_PAGE_UNLOADED:
      return initialState;
    case SUPPLIERS_SAVED:
      return { ...state, items: state.items.map(item => (item.id === action.payload.id ? action.payload : item)) };
    default:
      return state;
  }
};
