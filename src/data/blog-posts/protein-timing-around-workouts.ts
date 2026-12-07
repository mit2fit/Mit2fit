import type { FitnessSciencePost } from '../blogPosts';
import strengthTrainingImage from '../../assets/images/protocol_mtor_tension_1794839055165.jpg';

export default {
  id: 'protein-timing-around-workouts',
  title: 'When Should You Eat Protein Around a Workout?',
  excerpt: 'Plan your daily protein and a meal that fits your training schedule. Direct comparisons of protein before and after exercise leave room for flexibility.',
  publishedOn: '2026-12-07',
  category: 'SPORTS NUTRITION',
  readTime: '3 MIN READ',
  image: strengthTrainingImage,
  sections: [
    {
      heading: 'Start with the whole day',
      paragraphs: [
        'Protein supports the muscle adaptations you work toward in the gym. The International Society of Sports Nutrition recommends a general daily range of 1.4–2.0 grams per kilogram of body weight for most healthy exercising adults. For a 70-kilogram adult, that works out to about 98–140 grams across the day.',
        'Morton and colleagues analyzed 49 studies with 1,863 participants in 2018. Adding protein alongside resistance training improved gains in strength and muscle size on average. That review examined supplementation across training programs, so it helps establish the role of adequate protein while leaving the immediate timing question to other research.',
      ],
    },
    {
      heading: 'What direct timing comparisons found',
      paragraphs: [
        'Casuso and Goossens reviewed five studies in 2025 that directly compared protein before and after exercise over at least four weeks of training. Their pooled analysis found no clear difference in lean body mass or chest press strength between those timings. A leg press analysis favored protein before training, although that result came from only two studies.',
        'The authors rated the certainty of the evidence as low to very low. The small evidence base limits conclusions about age, training experience, and protein dose. These findings support flexibility around a workout, while leaving the best timing for particular people and goals uncertain. They also cannot tell us what happens when someone regularly goes many hours after training without eating.',
      ],
    },
    {
      heading: 'Fit a protein meal into your schedule',
      paragraphs: [
        'The ISSN position stand supports protein intake either before or after resistance exercise and suggests roughly 20–40 grams per serving as a general guide. It also supports distributing protein across the day. Food can meet those needs, and a supplement can be a convenient option when preparing or carrying food is difficult.',
        'Look at your schedule before you leave for the gym. If lunch is shortly before an afternoon session, include protein at lunch and plan your next meal afterward. If you train before breakfast, prepare a breakfast you can have after the session. Choose foods and portions you tolerate comfortably around exercise.',
      ],
    },
    {
      heading: 'Check whether the plan is practical',
      paragraphs: [
        'For a few typical days, estimate protein from meals and snacks using food labels or a food diary. Notice whether you often miss a meal around training or struggle to reach your planned daily intake. One practical adjustment might be packing a snack for the journey home or preparing breakfast the evening before.',
        'Keep recording weight, reps, and effort in your training log. Add a brief meal note if it helps you remember what worked with your schedule. The Full Body routine below opens an exercise template with space for that note. Adjust its exercises and loads to your planned session. A log can help you build a repeatable routine, while a short change in performance cannot establish which meal timing caused it.',
      ],
    },
  ],
  references: [
    {
      label: 'Jäger et al. (2017). International Society of Sports Nutrition Position Stand on protein and exercise. Journal of the International Society of Sports Nutrition.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5477153/',
    },
    {
      label: 'Morton et al. (2018). Systematic review and meta-analysis of protein supplementation during resistance training. British Journal of Sports Medicine.',
      url: 'https://bjsm.bmj.com/content/52/6/376',
    },
    {
      label: 'Casuso & Goossens (2025). Does Protein Ingestion Timing Affect Exercise-Induced Adaptations? A Systematic Review with Meta-Analysis. Nutrients.',
      url: 'https://www.mdpi.com/2072-6643/17/13/2070',
    },
  ],
  protocolSpec: {
    code: 'PROTEIN-TIMING',
    objective: 'Build a practical meal schedule around training and review protein intake across the day.',
    metrics: [
      { label: 'Daily reference', value: '1.4–2.0', unit: 'g/kg body weight' },
      { label: 'Meal timing', value: 'Before or after' },
      { label: 'Food log', value: 'Meals and snacks' },
      { label: 'Training log', value: 'Weight, reps, effort' },
    ],
    steps: [
      {
        id: 'protein-review-day',
        title: 'Review your daily intake',
        instruction: 'Estimate protein from your usual meals and snacks using labels or a food diary.',
      },
      {
        id: 'protein-plan-meal',
        title: 'Plan a meal around training',
        instruction: 'Choose a meal or snack containing protein that fits before or after the workout.',
      },
      {
        id: 'protein-prepare',
        title: 'Prepare for a busy day',
        instruction: 'If a meal is easy to miss, pack food or prepare it ahead of time.',
      },
      {
        id: 'protein-log-session',
        title: 'Record the session',
        instruction: 'Log weight, reps, and effort. Add a meal note if it helps you repeat a workable schedule.',
      },
    ],
    trackerPreset: {
      id: 'protein-timing-around-workouts',
      label: 'Open Full Body Routine',
      routineDefId: 'full-body',
      level: 'Beginner',
      note: 'Protein timing check: Adjust this exercise template to your planned session. Note the meal or snack that fits around training and review daily protein in your food diary.',
    },
  },
} satisfies FitnessSciencePost;
