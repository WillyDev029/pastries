import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: Props) {
  const center = align === "center";
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`section-kicker ${light ? "text-[#E8D3BB]" : ""}`}>{eyebrow}</p>
      <h2
        className={`mt-4 font-serif text-4xl leading-tight tracking-tight sm:text-5xl ${
          light ? "text-[#FBF7F2]" : "text-chocolate"
        }`}
      >
        {title}
      </h2>
      <div className={`mt-5 flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className={`h-px w-12 ${light ? "bg-[#D8B07A]/70" : "bg-caramel/60"}`} />
        <span className={`h-1.5 w-1.5 rotate-45 ${light ? "bg-[#D8B07A]" : "bg-caramel"}`} />
        <span className={`h-px w-12 ${light ? "bg-[#D8B07A]/70" : "bg-caramel/60"}`} />
      </div>
      {description ? (
        <p
          className={`mt-6 text-base leading-8 sm:text-lg ${
            light ? "text-[#EFE3D5]/88" : "text-chocolate-light"
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
