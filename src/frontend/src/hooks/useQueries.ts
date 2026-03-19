import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetRegistrations() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["registrations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRegistrations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetRegistrationCount() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["registrationCount"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getRegistrationCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDeleteRegistration() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("No actor available");
      return actor.deleteRegistration(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["registrations"] });
      queryClient.invalidateQueries({ queryKey: ["registrationCount"] });
    },
  });
}

export function useSubmitRegistration() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      category: string;
      abstractBlob: import("../backend").ExternalBlob | null;
    }) => {
      if (!actor) throw new Error("No actor available");
      return actor.submitRegistration(
        data.name,
        data.email,
        data.category,
        data.abstractBlob,
      );
    },
  });
}
