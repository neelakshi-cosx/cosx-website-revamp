import WorkPanel from "./WorkPanel";

export default function WorkSection() {
  return (
    <section className="py-24 pb-5 max-[920px]:py-12" id="work">
      <div className="flex justify-between items-end gap-10 flex-wrap reveal">
        <div>
          <h2 className="text-[clamp(32px,3.5vw,48px)] font-medium leading-none tracking-[-0.03em] text-(--color-text-primary) mt-3">
            Real operations, <em className="italic text-primary">transformed</em>
          </h2>
        </div>
        <p className="text-[15px] font-normal leading-[1.5] text-(--color-text-body) max-w-none whitespace-nowrap max-[920px]:whitespace-normal">
          Different industries, one pattern — fragmented operations rebuilt into a system that pays off.
        </p>
      </div>
      <WorkPanel />
    </section>
  );
}
