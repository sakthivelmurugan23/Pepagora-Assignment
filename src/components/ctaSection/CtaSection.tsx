import Button from "../Button";

const CTASection = () => {
  return (
    <section className="w-full text-left">
      <div
        className="
          bg-gradient-to-r from-[#000000] via-[#242424] to-[#242424]
          px-6 py-8 md:px-12 md:py-10
        "
      >
        <div
          className="
            flex flex-col gap-6
            md:flex-row md:items-center md:justify-between
          "
        >
          {/* LEFT CONTENT */}
          <div className="max-w-2xl">
            <h2 className="text-xl font-semibold text-white md:text-2xl self-start">
              Ready to Optimize Your Operations?
            </h2>

            <p className="mt-2 text-sm text-gray-300 md:text-base">
              Get the latest insights on conveyor technology, industry trends,
              and product updates.
            </p>
          </div>

          {/* RIGHT ACTION */}
          <div className="shrink-0">
            <Button
              label="Request a Quote →"
              className="
                bg-white text-black
                hover:bg-gray-400
                 hover:text-white
                py-2 px-8 rounded-xl
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
