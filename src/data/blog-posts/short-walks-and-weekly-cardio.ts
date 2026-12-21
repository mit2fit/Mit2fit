import type { FitnessSciencePost } from '../blogPosts';
import trackImage from '../../assets/images/protocol_metabolic_flexibility_1794839056156.jpg';

export default {
  id: 'short-walks-and-weekly-cardio',
  title: 'Do Short Walks Add Up to a Cardio Workout?',
  excerpt: 'Short brisk walks count toward your weekly aerobic goal. See what studies found when people split the same amount of exercise across the day.',
  publishedOn: '2026-12-21',
  category: 'ENDURANCE',
  readTime: '3 MIN READ',
  image: trackImage,
  sections: [
    {
      heading: 'Count your brisk minutes',
      paragraphs: [
        'A brisk walk around the block can count toward your weekly aerobic activity, even if you have only a few minutes. For adults meeting their aerobic goal through moderate activity, the U.S. Physical Activity Guidelines recommend 150–300 minutes a week. The second edition removed the old requirement that each stretch of activity last at least 10 minutes.',
        'Brisk is an effort you can check as you go. At a moderate pace, you can usually carry on a conversation and singing would be difficult. Let your effort guide your speed, especially if the route turns uphill.',
      ],
    },
    {
      heading: 'What happens when you split the same workout',
      paragraphs: [
        'In a 10-week trial, Murphy and Hardman randomly assigned 47 women who were mostly inactive to do three 10-minute brisk walks a day, one 30-minute brisk walk a day, or no exercise program. The walking groups trained five days a week. Among the 34 women who completed the study, both walking groups improved their aerobic fitness compared with the group that did no training.',
        'A 2019 review by Murphy and colleagues included that trial among 19 studies with 1,080 participants. The studies compared programs that prescribed the same activity, intensity, and total duration. The pooled comparisons found no clear difference in aerobic fitness gains between doing the exercise in one session and spreading it across the day.',
      ],
    },
    {
      heading: 'What we know about very short walks',
      paragraphs: [
        'Ten minutes was the most common length for the shorter sessions in the review. Only one study tested walks under 10 minutes. Small samples and incomplete reporting about how studies were run also limit confidence in the estimates. The review leaves open how much fitness you gain from very brief walks and whether results are similar for people who already train regularly.',
        'A five-minute brisk walk still counts toward the activity guideline. If you want to try a schedule close to the one studied in the walking trial, split a longer walk into several 10-minute outings at a similar pace.',
      ],
    },
    {
      heading: 'Make a plan you can repeat',
      paragraphs: [
        'Try a 10-minute loop at lunch and another after dinner. On five days, those two brisk walks add up to 100 minutes. A single longer walk can fit into the same week when you have time. If you are building up from little activity, start with a duration you can comfortably repeat and add time gradually.',
        'Record the time you spent walking at a moderate effort and add it up at the end of the week. Notice which routes and times you were able to keep. That will help you decide where to put the next walk.',
      ],
    },
  ],
  references: [
    {
      label: 'U.S. Department of Health and Human Services. Key recommendations from the Physical Activity Guidelines for Americans, second edition.',
      url: 'https://odphp.health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines/current-guidelines/top-10-things-know',
    },
    {
      label: 'CDC (2025). How to Measure Physical Activity Intensity.',
      url: 'https://www.cdc.gov/physical-activity-basics/measuring/index.html',
    },
    {
      label: 'Murphy & Hardman (1998). Training effects of short and long bouts of brisk walking in sedentary women. Medicine & Science in Sports & Exercise.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/9475657/',
    },
    {
      label: 'Murphy et al. (2019). The Effects of Continuous Compared to Accumulated Exercise on Health. Sports Medicine.',
      url: 'https://link.springer.com/article/10.1007/s40279-019-01145-2',
    },
  ],
  protocolSpec: {
    code: 'SHORT-WALKS',
    objective: 'Use short brisk walks to build your weekly aerobic activity.',
    metrics: [
      { label: 'Example walk', value: '10', unit: 'min' },
      { label: 'Pace', value: 'Moderate effort' },
      { label: 'Weekly guideline', value: '150–300', unit: 'moderate min' },
      { label: 'Record', value: 'Minutes walked briskly' },
    ],
    steps: [
      {
        id: 'short-walks-pick-time',
        title: 'Choose a time and route',
        instruction: 'Pick a short loop you can fit into a regular break or after a meal.',
      },
      {
        id: 'short-walks-pace',
        title: 'Settle into a brisk pace',
        instruction: 'Walk at an effort where you can still carry on a conversation and singing would feel difficult.',
      },
      {
        id: 'short-walks-record',
        title: 'Record your moderate minutes',
        instruction: 'Write down the time you walked at a moderate effort, even when the walk lasted less than 10 minutes.',
      },
      {
        id: 'short-walks-tally',
        title: 'Review your weekly total',
        instruction: 'Add up the minutes and use the times that worked best to plan your next week.',
      },
    ],
    trackerPreset: {
      id: 'short-walks-and-weekly-cardio',
      label: 'Open Conditioning Routine',
      routineDefId: 'core-conditioning',
      level: 'Beginner',
      note: 'Use short brisk walks to build your weekly aerobic activity. Record minutes at a moderate effort in your walking log and tally them at the end of the week.',
    },
  },
} satisfies FitnessSciencePost;
