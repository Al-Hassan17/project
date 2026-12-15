import React from "react";
import { createContext } from "react";

export const ThemeContext = createContext({
  theme: 'light',
  setTheme: () => {},
})
