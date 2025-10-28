import { Button } from "@mui/material";

const CalcButton = ({ label, onClick, color, bg }) => {
  return (
    <Button
      fullWidth
      variant="contained"
      onClick={onClick}
      className="h-16 text-lg font-bold"
      sx={{
        backgroundColor: bg || "#34495e",
        "&:hover": { backgroundColor: color || "#2c3e50" },
      }}
    >
      {label}
    </Button>
  );
};

export default CalcButton;
