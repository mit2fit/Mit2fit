import type { FitnessSciencePost } from '../blogPosts';
import strengthTrainingImage from '../../assets/images/protocol_mtor_tension_1794839055165.jpg';

export default {
  id: 'rest-between-strength-training-sets',
  title: 'How Long Should You Rest Between Sets?',
  excerpt: 'A timer can help you repeat quality sets. Here is what studies of muscle growth and strength tell us about short and longer rests.',
  publishedOn: '2026-12-14',
  category: 'TRAINING SCIENCE',
  readTime: '3 MIN READ',
  image: strengthTrainingImage,
  sections: [
    {
      heading: 'Start with the next set',
      paragraphs: [
        'For a practical starting experiment, try two minutes between demanding working sets of the same exercise. Keep your planned load and rep range, and give yourself more time when you are still too fatigued to repeat the movement with control. Two minutes is a starting point you can adjust.',
        'For example, three sets of ten on paper might become ten, seven, and five repetitions as fatigue builds. Some decline across sets is normal. Recording the pause alongside reps lets you compare sessions more fairly and see whether a longer break makes the planned work manageable.',
      ],
    },
    {
      heading: 'What muscle-growth studies suggest',
      paragraphs: [
        'Singer and colleagues pooled nine studies in a 2024 systematic review. The results suggested a small muscle-growth benefit from resting longer than 60 seconds, with considerable uncertainty around the estimates. The analysis did not detect appreciable differences between rest durations beyond 90 seconds. It leaves the best interval for an individual exercise uncertain.',
        'Most participants were young and untrained, and the studies lasted five to ten weeks. Exercises and ways of measuring muscle growth varied. These limits make it difficult to prescribe a precise rest interval for an experienced lifter or to predict how small differences might accumulate over years.',
      ],
    },
    {
      heading: 'Put strength results in context',
      paragraphs: [
        'In a 2016 trial, Schoenfeld and colleagues assigned 21 young, trained men to rest one or three minutes between sets for eight weeks. The three-minute group gained more bench press and squat strength and more muscle thickness at the front of the thigh. That is useful evidence from a small, specific sample.',
        'Broader strength evidence is less decisive. A 2026 review by Men and colleagues included 21 randomized trials, with only a subset contributing to the main strength analyses. Those pooled comparisons found no clear advantage for longer or shorter rest in upper- or lower-body maximal strength. The evidence was rated low certainty. That uncertainty also prevents a conclusion that the rest durations are equivalent.',
      ],
    },
    {
      heading: 'Use the timer and review your log',
      paragraphs: [
        'In Mit2Fit, start a rest timer and select 120s to save a two-minute default. Use +30s if you need more time. The Full Body button below opens an exercise template and adds a session note. Adjust its exercises and loads to your plan, then set the timer yourself.',
        'Log weight, reps, and effort alongside the rest interval for a few comparable workouts. If a longer pause helps you complete your planned reps with consistent technique, keep it where your schedule allows. A shorter break may be workable for an exercise that leaves you less fatigued. This checks performance and time demands. It cannot establish which rest interval produces more muscle growth from a few sessions.',
      ],
    },
  ],
  references: [
    {
      label: 'Singer et al. (2024). Give it a rest. Systematic review with Bayesian meta-analysis of rest interval duration and muscle hypertrophy. Frontiers in Sports and Active Living.',
      url: 'https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2024.1429789/full',
    },
    {
      label: 'Schoenfeld et al. (2016). Longer Interset Rest Periods Enhance Muscle Strength and Hypertrophy in Resistance-Trained Men. Journal of Strength and Conditioning Research.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26605807/',
    },
    {
      label: 'Men et al. (2026). Longer versus shorter interset rest for strength adaptation during resistance training. Systematic review and meta-analysis of randomized trials. Frontiers in Physiology.',
      url: 'https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2026.2032957/full',
    },
  ],
  protocolSpec: {
    code: 'REST-BETWEEN-SETS',
    objective: 'Test a repeatable rest interval and review the reps, effort, and time needed for your planned sets.',
    metrics: [
      { label: 'Starting experiment', value: '120', unit: 'sec between sets' },
      { label: 'Timer extension', value: '+30', unit: 'sec when needed' },
      { label: 'Record', value: 'Weight, reps, effort' },
      { label: 'Compare', value: 'Same exercise and load' },
    ],
    steps: [
      {
        id: 'rest-choose-exercise',
        title: 'Choose an exercise to compare',
        instruction: 'Keep the planned load, rep range, and technique consistent across the sessions you compare.',
      },
      {
        id: 'rest-set-timer',
        title: 'Set the timer yourself',
        instruction: 'After a working set, start rest and select 120s as a starting experiment. Opening the template does not change the timer.',
      },
      {
        id: 'rest-adjust',
        title: 'Allow more recovery when needed',
        instruction: 'Use +30s when you need more time before repeating the movement with control.',
      },
      {
        id: 'rest-review',
        title: 'Review completed work and time',
        instruction: 'Record rest, weight, reps, and effort. Compare a few similar workouts to choose a workable pause.',
      },
    ],
    trackerPreset: {
      id: 'rest-between-strength-training-sets',
      label: 'Open Full Body Routine',
      routineDefId: 'full-body',
      level: 'Beginner',
      note: 'Rest interval experiment: Adjust this template to your planned session. Set the rest timer manually to 120s, add +30s when needed, and record rest alongside weight, reps, and effort for comparison.',
    },
  },
} satisfies FitnessSciencePost;
