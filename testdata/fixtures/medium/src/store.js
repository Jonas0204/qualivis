import { combineReducers, createStore } from 'redux';
import suppliers from './features/suppliers/reducer';
import purchasing from './features/purchasing/reducer';

const common = (state = { currentUser: null }, action) => (action.type === 'session/loaded' ? { ...state, currentUser: action.payload } : state);

export const store = createStore(combineReducers({ common, suppliers, purchasing }));
