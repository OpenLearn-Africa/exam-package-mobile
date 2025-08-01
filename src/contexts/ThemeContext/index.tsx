import React, { createContext, useState, useContext } from 'react';
// import { Appearance } from 'react-native';
import { lightTheme } from './theme';
// darkTheme

const ThemeContext = createContext({
  theme: lightTheme,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setTheme: (theme: typeof lightTheme) => {},
});

export const useTheme = () => useContext(ThemeContext);

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState(lightTheme);

  // useEffect(() => {
  //   // Detect system's preferred color scheme (light/dark)
  //   const currentMode = Appearance.getColorScheme();
  //   setTheme(currentMode === 'dark' ? darkTheme : lightTheme);

  //   // Optional: Listen for system theme changes (for live updates)
  //   const listener = Appearance.addChangeListener(({ colorScheme }) => {
  //     setTheme(colorScheme === 'dark' ? darkTheme : lightTheme);
  //   });

  //   return () => {
  //     listener.remove();
  //   };
  // }, []);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;
