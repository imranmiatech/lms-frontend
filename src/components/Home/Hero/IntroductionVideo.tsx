import braensVideo from "@/assets/BraensVideo/braensVideo.mp4";

const IntroductionVideo = () => {
  return (
    <section className="py-16 md:py-24 bg-white px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-center text-[#111111] mb-10 md:mb-14 font-sans">
          Introduction about Braens
        </h2>
        
        <div className="w-full max-w-[960px] rounded-[16px] md:rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)] bg-black">
          <video 
            src={braensVideo} 
            controls 
            className="w-full h-auto object-cover"
            poster="" // You can add a poster image here if needed in the future
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default IntroductionVideo;
