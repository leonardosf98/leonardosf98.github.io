import { createTheme } from "@mantine/core";

const fontStack =
  "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export const theme = createTheme({
  primaryColor: "blue",
  defaultRadius: "md",
  fontFamily: fontStack,
  headings: { fontFamily: fontStack },
});
