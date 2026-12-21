import { RouterProvider, type RouterHistory } from "@tanstack/react-router";
import { useMemo } from "react";
import { createAppRouter } from "./router";

export type AppProps = {
  history?: RouterHistory;
};

export function App({ history }: AppProps) {
  const router = useMemo(() => createAppRouter(history), [history]);
  return <RouterProvider router={router} />;
}
