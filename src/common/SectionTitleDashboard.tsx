interface ISectionTitleProp {
  title: string;
  description: string;
}

export default function SectionTitleDashboard({
  title,
  description,
}: ISectionTitleProp) {
  return (
    <div className="flex flex-col gap-1 items-start w-full">
      <h2 className="text-2xl sm:text-[32px] font-medium leading-[140%] text-[#121417] font-[Inter] break-words w-full">
        {title}
      </h2>
      <p className="text-[#6D7379] text-sm sm:text-base font-normal leading-[140%] font-[Inter] mt-0.5 break-words w-full">
        {description}
      </p>
    </div>
  );
}



// interface ISectionTitleProp {
//   title: string;
//   description: string;
// }

// export default function SectionTitleDashboard({
//   title,
//   description,
// }: ISectionTitleProp) {
//   return (
//     <div className="items-start">
//       <h2 className="text-[32px] font-medium leading-[140%] text-[#121417] font-[Inter]">
//         {title}
//       </h2>
//       <p className="text-[#6D7379] text-base font-normal leading-[140%] font-[Inter] mt-0.5">
//         {description}
//       </p>
//     </div>
//   );
// }
