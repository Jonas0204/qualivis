import { AUDIT_PAGE_LOADED, AUDIT_PAGE_UNLOADED, AUDIT_SAVED } from './constants';

const initialState = { items: [], loading: false, error: null };

export default (state = initialState, action) => {
  switch (action.type) {
    case AUDIT_PAGE_LOADED:
      return { ...state, items: action.payload, loading: false, error: action.error ? action.payload : null };
    case AUDIT_PAGE_UNLOADED:
      return initialState;
    case AUDIT_SAVED:
      return { ...state, items: state.items.map(item => (item.id === action.payload.id ? action.payload : item)) };
    default:
      return state;
  }
};
