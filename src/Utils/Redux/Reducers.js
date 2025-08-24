const initialState = { toDo: [] };

export const ToDoreducer = (state = initialState, action) => {
  if (action.type === "addTodo") {
    return {
      ...state,
      toDo: [
        ...state.toDo,
        { id: action.payload.id, task: action.payload.task, completed: false },
      ],
    };
  } else if (action.type === "removeTodo") {
    return {
      ...state,
      toDo: [
        ...state.toDo,
        { id: action.payload.id, task: action.payload.task, completed: false },
      ],
    };
  } else if (action.type === "toggleComplete") {
    return {
      ...state,
      toDo: [
        ...state.toDo,
        { id: action.payload.id, task: action.payload.task, completed: false },
      ],
    };
  } else if (action.type === "editTodo") {
    return {
      ...state,
      toDo: [
        ...state.toDo,
        { id: action.payload.id, task: action.payload.task, completed: false },
      ],
    };
  } else return state;
};
