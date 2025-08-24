// todoStyles.js
const styles = {
  rootBox: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    p: 3,
    background: "linear-gradient(145deg, #0f2027, #203a43, #2c5364)",
  },

  card: {
    width: 400,
    borderRadius: 4,
    bgcolor: "#1e1e2f",
    color: "white",
    boxShadow: "0px 8px 25px rgba(0,0,0,0.6)",
  },

  headerBox: {
    textAlign: "center",
    mb: 3,
  },

  progressRow: {
    display: "flex",
    alignItems: "center",
    mt: 2,
    gap: 2,
  },

  linearProgress: {
    flexGrow: 1,
    height: 8,
    borderRadius: 5,
    bgcolor: "#333",
    "& .MuiLinearProgress-bar": {
      backgroundColor: "#00e676",
    },
  },

  counterBox: {
    bgcolor: "#2b2b3c",
    px: 2,
    py: 1,
    borderRadius: "50%",
    fontWeight: "bold",
    fontSize: "14px",
    color: "#00e676",
  },

  inputContainer: {
    display: "flex",
    bgcolor: "#2b2b3c",
    borderRadius: 3,
    p: 1,
    mb: 3,
  },

  textFieldInputProps: {
    disableUnderline: true,
    style: { color: "white" },
  },

  addButton: {
    bgcolor: "#00e676",
    color: "black",
    "&:hover": { bgcolor: "#00c853" },
  },

  listItem: {
    bgcolor: "#2b2b3c",
    borderRadius: 3,
    mb: 2,
    px: 2,
  },

  actionBox: {
    display: "flex",
    gap: 1,
  },

  icons: {
    edit: { color: "#00b0ff" },
    delete: { color: "#ff1744" },
    check: { color: "#00e676" },
    close: { color: "#ff1744" },
  },

  checkbox: {
    color: "#00e676",
    "&.Mui-checked": { color: "#00e676" },
  },

  editTextField: {
    variant: "standard",
    InputProps: {
      disableUnderline: true,
      style: { color: "white" },
    },
  },
  textFieldSx: {
    "& .MuiInputBase-input": {
      backgroundColor: "transparent",
      color: "white",
    },
    "& .MuiInput-root": {
      backgroundColor: "transparent",
    },
    "& .MuiInputBase-input:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 30px #2b2b3c inset !important",
      WebkitTextFillColor: "white !important",
    },
  },
};

export default styles;
