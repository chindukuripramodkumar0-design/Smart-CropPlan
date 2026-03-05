import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

export function useMarketplace() {
  return useQuery({
    queryKey: [api.marketplace.list.path],
    queryFn: async () => {
      const res = await fetch(api.marketplace.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch marketplace listings");
      return api.marketplace.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateListing() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.marketplace.create.input>) => {
      const res = await fetch(api.marketplace.create.path, {
        method: api.marketplace.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create listing");
      return api.marketplace.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.marketplace.list.path] });
    },
  });
}
