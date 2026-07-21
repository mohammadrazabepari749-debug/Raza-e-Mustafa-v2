import { BookOpen, CheckCircle } from "lucide-react";

interface QuranCardProps {
  pagesRead: number;
  juz: number;
  completed: boolean;
}

function QuranCard({
  pagesRead,
  juz,
  completed,
}: QuranCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold">
        <BookOpen className="text-blue-600" />
        Today's Quran Reading
      </h2>

      <div className="space-y-3">
        <p className="text-lg">
          <strong>Pages Read:</strong> {pagesRead}
        </p>

        <p className="text-lg">
          <strong>Juz:</strong> {juz}
        </p>

        <p
          className={`flex items-center gap-2 text-lg font-semibold ${
            completed ? "text-green-600" : "text-orange-500"
          }`}
        >
          {completed ? (
            <>
              <CheckCircle size={20} />
              Completed
            </>
          ) : (
            "Pending"
          )}
        </p>
      </div>
    </div>
  );
}

export default QuranCard;