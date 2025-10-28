import { Grid } from "@mui/material";
import BackspaceIcon from "@mui/icons-material/Backspace";
import CalcButton from "./CalcButton";

const ButtonPanel = ({
  inputDigit,
  inputDecimal,
  clear,
  clearEntry,
  backspace,
  performOperation,
  handleEquals,
  toggleSign,
}) => {
  return (
    <Grid container spacing={1.5}>
      {/* Row 1 */}
      <Grid item xs={3}>
        <CalcButton label="AC" onClick={clear} bg="#e74c3c" color="#c0392b" />
      </Grid>
      <Grid item xs={3}>
        <CalcButton
          label="CE"
          onClick={clearEntry}
          bg="#e67e22"
          color="#d35400"
        />
      </Grid>
      <Grid item xs={3}>
        <CalcButton
          label={<BackspaceIcon />}
          onClick={backspace}
          bg="#95a5a6"
          color="#7f8c8d"
        />
      </Grid>
      <Grid item xs={3}>
        <CalcButton
          label="÷"
          onClick={() => performOperation("÷")}
          bg="#1976d2"
        />
      </Grid>

      {/* Row 2 */}
      {[7, 8, 9].map((n) => (
        <Grid item xs={3} key={n}>
          <CalcButton label={n} onClick={() => inputDigit(n)} />
        </Grid>
      ))}
      <Grid item xs={3}>
        <CalcButton
          label="×"
          onClick={() => performOperation("×")}
          bg="#1976d2"
        />
      </Grid>

      {/* Row 3 */}
      {[4, 5, 6].map((n) => (
        <Grid item xs={3} key={n}>
          <CalcButton label={n} onClick={() => inputDigit(n)} />
        </Grid>
      ))}
      <Grid item xs={3}>
        <CalcButton
          label="-"
          onClick={() => performOperation("-")}
          bg="#1976d2"
        />
      </Grid>

      {/* Row 4 */}
      {[1, 2, 3].map((n) => (
        <Grid item xs={3} key={n}>
          <CalcButton label={n} onClick={() => inputDigit(n)} />
        </Grid>
      ))}
      <Grid item xs={3}>
        <CalcButton
          label="+"
          onClick={() => performOperation("+")}
          bg="#1976d2"
        />
      </Grid>

      {/* Row 5 */}
      <Grid item xs={3}>
        <CalcButton label="+/-" onClick={toggleSign} />
      </Grid>
      <Grid item xs={3}>
        <CalcButton label="0" onClick={() => inputDigit(0)} />
      </Grid>
      <Grid item xs={3}>
        <CalcButton label="." onClick={inputDecimal} />
      </Grid>
      <Grid item xs={3}>
        <CalcButton
          label="="
          onClick={handleEquals}
          bg="#27ae60"
          color="#229954"
        />
      </Grid>
    </Grid>
  );
};

export default ButtonPanel;
