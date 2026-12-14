import { useQuery } from "@tanstack/react-query";
import { getMyProfile } from "../api/users.api";
import { queryKeys } from "../lib/queryKeys";
import { useAuth } from "./useAuth";

export function useCurrentUser() {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: queryKeys.profile.me(),
    queryFn: getMyProfile,
    select: (res) => res?.data?.data?.user,
    enabled: isAuthenticated,
  });
}
