import { useMutation, useQueryClient } from "@tanstack/react-query";
import { completePrayer } from "../../services/namaz.service";

interface NamazCardProps {
  prayer: "fajr" | "dhuhr" | "asr" | "maghrib" | "isha";
  completed: boolean;
}

function NamazCard({
  prayer,
  completed,
}: NamazCardProps) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => completePrayer(prayer),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["namaz"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });

  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h2 className="text-2xl font-bold capitalize">
        {prayer}
      </h2>

      <p
        className={`mt-3 font-semibold ${
          completed
            ? "text-green-600"
            : "text-orange-500"
        }`}
      >
        {completed ? "Completed" : "Pending"}
      </p>

      {!completed && (
        <button
          onClick={() => mutation.mutate()}
          disabled={mutation.isPending}
          className="mt-5 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50"
        >
          {mutation.isPending
            ? "Updating..."
            : "✓ Mark Complete"}
        </button>
      )}
    </div>
  );
}

export default NamazCard;