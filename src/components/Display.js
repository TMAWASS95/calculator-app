import { Paper, Typography } from "@mui/material";

const Display = ({ value }) => {
  return (
    <Paper
      className="mb-4 p-4 rounded-xl bg-gray-800"
      sx={{ backgroundColor: "#16213e" }}
    >
      <Typography
        variant="h3"
        className="text-right text-white font-mono break-all"
        sx={{
          minHeight: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
        }}
      >
        {value}
      </Typography>
    </Paper>
  );
};

export default Display;
