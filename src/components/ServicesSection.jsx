import serviceImage from "../assets/service.png";
import partners from "../assets/partners.png";

export default function ServicesSection() {
  return (
    <section className="bg-white py-24 px-6 lg:px-24">

      <div className="max-w-full mx-auto">

        {/* Top content */}
        <div className="flex flex-col lg:flex-row justify-between gap-12">

          {/* Left text */}
          <div className="max-w-lg">
            <p className="text-3xl font-semibold mb-4">
              Experience our expert solutions tailored to enhance your business
              with top-tier design, development, and animation.
            </p>

            <button className="mt-8 bg-blue-600 text-white px-6 py-2 rounded-full">
              Services
            </button>
          </div>

          {/* Right heading */}
          <div className="text-left lg:text-right">
            <h2 className="text-4xl lg:text-5xl font-bold">UI & UX</h2>
            <h2 className="text-4xl lg:text-5xl font-bold mt-2">
              Development
            </h2>
            <h2 className="text-4xl lg:text-5xl font-bold mt-2">
              Blockchain
            </h2>
          </div>

        </div>

        {/* Service Image */}
        <div className="mt-20 rounded-2xl overflow-hidden">
          <img
            src={serviceImage}
            alt="service"
            className="w-full object-cover"
          />
        </div>

        {/* Partners */}
        <div className="mt-20 text-center">

          <p className="text-lg font-bold mb-8">Our Partners</p>

          <img
            src={partners}
            alt="partners"
            className="mx-auto max-w-6xl w-full"
          />

        </div>

      </div>

    </section>
  );
}