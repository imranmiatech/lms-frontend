interface ISectionTitleProp {
  title: string;
  description: string;
}

export default function SectionTitleDashboard({
  title,
  description,
}: ISectionTitleProp) {
  return (
    <div className="items-start">
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 font-sans tracking-tight">
        {title}
      </h2>
      <p className="text-sm text-gray-500 font-sans mt-0.5">{description}</p>
    </div>
  );
}
