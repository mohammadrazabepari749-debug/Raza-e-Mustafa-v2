import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTodayQuran } from "../../services/quran.service";

function QuranForm() {
  const queryClient = useQueryClient();

  const [pagesRead, setPagesRead] = useState(0);
  const [juz, setJuz] = useState(1);

  const mutation = useMutation({
    mutationFn: () =>
      updateTodayQuran({
        pagesRead,
        juz,
        completed: true,
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["quran"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });

  return (
    <div className="mb-6 rounded-xl bg-white p-6 shadow">
      <h2 className="mb-5 text-2xl font-bold">
        Update Today's Reading
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        <input
          type="number"
          placeholder="Pages Read"
          value={pagesRead}
          onChange={(e) => setPagesRead(Number(e.target.value))}
          className="rounded-lg border p-3"
        />

        <input
          type="number"
          placeholder="Juz"
          value={juz}
          onChange={(e) => setJuz(Number(e.target.value))}
          className="rounded-lg border p-3"
        />
      </div>

      <button
        onClick={() => mutation.mutate()}
        disabled={mutation.isPending}
        className="mt-5 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
      >
        {mutation.isPending
          ? "Saving..."
          : "Save Today's Reading"}
      </button>
    </div>
  );
}

export default QuranForm;