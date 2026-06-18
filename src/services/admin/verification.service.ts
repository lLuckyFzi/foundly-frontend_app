import api from "@/services/api";

export const verificationService = {
  getPendingVerifications:
    async () => {
      const response =
        await api.get(
          "/admin/verifications/pending"
        );

      return response.data;
    },
};