import { useMutation } from "@tanstack/react-query";
import { api, type AdmissionInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateAdmission() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: AdmissionInput) => {
      // Validate with schema first
      const validated = api.admissions.create.input.parse(data);
      
      const res = await fetch(api.admissions.create.path, {
        method: api.admissions.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to submit admission form");
      }

      return api.admissions.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Application Submitted!",
        description: "We have received your admission inquiry. We will contact you soon.",
        variant: "default",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
