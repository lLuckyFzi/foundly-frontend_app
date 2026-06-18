import { useQuery } from "@tanstack/react-query";
import { verificationService } from "@/services/admin/verification.service";

export const useGetPendingVerificationsQuery =
  () => {
    return useQuery({
      queryKey: [
        "admin",
        "verifications",
      ],
      queryFn:
        verificationService.getPendingVerifications,
    });
  };