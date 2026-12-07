import { EXPERIMENTS } from '../../data/experiments'
import ExperimentCard from '../cards/ExperimentCard'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeader from '../ui/SectionHeader'

/**
 * Phase 4: "Selected Experiments" homepage showcase.
 * Reuses ExperimentCard and pulls featured concepts from experiments.js.
 */
function SelectedExperimentsSection() {
  const featuredExperiments = EXPERIMENTS.filter(
    (experiment) => experiment.featured,
  )

  return (
    <section
      aria-labelledby="selected-experiments-heading"
      className="relative border-b border-lab-border bg-lab-obsidian py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header + Portfolio CTA */}
        <div className="flex flex-col gap-6 border-b border-lab-border pb-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            id="selected-experiments-heading"
            eyebrow="SELECTED EXPERIMENTS // 03"
            title="Concepts engineered in the"
            highlight="future lab."
            description="Explore our active prototypes and architectural studies—each built to test new ways of combining visual craft with clean engineering."
          />

          <div className="shrink-0">
            <Button to="/portfolio" variant="secondary">
              View All Experiments
              <span aria-hidden="true" className="font-mono text-xs">
                -&gt;
              </span>
            </Button>
          </div>
        </div>

        {/* 1-column mobile, 2-column tablet & desktop grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredExperiments.map((experiment, index) => (
            <Reveal key={experiment.id} delay={(index % 2) * 90} className="grid">
              <ExperimentCard experiment={experiment} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SelectedExperimentsSection
