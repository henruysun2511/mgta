import { QueryClient } from "@tanstack/react-query";
function makeClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: 60_000, refetchOnWindowFocus: false, retry: 1 },
      mutations: { retry: false },
    },
  });
}
let browserClient: QueryClient | undefined;
export function getQueryClient() {
  return typeof window === "undefined"
    ? makeClient()
    : (browserClient ??= makeClient());
}
