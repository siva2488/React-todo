import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  IconButton,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Checkbox,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import styles from "./TodoList.styles";

const TodoList = () => {
  const [inputItem, setNewInputItem] = useState("");
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const toDo = useSelector((state) => state.toDo);
  const dispatch = useDispatch();

  const addToDoitem = () => {
    if (!inputItem.trim()) return; // prevent empty todos

    const lastItem = toDo[toDo.length - 1]?.id ?? 0;
    dispatch({
      type: "addTodo",
      payload: { id: lastItem + 1, task: inputItem },
    });
    setNewInputItem("");
  };

  const removeItem = (itemId) => {
    const remainingItem = toDo.filter((item) => item.id !== itemId);
    dispatch({
      type: "removeTodo",
      payload: remainingItem,
    });
  };

  const toggleComplete = (itemId) => {
    const updatedItem = toDo.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    dispatch({ type: "toggleComplete", payload: updatedItem });
  };

  const startEditing = (item) => {
    setEditId(item.id);
    setEditValue(item.task);
  };

  const saveEdit = (itemId) => {
    if (!editValue.trim()) return;
    const updatedItem = toDo.map((item) =>
      item.id === itemId ? { ...item, task: editValue, completed: false } : item
    );
    dispatch({ type: "editTodo", payload: updatedItem });
    setEditId(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditValue("");
  };

  // Progress calculation
  const completedCount = toDo.filter((item) => item.completed).length;
  const progress = toDo.length ? (completedCount / toDo.length) * 100 : 0;

  return (
    <Box sx={styles.rootBox}>
      <Card sx={styles.card}>
        <CardContent>
          {/* Header */}
          <Box sx={styles.headerBox}>
            <Typography variant="h5" fontWeight="bold">
              Todo Done
            </Typography>
            <Typography variant="body2" color="gray">
              Keep it up!
            </Typography>

            <Box sx={styles.progressRow}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={styles.linearProgress}
              />
              <Box sx={styles.counterBox}>
                {completedCount}/{toDo.length || 0}
              </Box>
            </Box>
          </Box>

          {/* Input */}
          <Box sx={styles.inputContainer}>
            <TextField
              fullWidth
              variant="standard"
              placeholder="Write your task"
              InputProps={styles.textFieldInputProps}
              sx={styles.textFieldSx}
              value={inputItem}
              onChange={(e) => setNewInputItem(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addToDoitem()}
            />
            <IconButton onClick={addToDoitem} sx={styles.addButton}>
              <AddIcon />
            </IconButton>
          </Box>

          {/* Todo Items */}
          <List>
            {toDo.map((item) => (
              <ListItem
                key={item.id}
                sx={styles.listItem}
                secondaryAction={
                  editId === item.id ? (
                    <Box sx={styles.actionBox}>
                      <IconButton
                        onClick={() => saveEdit(item.id)}
                        sx={styles.icons.check}
                      >
                        <CheckIcon />
                      </IconButton>
                      <IconButton onClick={cancelEdit} sx={styles.icons.close}>
                        <CloseIcon />
                      </IconButton>
                    </Box>
                  ) : (
                    <Box sx={styles.actionBox}>
                      <IconButton
                        onClick={() => startEditing(item)}
                        sx={styles.icons.edit}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        onClick={() => removeItem(item.id)}
                        sx={styles.icons.delete}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  )
                }
              >
                <Checkbox
                  checked={item.completed}
                  onChange={() => toggleComplete(item.id)}
                  sx={styles.checkbox}
                />
                {editId === item.id ? (
                  <TextField
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && saveEdit(item.id)}
                    variant="standard"
                    InputProps={{
                      disableUnderline: true,
                      style: { color: "white" },
                    }}
                    autoFocus
                  />
                ) : (
                  <ListItemText
                    primary={item.task}
                    sx={{
                      textDecoration: item.completed ? "line-through" : "none",
                      color: item.completed ? "gray" : "white",
                    }}
                  />
                )}
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};

export default TodoList;
