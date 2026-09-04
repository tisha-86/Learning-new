import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
} from "@react-pdf/renderer";

const TEAL = "#0F766E";
const TEAL_LIGHT = "#CCFBF1";

const classicStyles = StyleSheet.create({
    page: { padding: 40, fontSize: 10, fontFamily: "Helvetica", color: "#111827" },
    name: { fontSize: 20, fontWeight: 700, textAlign: "center", marginBottom: 4, color: "#111827" },
    contact: { fontSize: 9, textAlign: "center", color: "#4B5563", marginBottom: 12 },
    sectionTitle: { fontSize: 11, fontWeight: 700, borderBottom: "1.5px solid #111827", marginTop: 10, marginBottom: 6, paddingBottom: 2, textTransform: "uppercase", color: "#111827" },
    summaryText: { fontSize: 9.5, lineHeight: 1.4 },
    entryTitle: { fontSize: 10, fontWeight: 700 },
    entrySubtitle: { fontSize: 9, color: "#4B5563", marginBottom: 3 },
    bulletRow: { flexDirection: "row", marginBottom: 2 },
    bulletDot: { width: 10, fontSize: 9.5 },
    bulletText: { fontSize: 9.5, flex: 1, lineHeight: 1.4 },
    skillsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 4 },
    skillPill: { fontSize: 8.5, border: "1px solid #6B7280", color: "#111827", borderRadius: 3, paddingVertical: 2, paddingHorizontal: 6, marginRight: 4, marginBottom: 4 },
    entryBlock: { marginBottom: 8 },
    headerBand: {},
});
const modernStyles = StyleSheet.create({
    page: { padding: 0, fontSize: 10, fontFamily: "Helvetica", color: "#1a1a1a" },
    name: { fontSize: 22, fontWeight: 700, color: "#FFFFFF", marginBottom: 4 },
    contact: { fontSize: 9, color: "#CCFBF1", marginBottom: 0 },
    sectionTitle: { fontSize: 11, fontWeight: 700, color: "#0F766E", marginTop: 10, marginBottom: 6, paddingLeft: 8, borderLeft: "3px solid #0F766E", textTransform: "uppercase" },
    summaryText: { fontSize: 9.5, lineHeight: 1.45 },
    entryTitle: { fontSize: 10, fontWeight: 700 },
    entrySubtitle: { fontSize: 9, color: "#444444", marginBottom: 3 },
    bulletRow: { flexDirection: "row", marginBottom: 2 },
    bulletDot: { width: 10, fontSize: 9.5, color: "#0F766E" },
    bulletText: { fontSize: 9.5, flex: 1, lineHeight: 1.45 },
    skillsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 4 },
    skillPill: { fontSize: 8.5, backgroundColor: "#CCFBF1", color: "#134E4A", borderRadius: 10, paddingVertical: 3, paddingHorizontal: 8, marginRight: 4, marginBottom: 4 },
    entryBlock: { marginBottom: 8, paddingHorizontal: 40 },
    headerBand: { backgroundColor: "#0F766E", padding: 28, marginBottom: 16 },
});
const minimalStyles = StyleSheet.create({
    page: { padding: 46, fontSize: 10, fontFamily: "Helvetica", color: "#292524" },
    name: { fontSize: 19, fontWeight: 400, textAlign: "left", marginBottom: 2, letterSpacing: 1, color: "#292524" },
    contact: { fontSize: 8.5, textAlign: "left", color: "#78716C", marginBottom: 16 },
    sectionTitle: { fontSize: 9.5, fontWeight: 700, color: "#78716C", marginTop: 14, marginBottom: 8, letterSpacing: 2, textTransform: "uppercase" },
    summaryText: { fontSize: 9.5, lineHeight: 1.6, color: "#292524" },
    entryTitle: { fontSize: 10, fontWeight: 700 },
    entrySubtitle: { fontSize: 9, color: "#78716C", marginBottom: 4 },
    bulletRow: { flexDirection: "row", marginBottom: 3 },
    bulletDot: { width: 10, fontSize: 9.5, color: "#A8A29E" },
    bulletText: { fontSize: 9.5, flex: 1, lineHeight: 1.6 },
    skillsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
    skillPill: { fontSize: 8.5, color: "#292524", paddingVertical: 2, paddingHorizontal: 0, marginRight: 10, marginBottom: 4 },
    entryBlock: { marginBottom: 10 },
    headerBand: {},
});
const executiveStyles = StyleSheet.create({
    page: { padding: 42, fontSize: 10, fontFamily: "Helvetica", color: "#1E293B" },
    name: { fontSize: 24, fontWeight: 700, textAlign: "center", marginBottom: 2, letterSpacing: 2, textTransform: "uppercase", color: "#1E3A5F" },
    contact: { fontSize: 9, textAlign: "center", color: "#475569", marginBottom: 4 },
    sectionTitle: { fontSize: 11, fontWeight: 700, textAlign: "center", marginTop: 14, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1.5, color: "#1E3A5F" },
    summaryText: { fontSize: 9.5, lineHeight: 1.5, textAlign: "center" },
    entryTitle: { fontSize: 10, fontWeight: 700 },
    entrySubtitle: { fontSize: 9, color: "#475569", marginBottom: 3, fontStyle: "italic" },
    bulletRow: { flexDirection: "row", marginBottom: 2 },
    bulletDot: { width: 10, fontSize: 9.5, color: "#1E3A5F" },
    bulletText: { fontSize: 9.5, flex: 1, lineHeight: 1.4 },
    skillsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 4, justifyContent: "center" },
    skillPill: { fontSize: 8.5, border: "1px solid #1E3A5F", color: "#1E3A5F", borderRadius: 3, paddingVertical: 2, paddingHorizontal: 6, marginRight: 4, marginBottom: 4 },
    entryBlock: { marginBottom: 8 },
    headerBand: {},
    divider: { borderBottom: "1.5px solid #1E3A5F", marginVertical: 8 },
});
const compactStyles = StyleSheet.create({
    page: { padding: 30, fontSize: 9, fontFamily: "Helvetica", color: "#1E1B4B" },
    name: { fontSize: 16, fontWeight: 700, marginBottom: 2, color: "#1E1B4B" },
    contact: { fontSize: 8, color: "#6366F1", marginBottom: 8 },
    sectionTitle: { fontSize: 9.5, fontWeight: 700, marginTop: 7, marginBottom: 4, textTransform: "uppercase", color: "#4338CA" },
    summaryText: { fontSize: 8.5, lineHeight: 1.3 },
    entryTitle: { fontSize: 9, fontWeight: 700 },
    entrySubtitle: { fontSize: 8, color: "#6366F1", marginBottom: 2 },
    bulletRow: { flexDirection: "row", marginBottom: 1 },
    bulletDot: { width: 8, fontSize: 8.5, color: "#4338CA" },
    bulletText: { fontSize: 8.5, flex: 1, lineHeight: 1.3 },
    skillsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 3 },
    skillPill: { fontSize: 7.5, backgroundColor: "#EEF2FF", color: "#4338CA", borderRadius: 2, paddingVertical: 1, paddingHorizontal: 5, marginRight: 3, marginBottom: 3 },
    entryBlock: { marginBottom: 5 },
    headerBand: {},
    divider: {},
});
const getStyles = (template: ResumeTemplate) => {
    if (template === "modern") return modernStyles;
    if (template === "minimal") return minimalStyles;
    if (template === "executive") return executiveStyles;
    if (template === "compact") return compactStyles;
    return classicStyles;
};
const ResumePDF = ({
                       resume,
                       template = "classic",
                   }: {
    resume: ImprovedResume;
    template?: ResumeTemplate;
}) => {
    const styles = getStyles(template);
    const contactLine = [
        resume.contact?.location,
        resume.contact?.phone,
        resume.contact?.email,
        resume.contact?.linkedin,
        resume.contact?.github,
    ]
        .filter(Boolean)
        .join("   |   ");

    const HeaderContent = () => (
        <>
            <Text style={styles.name}>{resume.name}</Text>
            <Text style={styles.contact}>{contactLine}</Text>
        </>
    );

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {template === "modern" ? (
                    <View style={styles.headerBand}>
                        <HeaderContent />
                    </View>
                ) : (
                    <HeaderContent />
                )}

                <View style={template === "modern" ? { paddingHorizontal: 40 } : {}}>
                    {resume.summary && (
                        <View>
                            <Text style={styles.sectionTitle}>Summary</Text>
                            <Text style={styles.summaryText}>{resume.summary}</Text>
                        </View>
                    )}

                    {resume.education?.length > 0 && (
                        <View>
                            <Text style={styles.sectionTitle}>Education</Text>
                            {resume.education.map((edu, i) => (
                                <View key={i} style={styles.entryBlock}>
                                    <Text style={styles.entryTitle}>{edu.institution}</Text>
                                    <Text style={styles.entrySubtitle}>
                                        {edu.degree} {edu.duration ? `— ${edu.duration}` : ""}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    )}

                    {resume.experience?.length > 0 && (
                        <View>
                            <Text style={styles.sectionTitle}>Experience</Text>
                            {resume.experience.map((exp, i) => (
                                <View key={i} style={styles.entryBlock}>
                                    <Text style={styles.entryTitle}>{exp.title}</Text>
                                    <Text style={styles.entrySubtitle}>
                                        {exp.organization} {exp.duration ? `— ${exp.duration}` : ""}
                                    </Text>
                                    {exp.bullets?.map((bullet, j) => (
                                        <View key={j} style={styles.bulletRow}>
                                            <Text style={styles.bulletDot}>•</Text>
                                            <Text style={styles.bulletText}>{bullet}</Text>
                                        </View>
                                    ))}
                                </View>
                            ))}
                        </View>
                    )}

                    {resume.projects?.length > 0 && (
                        <View>
                            <Text style={styles.sectionTitle}>Projects</Text>
                            {resume.projects.map((proj, i) => (
                                <View key={i} style={styles.entryBlock}>
                                    <Text style={styles.entryTitle}>{proj.title}</Text>
                                    {proj.bullets?.map((bullet, j) => (
                                        <View key={j} style={styles.bulletRow}>
                                            <Text style={styles.bulletDot}>\u2022</Text>
                                            <Text style={styles.bulletText}>{bullet}</Text>
                                        </View>
                                    ))}
                                </View>
                            ))}
                        </View>
                    )}

                    {resume.skills?.length > 0 && (
                        <View>
                            <Text style={styles.sectionTitle}>Technical Skills</Text>
                            <View style={styles.skillsWrap}>
                                {resume.skills.map((skill, i) => (
                                    <Text key={i} style={styles.skillPill}>
                                        {skill}
                                    </Text>
                                ))}
                            </View>
                        </View>
                    )}
                </View>
            </Page>
        </Document>
    );
};

export default ResumePDF;