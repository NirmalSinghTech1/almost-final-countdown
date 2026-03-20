import Challenge from "./Challenge";

export default function Challenges() {
  return (
    <section className="flex flex-wrap items-center justify-center gap-[4em] mx-auto mt-[5em] mb-[2em] max-w-[44em]">
      <Challenge difficulty="Easy" targetTimer={1} />
      <Challenge difficulty="Not Easy" targetTimer={5} />
      <Challenge difficulty="Getting Tough" targetTimer={10} />
      <Challenge difficulty="Pros Only" targetTimer={15} />
    </section>
  );
}
