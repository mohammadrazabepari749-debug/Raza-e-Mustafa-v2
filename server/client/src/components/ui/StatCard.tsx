interface StatCardProps {
  title: string;
  value: string | number;
}

function StatCard({ title, value }: StatCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h3 className="text-sm text-gray-500">{title}</h3>

      <p className="mt-3 text-3xl font-bold text-blue-600">
        {value}
      </p>
    </div>
  );
}

export default StatCard;