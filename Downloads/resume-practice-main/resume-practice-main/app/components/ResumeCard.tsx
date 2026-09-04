import { Link } from "react-router";
import ScoreCircle from "~/components/ScoreCircle";
import { useEffect, useState } from "react";
import { usePuterStore } from "~/lib/puter";

const ResumeCard = ({
                        resume: { id, companyName, jobTitle, feedback, imagePath, resumePath },
                        onDelete,
                    }: {
    resume: Resume;
    onDelete?: (id: string) => void;
}) => {
    const { fs, kv } = usePuterStore();
    const [resumeUrl, setResumeUrl] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const loadResume = async () => {
            const blob = await fs.read(imagePath);
            if (!blob) return;
            let url = URL.createObjectURL(blob);
            setResumeUrl(url);
        };

        void loadResume();
    }, [imagePath]);

    const handleDelete = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const confirmed = window.confirm("Delete this resume? This cannot be undone.");
        if (!confirmed) return;

        setIsDeleting(true);

        try {
            const kvDeleted = await kv.delete(`resume:${id}`);
            console.log("KV delete result for", id, ":", kvDeleted);
        } catch (err) {
            console.error("KV delete threw an error:", err);
        }

        try {
            if (imagePath) await fs.delete(imagePath);
        } catch (err) {
            console.error("Image file delete failed:", err);
        }

        try {
            if (resumePath) await fs.delete(resumePath);
        } catch (err) {
            console.error("Resume file delete failed:", err);
        }

        // Remove from UI regardless, since the KV record deletion is the
        // important part and we've logged any individual failures above.
        onDelete?.(id);
    };

    return (
        <Link
            to={`/resume/${id}`}
            className="resume-card animate-in fade-in duration-1000 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl relative hover:z-10 border border-transparent hover:border-emerald-dark/10"
        >
            <div className="resume-card-header">
                <div className="flex flex-col gap-2">
                    {companyName && (
                        <h2 className="text-black! font-bold wrap-break-word">
                            {companyName}
                        </h2>
                    )}
                    {jobTitle && (
                        <h3 className="text-lg wrap-break-word text-gray-500">
                            {jobTitle}
                        </h3>
                    )}
                    {!companyName && !jobTitle && (
                        <h2 className="text-black! font-bold">Resume</h2>
                    )}
                </div>
                <div className="shrink-0">
                    <ScoreCircle score={feedback.overallScore} />
                </div>
            </div>

            <button
                onClick={handleDelete}
                disabled={isDeleting}
                title="Delete resume"
                className="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 border border-gray-200 text-red-600 hover:bg-red-50 hover:border-red-300 transition-colors shadow-sm cursor-pointer disabled:opacity-50"
            >
                {isDeleting ? "..." : "\u2715"}
            </button>

            {resumeUrl && (
                <div className="gradient-border animate-in fade-in duration-1000">
                    <div className="w-full h-full">
                        <img
                            src={resumeUrl}
                            alt="resume"
                            className="w-full h-87.5 max-sm:h-50 object-cover object-top"
                        />
                    </div>
                </div>
            )}
        </Link>
    );
};

export default ResumeCard;