import { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import Navbar from "~/components/Navbar";
import TemplateSelector from "~/components/TemplateSelector";
import ResumePDF from "~/components/ResumePDF";
import FileUploader from "~/components/FileUploader";
import { usePuterStore } from "~/lib/puter";
import { prepareReformatInstructions, ImprovedResumeFormat } from "../../constants";

const sampleResume: ImprovedResume = {
    name: "Jane Doe",
    contact: {
        location: "Dhaka, Bangladesh",
        phone: "+8801XXXXXXXXX",
        email: "jane.doe@example.com",
        linkedin: "linkedin.com/in/janedoe",
        github: "github.com/janedoe",
    },
    summary:
        "Motivated Computer Science graduate with a strong foundation in full-stack web development, AI-assisted tooling, and problem-solving. Passionate about building clean, user-focused products.",
    education: [
        {
            institution: "Sample University",
            degree: "B.Sc. in Computer Science & Engineering",
            duration: "2020 - 2026",
        },
    ],
    experience: [
        {
            title: "Junior Web Developer",
            organization: "Sample Company",
            duration: "Jun 2024 - Present",
            bullets: [
                "Built and maintained responsive web applications using React and Node.js.",
                "Collaborated with designers to translate mockups into functional interfaces.",
                "Improved page load performance by optimizing assets and queries.",
            ],
        },
    ],
    projects: [
        {
            title: "AI Resume Analyzer",
            bullets: [
                "Developed an AI-powered resume feedback tool using React and a cloud AI service.",
                "Implemented PDF generation for downloadable, ATS-friendly resumes.",
            ],
        },
    ],
    skills: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Git & GitHub",
        "REST APIs",
    ],
};

const Templates = () => {
    const { fs, ai } = usePuterStore();
    const [template, setTemplate] = useState<ResumeTemplate>("classic");
    const [file, setFile] = useState<File | null>(null);
    const [isConverting, setIsConverting] = useState(false);
    const [statusText, setStatusText] = useState("");
    const [userResume, setUserResume] = useState<ImprovedResume | null>(null);

    const handleFileSelect = (selected: File | null) => {
        setFile(selected);
    };

    const handleConvert = async () => {
        if (!file) return;

        setIsConverting(true);
        setStatusText("Uploading your resume...");

        const uploadedFile = await fs.upload([file]);
        if (!uploadedFile) {
            setStatusText("Error: Failed to upload file");
            setIsConverting(false);
            return;
        }

        setStatusText("Reading and reformatting your resume...");

        const result = await ai.feedback(
            uploadedFile.path,
            prepareReformatInstructions({ ImprovedResumeFormat })
        );

        if (!result) {
            setStatusText("Error: AI did not return a response. Please try again.");
            setIsConverting(false);
            return;
        }

        const content = result.message.content;
        const text =
            typeof content === "string"
                ? content
                : Array.isArray(content)
                    ? content.find((c: any) => c.type === "text")?.text
                    : "";

        try {
            const parsed = JSON.parse(text) as ImprovedResume;
            setUserResume(parsed);
            setStatusText("");
        } catch (err) {
            console.error("Failed to parse reformatted resume:", err);
            setStatusText("Error: Could not read the AI response. Please try again.");
        }

        setIsConverting(false);
    };

    const handleReset = () => {
        setUserResume(null);
        setFile(null);
        setStatusText("");
    };

    const displayResume = userResume || sampleResume;

    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen">
            <Navbar />

            <section className="main-section">
                <div className="page-heading py-16">
                    <h1>Try a Resume Template</h1>
                    <h2>Preview any template with sample data, or upload your own resume to reformat it.</h2>
                </div>

                <div className="flex flex-col gap-8 max-w-3xl mx-auto w-full pb-16">
                    {/* Upload section */}
                    <div className="flex flex-col gap-4 bg-white rounded-2xl p-6 shadow-sm">
                        <p className="font-medium text-lg text-dark-200">
                            Upload Your Own Resume (Optional)
                        </p>
                        <FileUploader onFileSelect={handleFileSelect} />

                        {isConverting ? (
                            <p className="text-sm text-gray-500">{statusText}</p>
                        ) : (
                            <div className="flex flex-row gap-3">
                                <button
                                    type="button"
                                    onClick={handleConvert}
                                    disabled={!file}
                                    className="primary-button w-fit disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Convert My Resume
                                </button>
                                {userResume && (
                                    <button
                                        type="button"
                                        onClick={handleReset}
                                        className="bg-gray-200 hover:bg-gray-300 text-dark-200 px-4 py-2 rounded-full text-sm font-semibold transition-colors"
                                    >
                                        Back to Sample Data
                                    </button>
                                )}
                            </div>
                        )}

                        {statusText && !isConverting && (
                            <p className="text-sm text-red-600">{statusText}</p>
                        )}
                    </div>

                    {/* Status badge */}
                    <div className="flex flex-row items-center gap-2">
                        <span
                            className={
                                userResume
                                    ? "w-2 h-2 rounded-full bg-emerald-dark"
                                    : "w-2 h-2 rounded-full bg-gray-300"
                            }
                        />
                        <p className="text-sm text-gray-500">
                            {userResume
                                ? "Showing your uploaded resume, reformatted."
                                : "Showing sample data. Upload your resume above to see it in these templates."}
                        </p>
                    </div>

                    <TemplateSelector selected={template} onSelect={setTemplate} />

                    <PDFDownloadLink
                        document={<ResumePDF resume={displayResume} template={template} />}
                        fileName={`${userResume ? "my-resume" : "sample-resume"}-${template}.pdf`}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-full text-sm font-semibold transition-colors text-center w-fit"
                    >
                        {({ loading }: { loading: boolean }) =>
                            loading
                                ? "Preparing PDF..."
                                : `Download "${template}" ${userResume ? "Resume" : "Sample"} PDF`
                        }
                    </PDFDownloadLink>
                </div>
            </section>
        </main>
    );
};

export default Templates;