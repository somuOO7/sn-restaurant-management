import { ChevronLeft, Sofa } from "lucide-react";

export default function Header({
  type,
  title,
}: {
  type: "guest-with-table" | "guest-normal";
  title?: string;
}) {
  const renderContent = () => {
    switch (type) {
      case "guest-with-table":
        return (
          <>
            <p className="font-bold text-2xl">{title}</p>

            <div className="flex items-start gap-4 bg-orange-100 text-orange-800 px-2 py-1 rounded-4xl">
              <Sofa className="size-4" />
              <p className="font-semibold text-sm text-nowrap">Table 01</p>
            </div>
          </>
        );

      case "guest-normal":
        return (
          <div className="flex gap-4 text-xl font-semibold">
            <ChevronLeft />
            <p>{title}</p>
          </div>
        );
      default:
        return <></>;
    }
  };

  return (
    <div className="flex items-center justify-between">{renderContent()}</div>
  );
}
