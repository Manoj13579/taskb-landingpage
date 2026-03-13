import activeImage from "../assets/active.png";
import upcomingImage from "../assets/upcoming.png";
import ongoingImage from "../assets/ongoing.png";

export default function Courses() {
  return (
    <section className="w-full px-4 md:px-10 lg:px-20 py-10 font-sans">
      {/* Heading */}
      <p className="text-gray-600 text-base md:text-xl font-medium">
        Explore our classes and master trending skills!
      </p>
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mt-1">
        Dive Into <span className="text-green-600">What's Hot Right Now!</span> 🔥
      </h2>

      {/* Main Wrapper (ALL THREE IMAGES IN SAME ROW, PROPORTIONS LIKE FIGMA) */}
      <div className="mt-10 flex flex-col md:flex-row gap-6">
        {/* LEFT BIG CARD — Active (≈ 60%) */}
        <div className="w-full md:w-[50%] rounded-3xl overflow-hidden">
          <img
            src={activeImage}
            alt="Active Courses"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT SIDE — Upcoming + Ongoing in SAME ROW with proportional widths */}
        <div className="flex w-full md:w-[50%] gap-6">
          {/* Upcoming — ≈ 20% of full row */}
          <div className="w-1/2 md:w-1/2 rounded-3xl overflow-hidden">
            <img
              src={upcomingImage}
              alt="Upcoming Courses"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Ongoing — ≈ 20% of full row */}
          <div className="w-1/2 md:w-1/2 rounded-3xl overflow-hidden">
            <img
              src={ongoingImage}
              alt="Ongoing Courses"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}