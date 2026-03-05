import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useSchemes() {
  return useQuery({
    queryKey: [api.schemes.list.path],
    queryFn: async () => {
      const res = await fetch(api.schemes.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch schemes");
      return api.schemes.list.responses[200].parse(await res.json());
    },
  });
}
