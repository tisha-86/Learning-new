import { cn } from "~/lib/utils";

const templates: { id: ResumeTemplate; name: string; description: string; accent: string }[] = [
    { id: "classic", name: "Classic", description: "Clean, single-column, ATS-safe", accent: "#111827" },
    { id: "modern", name: "Modern", description: "Teal header band, bold sections", accent: "#0F766E" },
    { id: "minimal", name: "Minimal", description: "Light, spacious, subtle accents", accent: "#78716C" },
    { id: "executive", name: "Executive", description: "Centered, formal, letterhead-style", accent: "#1E3A5F" },
    { id: "compact", name: "Compact", description: "Dense, fits more on one page", accent: "#4338CA" },
];

const TemplateSelector = ({
                              selected,
                              onSelect,
                          }: {
    selected: ResumeTemplate;
    onSelect: (t: ResumeTemplate) => void;
}) => {
    return (
        <div className="flex flex-col gap-3 w-full">
            <p className="font-medium text-lg text-dark-200">Choose a Resume Template</p>
            <div className="flex flex-row gap-4 flex-wrap">
                {templates.map((t) => (
                    <button
                        key={t.id}
                        type="button"
                        onClick={() => onSelect(t.id)}
                        className={cn(
                            "flex flex-col gap-2 p-4 rounded-2xl border-2 transition-all w-48 text-left cursor-pointer bg-white",
                            selected === t.id
                                ? "border-emerald-dark shadow-md"
                                : "border-gray-200 hover:border-gray-300"
                        )}
                    >
                        <div className="w-full h-20 rounded-lg overflow-hidden border border-gray-100 flex flex-col">
                            <div
                                className="w-full"
                                style={{
                                    height: t.id === "modern" ? "35%" : "18%",
                                    backgroundColor: t.accent,
                                }}
                            />
                            <div className="flex-1 flex flex-col gap-1 p-2">
                                <div className="w-3/4 h-1 bg-gray-300 rounded" />
                                <div className="w-full h-1 bg-gray-200 rounded" />
                                <div className="w-5/6 h-1 bg-gray-200 rounded" />
                            </div>
                        </div>
                        <div>
                            <p className="font-semibold text-sm text-dark-200">{t.name}</p>
                            <p className="text-xs text-gray-500">{t.description}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TemplateSelector;