import { useState, useMemo } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { ColorModeContext } from "./ThemeContext";

// 여기서 children은 이 컴포넌트 아래에 들어가는 거 전부임 여기서는 앱이겠죠
export function ColorModeProvider({ children }) {
  const [mode, setMode] = useState("dark");

  // 화면을 다시 랜더링할때 이 값이 안 바뀌어도 다시 그리는 걸 방지하고자 useMemo를 사용함 (이것처럼 작은 거는 별 타격이 없어도 프로젝트가 커지면 타격이 생기겠지)
  // 그 material ui자체에서 테마 변경할 때 이것 저것 적게 시키는 걸 저 안에 적었다고 보면 됨
  const colorMode = useMemo(
    // 이 안에 있는 것들은 메모리에 기억이 됨
    // 콜백형태로 쓰는 이유는 갑자기 업데이트를 많이하면 못따라올 수도 있어서
    // 저 아래에 mode는 비교하는 용도임 약간 mode=???랑 같다고 보면 됨
    () => ({
      mode,
      toggleColorMode: () =>
        setMode((prev) => (prev === "dark" ? "light" : "dark")),
    }),
    [mode],
  );

  // 이 위에 있는 놈이 현재 모드를 알려줬으니까 이 친구가 지금 모드랑 비교해보고 다르면 다시 테마를 그리는 거임
  const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}