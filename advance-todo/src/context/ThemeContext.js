import { createContext, useContext } from "react";

// this will contain a context in the function toggleColorMode
export const ColorModeContext = createContext({ toggleColorMode: () => {} });

// 바로 위에 있는 애라 연계되는 거임
export function useColorMode() {
  // useContext가 하는 일: 코드를 위로 올라가면서 가장 가까운 ColorModeContext.Provider를 찾은 후
  // 거기에 담겨있는 value를 뱉어냄 (value 바뀌면 지 알아서 처리함)
  return useContext(ColorModeContext);
}