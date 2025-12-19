import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useApps() {
  return useQuery({
    queryKey: [api.apps.list.path],
    queryFn: async () => {
      const res = await fetch(api.apps.list.path);
      if (!res.ok) throw new Error("Failed to fetch apps");
      const data = await res.json();
      return api.apps.list.responses[200].parse(data);
    },
  });
}

export function useApp(id: number | null) {
  return useQuery({
    queryKey: [api.apps.get.path, id],
    enabled: !!id,
    queryFn: async () => {
      if (!id) return null;
      const url = buildUrl(api.apps.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch app details");
      const data = await res.json();
      return api.apps.get.responses[200].parse(data);
    },
  });
}

export function useGenerateApp() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (prompt: string) => {
      const res = await fetch(api.apps.generate.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        throw new Error("Failed to generate app");
      }
      
      const data = await res.json();
      return api.apps.generate.responses[201].parse(data);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [api.apps.list.path] });
      toast({
        title: "App Generated Successfully",
        description: "Your new app concept is ready to view.",
      });
      return data;
    },
    onError: (error) => {
      toast({
        title: "Generation Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });
}
