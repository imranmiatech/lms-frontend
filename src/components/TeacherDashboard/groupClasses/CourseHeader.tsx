interface CourseHeaderProps {
  title: string;
  description: string;
  image: string;
}

export default function CourseHeader({
  title,
  description,
  image,
}: CourseHeaderProps) {
  return (
    <div className="flex items-start gap-4">
      <img
        src={image}
        alt={title}
        className="w-[90px] h-[70px] rounded-xl object-cover shrink-0"
      />
      <div>
        <h1 className="text-[24px] font-bold text-gray-900">{title}</h1>
        <p className="text-[13px] text-gray-500 mt-1 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
