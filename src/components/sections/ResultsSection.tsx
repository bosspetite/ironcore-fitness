import { TRANSFORMATIONS } from '../../content/site'
import { SectionShell } from '../ui/SectionShell'
import { Container } from '../ui/Container'

export function ResultsSection() {
  return (
    <SectionShell
      id="results"
      className="bg-white dark:bg-neutral-950"
      ariaLabelledby="results-heading"
    >
      <Container className="py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
            Transformations
          </p>
          <h2
            id="results-heading"
            className="font-display mt-4 text-3xl font-bold uppercase tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl"
          >
            Real people. Real results.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
            Believable timelines—replace with verified member stories when you
            have signed releases.
          </p>
        </div>

        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-200 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:border-neutral-800 dark:text-neutral-500">
                <th scope="col" className="pb-4 pr-6 font-display">
                  Member
                </th>
                <th scope="col" className="pb-4 pr-6 font-display">
                  Outcome
                </th>
                <th scope="col" className="pb-4 pr-6 font-display">
                  Window
                </th>
                <th scope="col" className="pb-4 font-display">
                  Context
                </th>
              </tr>
            </thead>
            <tbody>
              {TRANSFORMATIONS.map((row) => (
                <tr
                  key={row.name}
                  className="border-b border-neutral-200 text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
                >
                  <th
                    scope="row"
                    className="py-6 pr-6 align-top font-semibold text-neutral-900 dark:text-white"
                  >
                    {row.name}
                  </th>
                  <td className="py-6 pr-6 align-top font-display text-lg font-bold text-neutral-900 dark:text-white">
                    {row.stat}
                  </td>
                  <td className="py-6 pr-6 align-top text-neutral-500 dark:text-neutral-500">
                    {row.window}
                  </td>
                  <td className="max-w-md py-6 align-top leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </SectionShell>
  )
}
