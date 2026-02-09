import Container from "@/components/layout/Container";
import { COURSE_TOPICS } from "@/lib/data";

export default function CourseOutlineTable() {
  const mid = Math.ceil(COURSE_TOPICS.length / 2);
  const leftTopics = COURSE_TOPICS.slice(0, mid);
  const rightTopics = COURSE_TOPICS.slice(mid);
  const rows = leftTopics.map((left, i) => ({
    left,
    right: rightTopics[i],
  }));

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[var(--bg-section-alt)]">
      <Container>
        <div className="bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-sm)] overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 py-3 sm:py-4 px-4 sm:px-6 flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-white/20 flex items-center justify-center">
              <span className="font-display text-sm font-extrabold text-white">B</span>
            </div>
            <h2 className="font-display text-lg sm:text-[22px] font-extrabold text-white">
              Course Outline
            </h2>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse table-zebra">
              <thead>
                <tr>
                  <th className="bg-blue-500 text-white font-display text-xs sm:text-sm font-bold py-2.5 sm:py-3 px-3 sm:px-4 text-left w-10 sm:w-12">
                    No.
                  </th>
                  <th className="bg-blue-500 text-white font-display text-xs sm:text-sm font-bold py-2.5 sm:py-3 px-3 sm:px-4 text-left">
                    Topic
                  </th>
                  <th className="bg-blue-500 text-white font-display text-xs sm:text-sm font-bold py-2.5 sm:py-3 px-3 sm:px-4 text-left w-10 sm:w-12 hidden md:table-cell">
                    No.
                  </th>
                  <th className="bg-blue-500 text-white font-display text-xs sm:text-sm font-bold py-2.5 sm:py-3 px-3 sm:px-4 text-left hidden md:table-cell">
                    Topic
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ left, right }) => (
                  <tr key={left.no}>
                    <td className="font-display font-bold text-blue-600 text-center py-2.5 sm:py-3 px-3 sm:px-4 border-b border-[var(--border-default)] text-sm">
                      {left.no}
                    </td>
                    <td className="font-body text-xs sm:text-sm text-[var(--text-primary)] py-2.5 sm:py-3 px-3 sm:px-4 border-b border-[var(--border-default)]">
                      <span className="text-blue-500 font-semibold">{left.subject}:</span>{" "}
                      {left.topic}
                    </td>
                    {right && (
                      <>
                        <td className="font-display font-bold text-blue-600 text-center py-2.5 sm:py-3 px-3 sm:px-4 border-b border-[var(--border-default)] hidden md:table-cell text-sm">
                          {right.no}
                        </td>
                        <td className="font-body text-xs sm:text-sm text-[var(--text-primary)] py-2.5 sm:py-3 px-3 sm:px-4 border-b border-[var(--border-default)] hidden md:table-cell">
                          <span className="text-blue-500 font-semibold">{right.subject}:</span>{" "}
                          {right.topic}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
}
