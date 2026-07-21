interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

function PageHeader({
  title,
  subtitle,
}: PageHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="text-5xl font-bold">{title}</h1>

      {subtitle && (
        <p className="mt-2 text-gray-600 text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default PageHeader;