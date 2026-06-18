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
      <h2 className="text-[32px] font-medium leading-[140%] text-[#121417] font-[Inter]">
        {title}
      </h2>
      <p className="text-[#6D7379] text-base font-normal leading-[140%] font-[Inter] mt-0.5">
        {description}
      </p>
    </div>
  );
}
