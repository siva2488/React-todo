// store.js
import { createStore } from "redux";
import { ToDoreducer } from "./Reducers";
// Load from localStorage (if exists)
const loadState = () => {
  try {
    const serializedState = localStorage.getItem("reduxState");
    return serializedState ? JSON.parse(serializedState) : undefined;
  } catch (e) {
    return undefined;
  }
};

// Save to localStorage
const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("reduxState", serializedState);
  } catch (e) {
    console.error("Can't save the data");
  }
};

const persistedState = loadState();
const store = createStore(ToDoreducer, persistedState);

// Subscribe: every time state changes, save it
store.subscribe(() => {
  saveState(store.getState());
});

export default store;
