const ResumeComparison = ({ changes }: { changes: string[] }) => {
    if (!changes || changes.length === 0) return null;

    return (
        <div className="rounded-2xl shadow-md w-full bg-gradient-to-b from-emerald-light to-light-white p-8 flex flex-col gap-4">
            <p className="text-2xl font-semibold">What Changed in Your Improved Resume</p>
            <p className="text-lg text-gray-500">
                Compared to your original resume (shown on the left), here is what
                the AI changed or improved:
            </p>
            <div className="flex flex-col gap-3">
                {changes.map((change, index) => (
                    <div className="flex flex-row gap-3 items-start" key={index}>
                        <img src="/icons/check.svg" alt="changed" className="w-4 h-4 mt-1 shrink-0" />
                        <p className="text-lg text-gray-700">{change}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ResumeComparison;