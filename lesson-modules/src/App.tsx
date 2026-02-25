import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  Brain,
  Zap,
  MapPin,
  RefreshCw,
  Scissors,
  Search,
  Clock,
  Moon,
  Sun,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Menu,
  X,
  Eye,
  Lightbulb,
} from 'lucide-react';

type Theme = {
  icon: ReactNode;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  accentButton: string;
  gradient: string;
};

type DoNowQuestion = {
  id: number;
  question: string;
  options: string[];
  correct: number;
};

type CheckQuestion = {
  id: number;
  question: string;
  options: string[];
  correct: number;
  feedback: string;
};

type Lesson = {
  id: number;
  title: string;
  short: string;
  theme: Theme;
  doNow: DoNowQuestion[];
  inputA: string[];
  inputB: string[];
  check: CheckQuestion[];
  applicationTask: {
    title: string;
    scenario: string;
    prompts: string[];
    rubric: { criteria: string; descriptor: string }[];
  };
  evidence: { study: string; finding: string; eval: string }[];
  strengths: string[];
  limits: string[];
  essay: { label: string; point: string }[];
};

const themes: Record<number, Theme> = {
  1: {
    icon: <Brain className="w-4 h-4" />,
    accentText: 'text-cyan-400',
    accentBg: 'bg-cyan-500/10',
    accentBorder: 'border-cyan-500/30',
    accentButton: 'bg-cyan-500 hover:bg-cyan-400',
    gradient: 'from-cyan-500/15',
  },
  2: {
    icon: <Zap className="w-4 h-4" />,
    accentText: 'text-amber-400',
    accentBg: 'bg-amber-500/10',
    accentBorder: 'border-amber-500/30',
    accentButton: 'bg-amber-500 hover:bg-amber-400',
    gradient: 'from-amber-500/15',
  },
  3: {
    icon: <MapPin className="w-4 h-4" />,
    accentText: 'text-orange-400',
    accentBg: 'bg-orange-500/10',
    accentBorder: 'border-orange-500/30',
    accentButton: 'bg-orange-500 hover:bg-orange-400',
    gradient: 'from-orange-500/15',
  },
  4: {
    icon: <RefreshCw className="w-4 h-4" />,
    accentText: 'text-red-400',
    accentBg: 'bg-red-500/10',
    accentBorder: 'border-red-500/30',
    accentButton: 'bg-red-500 hover:bg-red-400',
    gradient: 'from-red-500/15',
  },
  5: {
    icon: <Scissors className="w-4 h-4" />,
    accentText: 'text-yellow-400',
    accentBg: 'bg-yellow-500/10',
    accentBorder: 'border-yellow-500/30',
    accentButton: 'bg-yellow-500 hover:bg-yellow-400',
    gradient: 'from-yellow-500/15',
  },
  6: {
    icon: <Search className="w-4 h-4" />,
    accentText: 'text-teal-400',
    accentBg: 'bg-teal-500/10',
    accentBorder: 'border-teal-500/30',
    accentButton: 'bg-teal-500 hover:bg-teal-400',
    gradient: 'from-teal-500/15',
  },
  7: {
    icon: <Clock className="w-4 h-4" />,
    accentText: 'text-purple-400',
    accentBg: 'bg-purple-500/10',
    accentBorder: 'border-purple-500/30',
    accentButton: 'bg-purple-500 hover:bg-purple-400',
    gradient: 'from-purple-500/15',
  },
  8: {
    icon: <Moon className="w-4 h-4" />,
    accentText: 'text-slate-300',
    accentBg: 'bg-slate-500/10',
    accentBorder: 'border-slate-400/30',
    accentButton: 'bg-slate-500 hover:bg-slate-400',
    gradient: 'from-slate-500/15',
  },
  9: {
    icon: <Sun className="w-4 h-4" />,
    accentText: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/30',
    accentButton: 'bg-emerald-500 hover:bg-emerald-400',
    gradient: 'from-emerald-500/15',
  },
};

const doNowSets: DoNowQuestion[][] = [
  [
    { id: 1, question: 'Which approach focuses on unconscious conflict?', options: ['Behaviourist', 'Psychodynamic', 'Cognitive', 'Humanistic'], correct: 1 },
    { id: 2, question: 'Classical conditioning is linked to:', options: ['Pavlov', 'Skinner', 'Bandura', 'Maslow'], correct: 0 },
    { id: 3, question: 'The cognitive approach compares the mind to a:', options: ['Clock', 'Computer', 'Hormone', 'Reflex'], correct: 1 },
    { id: 4, question: 'Who proposed hierarchy of needs?', options: ['Freud', 'Rogers', 'Maslow', 'Watson'], correct: 2 },
    { id: 5, question: 'SLT emphasises learning via:', options: ['Genes', 'Observation', 'Drives', 'Meditation'], correct: 1 },
  ],
  [
    { id: 1, question: 'CNS stands for:', options: ['Central nervous system', 'Cortical neural set', 'Core neural system', 'Central node system'], correct: 0 },
    { id: 2, question: 'Fight-or-flight branch is:', options: ['Somatic', 'Parasympathetic', 'Sympathetic', 'Spinal'], correct: 2 },
    { id: 3, question: 'Master gland is:', options: ['Pineal', 'Pituitary', 'Thyroid', 'Adrenal'], correct: 1 },
    { id: 4, question: 'Rest-and-digest branch is:', options: ['Sympathetic', 'Parasympathetic', 'Somatic', 'Endocrine'], correct: 1 },
    { id: 5, question: 'Adrenaline is released by:', options: ['Adrenal glands', 'Pancreas', 'Thalamus', 'Corpus callosum'], correct: 0 },
  ],
  [
    { id: 1, question: 'Neuron from receptors to CNS:', options: ['Motor', 'Sensory', 'Relay', 'Inter'], correct: 1 },
    { id: 2, question: 'Fatty insulation on axon:', options: ['Myelin sheath', 'Synaptic gap', 'Dendrite cap', 'Vesicle coat'], correct: 0 },
    { id: 3, question: 'Chemical crossing synapse is:', options: ['Hormone', 'Neurotransmitter', 'Enzyme', 'Protein'], correct: 1 },
    { id: 4, question: 'SSRIs increase availability of:', options: ['Dopamine', 'Adrenaline', 'Serotonin', 'GABA only'], correct: 2 },
    { id: 5, question: 'Excitation + inhibition combine via:', options: ['Transduction', 'Summation', 'Lateralisation', 'Pruning'], correct: 1 },
  ],
  [
    { id: 1, question: 'Speech production area:', options: ['Wernicke', 'Broca', 'Visual cortex', 'Motor strip'], correct: 1 },
    { id: 2, question: 'Understanding language area:', options: ['Wernicke', 'Broca', 'Amygdala', 'Cerebellum'], correct: 0 },
    { id: 3, question: 'Phineas Gage had damage mainly in:', options: ['Frontal lobe', 'Occipital lobe', 'Parietal lobe', 'Temporal lobe'], correct: 0 },
    { id: 4, question: 'Localisation means:', options: ['All areas do all tasks', 'Specific areas have specific functions', 'Hormones control behaviour', 'Brain is split in two minds'], correct: 1 },
    { id: 5, question: 'Lashley supported:', options: ['Strict localisation', 'Equipotentiality', 'No neural influence', 'Split-brain theory'], correct: 1 },
  ],
  [
    { id: 1, question: 'Taxi drivers showed changes in:', options: ['Amygdala', 'Posterior hippocampus', 'Pons', 'Thalamus'], correct: 1 },
    { id: 2, question: 'Removing weak neural links is:', options: ['Pruning', 'Sprouting', 'Masking', 'Arousal'], correct: 0 },
    { id: 3, question: 'Recovery mechanism:', options: ['Axonal sprouting', 'Corpus splitting', 'Melatonin drift', 'Lobe inversion'], correct: 0 },
    { id: 4, question: 'Plasticity means the brain can:', options: ['Never change', 'Only shrink', 'Reorganise with experience', 'Work only in childhood'], correct: 2 },
    { id: 5, question: 'Cognitive reserve implies:', options: ['Extra skull volume', 'Greater resilience after damage', 'No ageing effects', 'No rehabilitation needed'], correct: 1 },
  ],
  [
    { id: 1, question: 'Operation severing hemispheres:', options: ['Commissurotomy', 'Lobotomy', 'Tracheotomy', 'Craniotomy'], correct: 0 },
    { id: 2, question: 'Language is usually in:', options: ['Right hemisphere', 'Left hemisphere', 'Brainstem', 'Cerebellum'], correct: 1 },
    { id: 3, question: 'If left visual field shown object:', options: ['Easily names it', 'Can often select with left hand but not name', 'No processing at all', 'Writes with right hand perfectly'], correct: 1 },
    { id: 4, question: 'Corpus callosum normally:', options: ['Makes hormones', 'Connects hemispheres', 'Controls heartbeat', 'Stores memory'], correct: 1 },
    { id: 5, question: 'Key limitation of split-brain studies:', options: ['Too many participants', 'Participants had severe epilepsy', 'No controls ever', 'No lab control'], correct: 1 },
  ],
  [
    { id: 1, question: 'fMRI measures:', options: ['Direct action potentials', 'Blood oxygenation changes', 'Hormone levels', 'Skull vibration'], correct: 1 },
    { id: 2, question: 'Best temporal resolution:', options: ['fMRI', 'EEG', 'Post-mortem', 'CT only'], correct: 1 },
    { id: 3, question: 'ERPs are derived from:', options: ['MRI', 'EEG', 'X-ray', 'Autopsy'], correct: 1 },
    { id: 4, question: 'Post-mortem is strongest for:', options: ['Live tracking', 'Direct tissue analysis after death', 'Rapid timing', 'Portable diagnosis'], correct: 1 },
    { id: 5, question: 'fMRI limitation:', options: ['No spatial detail', 'Poor temporal resolution', 'Requires death', 'Cannot scan humans'], correct: 1 },
  ],
  [
    { id: 1, question: 'Circadian rhythm is around:', options: ['90 mins', '24 hours', '28 days', '12 months'], correct: 1 },
    { id: 2, question: 'Siffre found free-running rhythm around:', options: ['20 h', '22 h', '25 h', '30 h'], correct: 2 },
    { id: 3, question: 'Lowest core body temperature near:', options: ['4:30 am', 'Noon', '6 pm', '9 pm'], correct: 0 },
    { id: 4, question: 'Chronotherapeutics means:', options: ['Brain surgery timing', 'Drug timing matched to rhythms', 'Sleep deprivation', 'EEG averaging'], correct: 1 },
    { id: 5, question: 'Night shift risk tends to rise:', options: ['Early morning dip', 'Midday peak', 'Evening rise only', 'Never'], correct: 0 },
  ],
  [
    { id: 1, question: 'Infradian rhythm means:', options: ['< 24 h', '> 24 h', '= 24 h', 'random'], correct: 1 },
    { id: 2, question: 'Ultradian example:', options: ['Menstrual cycle', 'Sleep stages', 'Yearly SAD', 'Jet lag'], correct: 1 },
    { id: 3, question: 'McClintock focused on:', options: ['Pheromones', 'Dopamine', 'Visual cortex', 'SCN lesions'], correct: 0 },
    { id: 4, question: 'REM is typically in:', options: ['Stage 5', 'Stage 1 only', 'Never in cycle', 'Waking only'], correct: 0 },
    { id: 5, question: 'SAD is usually treated with:', options: ['Phototherapy', 'Commissurotomy', 'fMRI', 'SSRIs only'], correct: 0 },
  ],
];

// ── MATCHING EXERCISE DATA ──
const matchingData: Record<number, { id: number; term: string; definition: string }[]> = {
  1: [
    { id: 1, term: 'Sympathetic branch', definition: 'Triggers fight-or-flight arousal response' },
    { id: 2, term: 'Parasympathetic branch', definition: 'Returns body to rest-and-digest state' },
    { id: 3, term: 'Pituitary gland', definition: 'Master gland controlling hormone release' },
    { id: 4, term: 'Adrenal medulla', definition: 'Releases adrenaline during stress response' },
    { id: 5, term: 'Somatic nervous system', definition: 'Controls voluntary muscle movement' },
  ],
  2: [
    { id: 1, term: 'Sensory neuron', definition: 'Carries messages from PNS receptors to CNS' },
    { id: 2, term: 'Myelin sheath', definition: 'Fatty insulation speeding up impulse transmission' },
    { id: 3, term: 'Neurotransmitter', definition: 'Chemical released across the synaptic cleft' },
    { id: 4, term: 'Summation', definition: 'Combined effect of excitatory and inhibitory signals' },
    { id: 5, term: 'SSRIs', definition: 'Block serotonin reuptake to treat depression' },
  ],
  3: [
    { id: 1, term: "Broca\u2019s area", definition: 'Speech production \u2014 left frontal lobe' },
    { id: 2, term: "Wernicke\u2019s area", definition: 'Language comprehension \u2014 left temporal lobe' },
    { id: 3, term: 'Visual cortex', definition: 'Processes visual information \u2014 occipital lobe' },
    { id: 4, term: 'Motor area', definition: 'Controls voluntary movement \u2014 back of frontal lobe' },
    { id: 5, term: 'Somatosensory area', definition: 'Processes touch and pressure \u2014 parietal lobe' },
  ],
  4: [
    { id: 1, term: 'Synaptic pruning', definition: 'Removing weak connections, strengthening used ones' },
    { id: 2, term: 'Axonal sprouting', definition: 'New nerve endings connecting with undamaged cells' },
    { id: 3, term: 'Cognitive reserve', definition: 'Education-based buffer aiding injury recovery' },
    { id: 4, term: 'Posterior hippocampus', definition: 'Area enlarged in London taxi drivers' },
    { id: 5, term: 'Homologous area recruitment', definition: 'Opposite hemisphere takes over lost functions' },
  ],
  5: [
    { id: 1, term: 'Corpus callosum', definition: 'Connects the two brain hemispheres' },
    { id: 2, term: 'Left hemisphere', definition: 'Verbal and analytical processing (analyser)' },
    { id: 3, term: 'Right hemisphere', definition: 'Spatial tasks and face recognition (synthesiser)' },
    { id: 4, term: 'Commissurotomy', definition: 'Surgical severing of the corpus callosum' },
    { id: 5, term: 'Left visual field', definition: 'Projects to right hemisphere \u2014 cannot be named verbally' },
  ],
  6: [
    { id: 1, term: 'fMRI', definition: 'Measures blood oxygenation \u2014 high spatial resolution' },
    { id: 2, term: 'EEG', definition: 'Records brainwave patterns \u2014 high temporal resolution' },
    { id: 3, term: 'ERPs', definition: 'Statistical averaging isolates specific neural responses' },
    { id: 4, term: 'Post-mortem', definition: 'Direct brain tissue analysis after death' },
    { id: 5, term: 'P300 component', definition: 'ERP signal linked to attention and working memory' },
  ],
  7: [
    { id: 1, term: 'Free-running rhythm', definition: '~25 hours without external cues (Siffre)' },
    { id: 2, term: 'Core body temperature', definition: 'Lowest at 4:30am, peaks at 6pm' },
    { id: 3, term: 'Circadian trough', definition: 'Reduced concentration period around 6am' },
    { id: 4, term: 'Chronotherapeutics', definition: 'Drug timing matched to circadian rhythms' },
    { id: 5, term: 'Duffy et al. (2001)', definition: 'Identified larks and owls circadian preferences' },
  ],
  8: [
    { id: 1, term: 'Menstrual cycle', definition: '~28-day infradian rhythm regulated by hormones' },
    { id: 2, term: 'SAD', definition: 'Depression linked to prolonged winter melatonin' },
    { id: 3, term: 'REM sleep', definition: 'Stage 5 \u2014 brain resembles waking, correlated with dreaming' },
    { id: 4, term: 'BRAC', definition: '90-minute rest-activity cycle during waking hours' },
    { id: 5, term: 'Phototherapy', definition: 'Light treatment relieving SAD symptoms in 60%' },
  ],
  9: [
    { id: 1, term: 'SCN', definition: 'Primary circadian pacemaker in the hypothalamus' },
    { id: 2, term: 'Melatonin', definition: 'Sleep hormone from pineal gland, inhibited by light' },
    { id: 3, term: 'Exogenous zeitgebers', definition: 'External cues that reset biological rhythms' },
    { id: 4, term: 'Peripheral oscillators', definition: 'Independent body clocks (e.g. liver cells)' },
    { id: 5, term: 'Social cues', definition: 'Schedules entraining infant sleep patterns by ~16 weeks' },
  ],
};

// ── SCENARIO ACTIVITY DATA ──
const scenarioData: Record<number, { id: number; situation: string; question: string; choices: { label: string; correct: boolean; feedback: string }[] }[]> = {
  1: [
    { id: 1, situation: 'A student is walking alone at night when a dog suddenly barks loudly. Their heart immediately starts racing, palms sweat, and breathing quickens.', question: 'Which division of the nervous system has been activated?', choices: [
      { label: 'Sympathetic branch of the ANS', correct: true, feedback: 'Correct! The sympathetic branch triggers the fight-or-flight response \u2014 increasing heart rate, sweating, and breathing rate to prepare the body for action.' },
      { label: 'Parasympathetic branch of the ANS', correct: false, feedback: 'Not quite. The parasympathetic branch returns the body to its resting state. The arousal symptoms described indicate the sympathetic branch is active.' },
      { label: 'Somatic nervous system', correct: false, feedback: 'The somatic NS controls voluntary muscle movements. The involuntary arousal symptoms (racing heart, sweating) are controlled by the autonomic nervous system.' },
    ] },
    { id: 2, situation: 'Once the student realises the dog is behind a fence and no threat, their heart rate gradually slows, digestion resumes, and breathing returns to normal.', question: 'What biological process is occurring and which system is responsible?', choices: [
      { label: 'The parasympathetic branch is restoring the resting state (rest and digest)', correct: true, feedback: 'Correct! The parasympathetic branch works antagonistically to the sympathetic branch \u2014 slowing heart rate, stimulating digestion, and contracting pupils.' },
      { label: 'The endocrine system is releasing more adrenaline', correct: false, feedback: 'Adrenaline release is part of the fight-or-flight response. In this scenario, the threat has passed and the body is returning to its resting state.' },
      { label: 'The central nervous system is shutting down', correct: false, feedback: 'The CNS does not shut down. The parasympathetic division of the ANS is actively restoring homeostasis after the threat passes.' },
    ] },
    { id: 3, situation: 'A researcher argues that the fight-or-flight model fully explains all human stress responses. A critic points out that females in similar situations may respond differently.', question: 'Which evaluation point best challenges the fight-or-flight model here?', choices: [
      { label: 'Taylor et al. (2000) \u2014 "tend and befriend" response in females challenges the universality of fight-or-flight', correct: true, feedback: 'Correct! Taylor et al. proposed that females may respond to stress by nurturing ("tend") and forming social bonds ("befriend"), suggesting fight-or-flight is gender-biased.' },
      { label: "Lashley's equipotentiality challenges localisation of function", correct: false, feedback: "Lashley's work is about brain localisation, not the fight-or-flight response. The relevant critique here is about gender differences in stress responses." },
      { label: 'The fight-or-flight model cannot be tested scientifically', correct: false, feedback: 'The fight-or-flight model IS testable through physiological measurement (heart rate, hormone levels). The key criticism is about its universality, not testability.' },
    ] },
  ],
  2: [
    { id: 1, situation: 'A patient with depression visits their GP. The doctor explains that their symptoms may be linked to a neurotransmitter imbalance and prescribes an SSRI.', question: 'Which neurotransmitter is the SSRI targeting and what type of neurotransmitter is it?', choices: [
      { label: 'Serotonin \u2014 an inhibitory neurotransmitter', correct: true, feedback: 'Correct! SSRIs target serotonin, which is inhibitory (reduces likelihood of the postsynaptic neuron firing). Low serotonin activity is linked to depression.' },
      { label: 'Adrenaline \u2014 an excitatory neurotransmitter', correct: false, feedback: 'Adrenaline is excitatory and linked to arousal/fight-or-flight, not depression treatment. SSRIs specifically target serotonin.' },
      { label: 'Dopamine \u2014 an excitatory neurotransmitter', correct: false, feedback: 'While dopamine is linked to some conditions, SSRIs specifically block serotonin reuptake, not dopamine.' },
    ] },
    { id: 2, situation: 'The SSRI works by affecting what happens at the synapse. The GP asks a medical student to explain the mechanism.', question: 'What does the SSRI do at the synapse?', choices: [
      { label: 'Blocks reuptake of serotonin, keeping it active longer in the synaptic cleft', correct: true, feedback: 'Correct! SSRIs prevent serotonin from being reabsorbed by the presynaptic neuron, so it stays in the synapse longer and continues to stimulate the postsynaptic receptor sites.' },
      { label: 'Increases production of serotonin in the cell body', correct: false, feedback: 'SSRIs do not increase serotonin production. They work at the synapse by preventing reuptake (reabsorption) of the serotonin already released.' },
      { label: 'Destroys receptor sites on the postsynaptic neuron', correct: false, feedback: 'Destroying receptor sites would prevent serotonin from having any effect. SSRIs actually help serotonin remain active at existing receptor sites.' },
    ] },
    { id: 3, situation: 'After 4 weeks, the patient reports improved mood. However, a psychologist argues that explaining depression purely through neurotransmitter levels is problematic.', question: 'What is the most valid evaluation point here?', choices: [
      { label: 'Reductionist \u2014 ignores cognitive, social, and environmental factors; SSRIs take weeks to work, suggesting depression is more complex than serotonin levels', correct: true, feedback: 'Correct! The serotonin model is reductionist. The delayed effectiveness of SSRIs (weeks, not hours) suggests depression involves more complex mechanisms.' },
      { label: 'The biological approach is always wrong about mental health', correct: false, feedback: 'The biological approach is not always wrong \u2014 SSRIs DO help many patients. The key criticism is the explanation is oversimplified (reductionist).' },
      { label: 'Neurotransmitters have no role in mood regulation', correct: false, feedback: 'Neurotransmitters clearly play a role \u2014 SSRIs provide evidence of this. The criticism is that the biological explanation alone is insufficient.' },
    ] },
  ],
  3: [
    { id: 1, situation: 'A stroke patient can understand everything said to them but produce only slow, laborious speech. Colleagues suggest damage to a specific brain area.', question: 'Which brain area is most likely damaged?', choices: [
      { label: "Broca\u2019s area \u2014 responsible for speech production in the left frontal lobe", correct: true, feedback: "Correct! Broca\u2019s aphasia involves slow, effortful speech with intact comprehension \u2014 indicating damage to Broca\u2019s area in the left frontal lobe." },
      { label: "Wernicke\u2019s area \u2014 responsible for language comprehension", correct: false, feedback: "Wernicke\u2019s damage causes fluent but meaningless speech. This patient can understand but cannot produce fluently \u2014 that is Broca\u2019s aphasia." },
      { label: 'The visual cortex in the occipital lobe', correct: false, feedback: "The visual cortex processes visual information, not language. Speech production problems point to Broca\u2019s area." },
    ] },
    { id: 2, situation: 'Another patient speaks fluently and quickly, but their sentences contain nonsense words (neologisms) and make no logical sense.', question: 'Which brain area is damaged in this patient?', choices: [
      { label: "Wernicke\u2019s area \u2014 language comprehension in the left temporal lobe", correct: true, feedback: "Correct! Wernicke\u2019s aphasia produces fluent but meaningless speech with neologisms, indicating damage to Wernicke\u2019s area." },
      { label: "Broca\u2019s area \u2014 responsible for speech production", correct: false, feedback: "Broca\u2019s damage produces slow, laborious speech. This patient speaks fluently \u2014 the problem is comprehension." },
      { label: 'The motor area in the frontal lobe', correct: false, feedback: "The motor area controls voluntary movement, not language. Fluent but meaningless speech indicates Wernicke\u2019s area damage." },
    ] },
    { id: 3, situation: "A researcher presents Lashley\u2019s finding that removing 10\u201350% of rat cortex did not remove any specific ability for maze learning.", question: "What concept does Lashley\u2019s work support?", choices: [
      { label: 'Equipotentiality \u2014 higher cognitive functions are distributed holistically across the brain', correct: true, feedback: "Correct! Lashley\u2019s equipotentiality research suggests complex processes like learning involve the whole brain, challenging strict localisation." },
      { label: 'Strict localisation \u2014 every function has one specific brain area', correct: false, feedback: "Lashley\u2019s research CHALLENGES strict localisation by showing no single area was more important for maze learning." },
      { label: 'Hemispheric lateralisation \u2014 functions split between left and right', correct: false, feedback: "Lateralisation relates to hemisphere differences (Sperry). Lashley\u2019s work addresses whether functions are localised at all." },
    ] },
  ],
  4: [
    { id: 1, situation: 'A 30-year-old stroke patient with left hemisphere damage gradually regains speech over 6 months. Brain scans show activity in the right hemisphere during speech tasks.', question: 'Which recovery mechanism best explains this?', choices: [
      { label: "Recruitment of homologous areas \u2014 the right hemisphere equivalent of Broca\u2019s area has taken over", correct: true, feedback: 'Correct! The brain can recruit homologous (similar) areas in the opposite hemisphere to compensate for damage \u2014 a key mechanism of functional recovery.' },
      { label: 'Synaptic pruning \u2014 unused connections have been removed', correct: false, feedback: 'Synaptic pruning shapes the brain during development. The recovery here involves recruiting new areas, not pruning existing ones.' },
      { label: 'The patient has simply memorised new speech patterns', correct: false, feedback: 'Brain scan showing right hemisphere activity demonstrates a biological mechanism \u2014 recruitment of homologous areas \u2014 not just memorisation.' },
    ] },
    { id: 2, situation: 'Two patients with similar brain injuries are compared. Patient A (aged 12) recovers much faster than Patient B (aged 65) despite the same rehabilitation.', question: 'Which concept best explains this difference?', choices: [
      { label: 'Age-related decline in plasticity \u2014 younger brains have greater capacity for reorganisation', correct: true, feedback: 'Correct! Brain plasticity tends to reduce with age. Younger brains have greater capacity for reorganisation, meaning recovery is generally faster.' },
      { label: 'Patient B has a less educated background', correct: false, feedback: 'The scenario highlights age as the key variable. Plasticity declines with age, explaining the difference in recovery rate.' },
      { label: 'Patient A has a stronger immune system', correct: false, feedback: 'Immune function does not explain brain recovery differences. The key factor is greater neural plasticity in younger brains.' },
    ] },
    { id: 3, situation: 'A PhD holder with brain injury recovers better than a person with minimal education but identical injury. Both are the same age.', question: 'Which concept explains this?', choices: [
      { label: 'Cognitive reserve \u2014 more years of education provide a buffer that aids recovery (Schneider et al. 2014)', correct: true, feedback: 'Correct! Schneider et al. (2014) found patients with 16+ years of education were far more likely to achieve disability-free recovery.' },
      { label: 'Negative plasticity \u2014 education causes harmful brain changes', correct: false, feedback: 'Negative plasticity refers to maladaptive changes (e.g. from drug use). Education builds cognitive reserve, which is protective.' },
      { label: 'Axonal sprouting occurs more in educated people', correct: false, feedback: 'No evidence that axonal sprouting is enhanced by education. Cognitive reserve offers a better explanation \u2014 a broader neural buffer.' },
    ] },
  ],
  5: [
    { id: 1, situation: "In a split-brain study, the word \u201cAPPLE\u201d is flashed to a patient\u2019s left visual field only. The researcher asks: \u201cWhat did you see?\u201d", question: 'What does the patient say and why?', choices: [
      { label: "\u201cNothing\u201d \u2014 because the left visual field projects to the right hemisphere, which lacks speech centres", correct: true, feedback: "Correct! The left visual field sends information to the right hemisphere. Without the corpus callosum, this cannot reach the left hemisphere\u2019s language centres." },
      { label: "\u201cApple\u201d \u2014 they can name it normally", correct: false, feedback: 'In a split-brain patient, information in the left visual field goes only to the right hemisphere, which cannot produce speech.' },
      { label: "\u201cI saw something but cannot describe it\u201d", correct: false, feedback: "Split-brain patients typically report seeing \u201cnothing\u201d \u2014 the verbal left hemisphere has no access to the right hemisphere\u2019s visual input." },
    ] },
    { id: 2, situation: 'The same patient is asked to select the matching object from a hidden bag using their left hand. They successfully pick up an apple.', question: "How is this possible if they said they saw \u201cnothing\u201d?", choices: [
      { label: 'The left hand is controlled by the right hemisphere, which DID process the image', correct: true, feedback: 'Correct! The right hemisphere processed the image and controls the left hand, so the patient can select by touch \u2014 even though they cannot name it.' },
      { label: 'The patient was lying about seeing nothing', correct: false, feedback: 'The patient genuinely cannot verbally access the information. The right hemisphere registered the image but cannot communicate it to the left.' },
      { label: 'Information leaked across through the severed corpus callosum', correct: false, feedback: 'The corpus callosum is fully severed. The right hemisphere controls the left hand and processed the image independently.' },
    ] },
    { id: 3, situation: "A critic argues that findings from Sperry\u2019s 11 split-brain patients should not be generalised to the normal population.", question: 'What is the most valid justification for this criticism?', choices: [
      { label: 'Small and atypical sample \u2014 all had severe epilepsy which may have already reorganised brain function', correct: true, feedback: 'Correct! Only 11 participants, all with severe epilepsy. The epilepsy itself may have altered brain organisation before surgery.' },
      { label: 'Split-brain research was never replicated', correct: false, feedback: 'Split-brain findings have been replicated. The issue is sample characteristics \u2014 small size and pre-existing epilepsy.' },
      { label: 'The methodology was poorly controlled', correct: false, feedback: "Sperry\u2019s methodology was highly controlled (1/10th second flash). The limitation is the sample, not the method." },
    ] },
  ],
  6: [
    { id: 1, situation: 'A research team wants to precisely identify which brain regions are active when a participant performs a spatial memory task.', question: 'Which brain investigation technique should they choose?', choices: [
      { label: 'fMRI \u2014 provides high spatial resolution with 3D activation maps', correct: true, feedback: 'Correct! fMRI detects blood oxygenation changes to map active areas with millimetre precision \u2014 ideal for identifying specific regions.' },
      { label: 'EEG \u2014 provides high temporal resolution', correct: false, feedback: 'EEG has excellent temporal but poor spatial resolution \u2014 it cannot pinpoint the exact source of activity.' },
      { label: 'Post-mortem \u2014 allows direct tissue analysis', correct: false, feedback: 'Post-mortem can only be performed after death and cannot study live brain activity. fMRI is appropriate for live spatial mapping.' },
    ] },
    { id: 2, situation: 'The team also wants to capture neural response timing at millisecond precision. They need a second technique.', question: 'Which technique should they add?', choices: [
      { label: 'EEG or ERPs \u2014 excellent temporal resolution (single millisecond)', correct: true, feedback: 'Correct! EEG provides millisecond timing. ERPs can isolate specific responses using averaging. Combined with fMRI, this gives both spatial and temporal data.' },
      { label: 'A second fMRI scan with different settings', correct: false, feedback: 'fMRI has poor temporal resolution (~5-second lag) regardless of settings. EEG/ERPs are needed for timing data.' },
      { label: 'Post-mortem examination after the study', correct: false, feedback: 'Post-mortem cannot provide temporal data about live processing. EEG/ERPs are the appropriate tools.' },
    ] },
    { id: 3, situation: 'A critic argues fMRI shows which areas are active during a task but cannot prove those areas are essential for the task.', question: 'What fundamental limitation does this describe?', choices: [
      { label: 'Correlation vs causation \u2014 fMRI shows correlation but cannot prove the area causes the behaviour', correct: true, feedback: 'Correct! fMRI demonstrates correlation (area active during task) not causation (area is necessary). Lesion studies or TMS are needed for causal claims.' },
      { label: 'fMRI cannot produce high-quality images', correct: false, feedback: 'fMRI produces excellent images. The issue is interpreting activity \u2014 correlation does not prove the area is essential.' },
      { label: 'fMRI is too expensive for most research', correct: false, feedback: 'Cost is a practical limitation, not the fundamental scientific one described. The key issue is correlation vs causation.' },
    ] },
  ],
  7: [
    { id: 1, situation: 'A factory manager reviews accident data and notices a significant spike at 6am among night shift workers.', question: 'Which circadian rhythm concept best explains the 6am accident spike?', choices: [
      { label: 'The circadian trough \u2014 reduced concentration around 6am (Boivin et al. 1996)', correct: true, feedback: 'Correct! Boivin et al. (1996) found night workers experience a circadian trough around 6am when concentration drops to its lowest.' },
      { label: 'Workers become more alert at 6am as dawn approaches', correct: false, feedback: 'Counter-intuitively, alertness does not increase at dawn for night workers. The circadian trough at 6am causes the lowest concentration.' },
      { label: 'Accidents happen because workers are eager to leave', correct: false, feedback: 'The scientific explanation is the circadian trough \u2014 a biologically driven dip in alertness around 6am (Boivin et al.).' },
    ] },
    { id: 2, situation: 'An oncologist wants to improve chemotherapy effectiveness. Research suggests drugs work differently at different times of day.', question: 'What circadian-based approach could improve treatment?', choices: [
      { label: 'Chronotherapeutics \u2014 timing drug doses to match peak circadian effectiveness (Baraldo 2008)', correct: true, feedback: 'Correct! Chronotherapeutics times drug administration for maximum effectiveness based on circadian rhythms.' },
      { label: 'Giving drugs at random times to avoid the body adapting', correct: false, feedback: "Random timing would not harness the body\u2019s natural rhythms. Chronotherapeutics specifically times drugs to peak responsiveness." },
      { label: 'Only administering drugs during sleep', correct: false, feedback: 'Drug timing should match peak effectiveness periods, not simply align with sleep.' },
    ] },
    { id: 3, situation: "A student argues that Siffre\u2019s cave study provides perfect evidence for the endogenous clock because he had no external influences.", question: 'What is the key methodological critique?', choices: [
      { label: 'Siffre used artificial light \u2014 Czeisler et al. (1999) showed even dim light can shift rhythms, making it a confounding variable', correct: true, feedback: "Correct! Czeisler et al. demonstrated that even dim artificial light can shift rhythms by hours \u2014 meaning Siffre\u2019s lamp was an uncontrolled exogenous zeitgeber." },
      { label: 'Siffre was already sleep deprived before entering', correct: false, feedback: 'No evidence of prior sleep deprivation. The key criticism is the confounding variable of artificial light.' },
      { label: 'Cave studies are completely unreliable', correct: false, feedback: 'Cave studies provide valuable data. The specific criticism is the uncontrolled artificial light confound.' },
    ] },
  ],
  8: [
    { id: 1, situation: 'Nurses in shared accommodation notice their menstrual cycles gradually synchronise over several months.', question: 'Which study provides evidence for this phenomenon?', choices: [
      { label: 'Stern & McClintock (1998) \u2014 pheromones shifted cycle timing in 68% of women', correct: true, feedback: 'Correct! Stern & McClintock applied pheromone samples and found 68% of women experienced cycle changes moving closer to the donor.' },
      { label: 'Dement & Kleitman (1957) \u2014 sleep stage research', correct: false, feedback: 'Dement & Kleitman studied sleep stages and REM, not menstrual synchronisation.' },
      { label: "Siffre\u2019s cave study \u2014 free-running rhythms", correct: false, feedback: 'Siffre studied circadian rhythms, not menstrual synchrony. Stern & McClintock (1998) is the relevant study.' },
    ] },
    { id: 2, situation: 'A sleep clinic patient shows rapid low-amplitude brainwaves resembling the waking state, but is motionless and asleep.', question: 'Which sleep stage is this and what is its key feature?', choices: [
      { label: 'REM (Stage 5) \u2014 brain activity resembles waking, body is paralysed, correlated with dreaming', correct: true, feedback: 'Correct! REM shows brain activity similar to waking while the body is paralysed. Dement & Kleitman found this stage highly correlated with dreaming.' },
      { label: 'Stage 3 \u2014 deep sleep with delta waves', correct: false, feedback: 'Stage 3 shows large, slow delta waves \u2014 very different from the rapid activity described. This is REM (Stage 5).' },
      { label: 'Stage 1 \u2014 light sleep with alpha waves', correct: false, feedback: 'Stage 1 involves alpha/theta waves. The rapid activity with paralysis is characteristic of Stage 5 (REM).' },
    ] },
    { id: 3, situation: 'A patient with winter depression uses a lightbox for 3 weeks and improves. But Eastman et al. (1998) found a sham treatment produced 30% improvement.', question: 'What does the 30% placebo rate suggest?', choices: [
      { label: 'The placebo effect is significant \u2014 some improvement may be due to expectation rather than the light mechanism', correct: true, feedback: 'Correct! The 30% placebo effect suggests some improvement may be psychological rather than purely biological, though 60% phototherapy success exceeds this.' },
      { label: 'Phototherapy is entirely ineffective', correct: false, feedback: 'Phototherapy IS effective \u2014 60% success exceeds the 30% placebo. The point is the placebo effect is substantial.' },
      { label: 'SAD is not a real condition', correct: false, feedback: 'SAD is well-documented. The placebo effect raises questions about the mechanism, not whether SAD exists.' },
    ] },
  ],
  9: [
    { id: 1, situation: 'Researchers remove SCN connections in chipmunks and release them into the wild. Many are killed by predators within weeks.', question: 'What does DeCoursey et al. (2000) demonstrate?', choices: [
      { label: 'The SCN is the master circadian pacemaker \u2014 without it, the sleep/wake cycle disappears', correct: true, feedback: 'Correct! Without a functioning SCN, chipmunks lost their sleep/wake cycle and were awake and vulnerable when they should have been hiding.' },
      { label: 'The SCN only controls body temperature', correct: false, feedback: 'The SCN controls the sleep/wake cycle, not just temperature. The chipmunks lost the ability to regulate sleep/wake timing.' },
      { label: 'Chipmunks cannot survive without human intervention', correct: false, feedback: 'Control chipmunks with intact SCNs survived normally. The increased predation was specifically due to loss of the sleep/wake cycle.' },
    ] },
    { id: 2, situation: 'A traveller flies from London to Tokyo (9 hours ahead). On arrival they feel exhausted at 2pm and wide awake at 3am.', question: 'What is the most important exogenous zeitgeber for resetting their rhythm?', choices: [
      { label: 'Light \u2014 the principal zeitgeber that resets the SCN and affects hormone secretion', correct: true, feedback: 'Correct! Light is the most important zeitgeber. Bright light exposure in the new time zone helps reset the SCN and adjust melatonin secretion.' },
      { label: 'Eating local food at local mealtimes', correct: false, feedback: 'Social cues help, but light is the principal zeitgeber. Peripheral oscillators respond to feeding, but the master clock (SCN) responds primarily to light.' },
      { label: 'Taking sleeping pills to force sleep at the right time', correct: false, feedback: 'Sleeping pills do not reset the circadian rhythm. Light exposure is the key zeitgeber that actually resets the SCN.' },
    ] },
    { id: 3, situation: 'A blind man has a 24.9-hour rhythm that cannot be adjusted despite strict schedules (Miles et al. 1977).', question: 'What does this suggest about exogenous zeitgebers?', choices: [
      { label: 'Social cues alone are sometimes insufficient \u2014 light is essential for entrainment in some individuals', correct: true, feedback: 'Correct! Without light (the principal zeitgeber), social cues may not be enough to reset the rhythm, highlighting the importance of light vs other zeitgebers.' },
      { label: 'Social cues are the most powerful zeitgeber', correct: false, feedback: 'This case shows the OPPOSITE \u2014 social cues were insufficient. Light appears more important than social cues for circadian entrainment.' },
      { label: 'Blind people do not have circadian rhythms', correct: false, feedback: 'The blind man DID have a rhythm (24.9 hours) \u2014 it simply could not be entrained to 24 hours without light input.' },
    ] },
  ],
};

// ── EXAM QUESTION DATA ──
const examQuestions: Record<number, { question: string; marks: number }> = {
  1: { question: 'Outline and evaluate the role of the nervous system and endocrine system in the fight-or-flight response.', marks: 16 },
  2: { question: 'Describe and evaluate the process of synaptic transmission, including the role of neurotransmitters.', marks: 16 },
  3: { question: 'Discuss the localisation of function in the brain. Refer to evidence in your answer.', marks: 16 },
  4: { question: 'Discuss brain plasticity and functional recovery after trauma.', marks: 16 },
  5: { question: "Describe and evaluate Sperry\u2019s split-brain research into hemispheric lateralisation.", marks: 16 },
  6: { question: 'Discuss two or more ways of investigating the brain. Evaluate the strengths and limitations of each.', marks: 16 },
  7: { question: 'Describe and evaluate research into circadian rhythms.', marks: 16 },
  8: { question: 'Outline and evaluate research into one or more infradian and/or ultradian biological rhythms.', marks: 16 },
  9: { question: 'Discuss the role of endogenous pacemakers and exogenous zeitgebers in the regulation of biological rhythms.', marks: 16 },
};

const lessons: Lesson[] = [
  // ── LESSON 1: Nervous System & Endocrine System ──
  {
    id: 1,
    title: 'Nervous System & Endocrine System',
    short: 'Lesson 1',
    theme: themes[1],
    doNow: doNowSets[0],
    inputA: [
      'The nervous system is the body\u2019s primary internal communication system. It is divided into the Central Nervous System (CNS \u2014 brain and spinal cord) and the Peripheral Nervous System (PNS).',
      'The PNS is subdivided into the Somatic Nervous System (voluntary muscle control and sensory information from receptors) and the Autonomic Nervous System (involuntary functions: breathing, heart rate, digestion, stress responses).',
      'The ANS has two branches working antagonistically: the Sympathetic branch (fight-or-flight arousal) and the Parasympathetic branch (rest-and-digest \u2014 returns body to resting state).',
      'The brain\u2019s outer layer \u2014 the cerebral cortex \u2014 is highly developed in humans and responsible for higher mental functions. The brain is divided into two hemispheres; the spinal cord handles reflex actions.',
    ],
    inputB: [
      'The endocrine system uses glands to release hormones into the bloodstream. Hormones travel to target organs and have widespread effects (e.g. thyroxine from the thyroid increases heart rate and metabolic rate).',
      'The pituitary gland (in the brain) is the \u2018master gland\u2019 \u2014 it controls hormone release from all other endocrine glands (thyroid, adrenals, pancreas, etc.).',
      'Fight or flight: stressor perceived \u2192 hypothalamus triggers sympathetic ANS \u2192 adrenaline released from adrenal medulla \u2192 increased heart rate, dilated pupils, inhibited digestion, blood diverted to muscles.',
      'Once the threat passes, the parasympathetic branch restores the resting state \u2014 decreasing heart rate, stimulating digestion, and contracting pupils. This is sometimes called the rest-and-digest response.',
    ],
    check: [
      { id: 1, question: 'Scenario: A student hears a fire alarm. Their heart races, breathing quickens, and digestion stops. Which branch of the ANS is responsible?', options: ['Sympathetic nervous system', 'Parasympathetic nervous system', 'Somatic nervous system', 'Central nervous system'], correct: 0, feedback: 'The sympathetic branch triggers fight-or-flight, releasing adrenaline and causing increased heart rate and inhibited digestion.' },
      { id: 2, question: 'Scenario: After the alarm is a false alert, the student\u2019s heart rate drops and digestion resumes. Which system restores the resting state?', options: ['Somatic nervous system', 'Sympathetic nervous system', 'Endocrine system alone', 'Parasympathetic nervous system'], correct: 3, feedback: 'The parasympathetic branch acts as a \u2018brake\u2019, working antagonistically to the sympathetic system to return the body to rest and digest.' },
      { id: 3, question: 'Scenario: A patient has impaired voluntary muscle movement but normal involuntary functions (breathing, heart rate). Which PNS subdivision is likely damaged?', options: ['Autonomic nervous system', 'Central nervous system', 'Somatic nervous system', 'Endocrine system'], correct: 2, feedback: 'The somatic NS controls voluntary muscle movement, while the autonomic NS handles involuntary functions independently.' },
      { id: 4, question: 'Match: The gland that controls all other endocrine glands is the:', options: ['Adrenal gland', 'Pituitary gland', 'Thyroid gland', 'Pineal gland'], correct: 1, feedback: 'The pituitary gland is the master gland because it directs hormone release from all other endocrine glands.' },
      { id: 5, question: 'Match: During fight-or-flight, the hormone released from the adrenal medulla is:', options: ['Serotonin', 'Melatonin', 'Adrenaline', 'Thyroxine'], correct: 2, feedback: 'Adrenaline triggers increased heart rate, dilated air passages, and muscular readiness for fight or flight.' },
    ],
    applicationTask: {
      title: 'Fight or Flight \u2014 Exam Scenario',
      scenario: 'Jim Bob was walking home alone in the dark when he heard shuffling behind him. He ran for a bus, heart pounding and sweating. Once safely on the bus, he gradually calmed down. Explain the biological processes involved using your knowledge of the nervous and endocrine systems.',
      prompts: [
        'Identify which branch of the ANS was activated when Jim Bob perceived the threat and explain what the hypothalamus triggered.',
        'Describe the role of adrenaline in producing Jim Bob\u2019s symptoms (racing heart, sweating, running).',
        'Explain how the parasympathetic nervous system returned Jim Bob to normal once he was safe on the bus.',
        'Evaluate whether the fight-or-flight model fully explains this experience \u2014 consider limitations of this biological explanation.',
      ],
      rubric: [
        { criteria: 'AO1 Accuracy', descriptor: 'Correct identification of sympathetic ANS activation and the hypothalamus\u2019 role.' },
        { criteria: 'Mechanism Detail', descriptor: 'Clear chain: hypothalamus \u2192 sympathetic ANS \u2192 adrenaline from adrenal medulla \u2192 physiological effects.' },
        { criteria: 'Parasympathetic Role', descriptor: 'Accurate description of how the body returns to its resting state.' },
        { criteria: 'AO3 Evaluation', descriptor: 'Balanced critique \u2014 e.g. reductionist, ignores cognitive appraisal or gender differences (Taylor et al.).' },
      ],
    },
    evidence: [
      { study: 'Sympathetic-Parasympathetic Antagonism', finding: 'The sympathetic branch increases heart rate, dilates pupils, and inhibits digestion; the parasympathetic decreases heart rate, contracts pupils, and stimulates digestion. They work in opposition to regulate the body.', eval: 'Well-established through physiological measurement. However, the two branches can sometimes work simultaneously rather than purely opposing each other.' },
      { study: 'Adrenaline & the Adrenal Medulla', finding: 'Adrenaline released from the adrenal medulla during fight-or-flight stimulates the cardiovascular system \u2014 increasing heart rate, contracting blood vessels, and dilating air passages.', eval: 'Provides a clear, testable biological explanation. But the fight-or-flight model may be gender-biased \u2014 Taylor et al. (2000) proposed a \u201ctend and befriend\u201d response in females.' },
      { study: 'Endocrine-ANS Parallel Action', finding: 'During stress, the hypothalamus triggers both the sympathetic ANS (rapid neural response) and the endocrine system (slower hormonal response via adrenaline), producing complementary effects.', eval: 'Shows how two communication systems coordinate. However, individual differences in hormone levels and ANS reactivity make generalisation difficult.' },
    ],
    strengths: [
      'Scientifically rigorous \u2014 nervous and endocrine responses can be objectively measured (heart rate, hormone assays), supporting the biological approach.',
      'Practical applications \u2014 understanding fight-or-flight informs workplace policy (shift work risks, emergency training) and stress management.',
      'Well-established framework \u2014 the CNS/PNS/ANS division is widely accepted in neuroscience and medicine, providing a clear model of internal communication.',
    ],
    limits: [
      'Reductionist \u2014 explaining behaviour purely through nervous/endocrine systems ignores psychological, social, and cognitive factors (e.g. cognitive appraisal of threats).',
      'Gender bias \u2014 fight-or-flight was based largely on male participants. Taylor et al. (2000) suggested females may show a \u201ctend and befriend\u201d response.',
      'Oversimplified \u2014 the sympathetic/parasympathetic division implies a simple on/off switch, but in reality these systems can be co-activated in complex ways.',
    ],
    essay: [
      { label: 'AO1 Definitions', point: 'Define the nervous system (CNS, PNS) and endocrine system. Explain the ANS divisions: sympathetic (fight or flight) and parasympathetic (rest and digest).' },
      { label: 'AO1 Fight or Flight', point: 'Explain the mechanism: stressor \u2192 hypothalamus \u2192 sympathetic ANS \u2192 adrenaline from adrenal medulla \u2192 physiological arousal (increased heart rate, dilated pupils).' },
      { label: 'AO1 Endocrine Role', point: 'Describe the pituitary gland as the master gland and how hormones (e.g. thyroxine, adrenaline) have widespread effects via the bloodstream.' },
      { label: 'AO3 Strength', point: 'Scientifically rigorous \u2014 biological processes are objectively measurable (physiological recordings, hormone assays), giving high reliability.' },
      { label: 'AO3 Limitation', point: 'Reductionist and potentially gender-biased. Taylor et al. (2000) proposed \u201ctend and befriend\u201d in females, suggesting fight-or-flight is not universal.' },
      { label: 'AO3 Conclusion', point: 'The nervous and endocrine systems provide a well-supported biological framework, but behaviour also requires understanding of psychological and social factors.' },
    ],
  },

  // ── LESSON 2: Neurons & Synaptic Transmission ──
  {
    id: 2,
    title: 'Neurons & Synaptic Transmission',
    short: 'Lesson 2',
    theme: themes[2],
    doNow: doNowSets[1],
    inputA: [
      'There are three types of neuron: Sensory neurons (carry messages from PNS to CNS \u2014 long dendrites, short axons), Relay neurons (connect sensory to motor neurons \u2014 short dendrites and axons), and Motor neurons (CNS to effectors like muscles \u2014 short dendrites, long axons).',
      'Neuron structure: cell body (soma, contains nucleus) \u2192 dendrites (receive impulses from neighbouring neurons) \u2192 axon (carries impulse away from cell body) \u2192 terminal buttons (communicate across the synapse).',
      'The axon is covered in a fatty myelin sheath that protects and speeds up electrical transmission. Gaps called nodes of Ranvier force the impulse to \u2018jump\u2019 between segments (saltatory conduction), further increasing speed.',
      'Electrical transmission: at rest, the inside of the neuron is negatively charged. When activated, the inside becomes positively charged (action potential), creating an electrical impulse that travels down the axon.',
    ],
    inputB: [
      'Synaptic transmission: neurons are separated by synapses (synaptic cleft + pre/post-synaptic terminals). When the impulse reaches the end of the neuron, vesicles release neurotransmitter into the cleft.',
      'Neurotransmitters diffuse across the synapse and bind to receptor sites on the postsynaptic neuron (lock-and-key mechanism). The chemical message is converted back to an electrical impulse. E.g. acetylcholine (ACh) causes muscles to contract.',
      'Excitation vs Inhibition: Adrenaline is excitatory (increases positive charge, neuron more likely to fire). Serotonin is inhibitory (increases negative charge, neuron less likely to fire). Summation = the net effect of excitatory + inhibitory signals determines whether the neuron fires.',
      'SSRIs (e.g. Prozac) treat depression by blocking reuptake of serotonin at the synapse, keeping it active for longer. This is based on the theory that depression is linked to low serotonin levels.',
    ],
    check: [
      { id: 1, question: 'Scenario: A patient touches a hot surface and rapidly pulls their hand away. Which type of neuron first detects the heat stimulus and carries the message towards the CNS?', options: ['Motor neuron', 'Relay neuron', 'Sensory neuron', 'Synaptic neuron'], correct: 2, feedback: 'Sensory neurons carry messages from receptors in the PNS (e.g. heat receptors in skin) to the CNS for processing.' },
      { id: 2, question: 'Scenario: A doctor finds that a patient\u2019s neural impulses are conducting very slowly. Investigation reveals damage to a fatty layer surrounding the axons. What structure is damaged?', options: ['Dendrites', 'Cell body', 'Myelin sheath', 'Synaptic vesicles'], correct: 2, feedback: 'The myelin sheath insulates and speeds up impulse transmission. Damage (as in multiple sclerosis) slows conduction significantly.' },
      { id: 3, question: 'Scenario: A neuron receives both excitatory and inhibitory signals simultaneously. The net effect is excitatory. What happens next?', options: ['The neuron becomes more negatively charged', 'The neuron fires an action potential', 'The neuron is permanently deactivated', 'Neurotransmitter is destroyed'], correct: 1, feedback: 'Through summation, if excitatory signals outweigh inhibitory ones and reach the threshold, an action potential is triggered and the neuron fires.' },
      { id: 4, question: 'Match: The neurotransmitter that is inhibitory and targeted by SSRIs in the treatment of depression is:', options: ['Adrenaline', 'Acetylcholine', 'Dopamine', 'Serotonin'], correct: 3, feedback: 'Serotonin is inhibitory and thought to stabilise mood. SSRIs block its reuptake, keeping it active longer in the synapse.' },
      { id: 5, question: 'Match: The gaps in the myelin sheath that speed up impulse transmission by forcing it to jump are called:', options: ['Synaptic clefts', 'Nodes of Ranvier', 'Terminal buttons', 'Receptor sites'], correct: 1, feedback: 'Nodes of Ranvier are gaps in the myelin sheath. The impulse jumps between them (saltatory conduction), greatly increasing speed.' },
    ],
    applicationTask: {
      title: 'Synaptic Transmission \u2014 Exam Scenario',
      scenario: 'A patient with depression is prescribed an SSRI. After several weeks, they report improved mood. Using your knowledge of neurons and synaptic transmission, explain how SSRIs work at the synapse and evaluate this biological approach to treatment.',
      prompts: [
        'Describe the normal process of synaptic transmission including the role of neurotransmitters and receptor sites.',
        'Explain how SSRIs specifically alter this process at the serotonin synapse.',
        'Link the mechanism of SSRIs to the theory that depression involves low serotonin activity.',
        'Evaluate the effectiveness and limitations of explaining depression purely through neurotransmitter levels.',
      ],
      rubric: [
        { criteria: 'AO1 Transmission', descriptor: 'Accurate description of vesicles, neurotransmitter release, receptor binding, and reuptake.' },
        { criteria: 'SSRI Mechanism', descriptor: 'Clear explanation of how SSRIs block serotonin reuptake to keep it active longer.' },
        { criteria: 'Theory Link', descriptor: 'Connects SSRI action to the serotonin hypothesis of depression.' },
        { criteria: 'AO3 Evaluation', descriptor: 'Balanced critique \u2014 e.g. SSRIs take weeks to work, not all patients respond, reductionist explanation.' },
      ],
    },
    evidence: [
      { study: 'Lock-and-Key Mechanism', finding: 'Each neurotransmitter has a specific molecular structure that fits perfectly into postsynaptic receptor sites \u2014 like a lock and a key. This explains why different neurotransmitters have different specialist functions.', eval: 'Provides a clear scientific model for chemical communication. However, in reality neurotransmitter action is more complex, with multiple receptor subtypes.' },
      { study: 'SSRIs and Depression', finding: 'SSRIs (selective serotonin reuptake inhibitors) such as Prozac slow down serotonin reuptake after it crosses the synapse, ensuring it stays active longer. This is based on the idea that depression is linked to insufficient serotonin.', eval: 'SSRIs are effective for many patients, supporting the serotonin hypothesis. However, they take 2\u20134 weeks to work, suggesting depression is more complex than simple neurotransmitter levels.' },
      { study: 'Excitation, Inhibition & Summation', finding: 'Whether a postsynaptic neuron fires depends on summation: the combined effect of excitatory (e.g. adrenaline) and inhibitory (e.g. serotonin) signals. The neuron only fires if the net effect reaches the threshold.', eval: 'This demonstrates the complexity of neural communication \u2014 it is not simply an on/off system but involves delicate balancing of multiple chemical signals.' },
    ],
    strengths: [
      'Highly scientific \u2014 neurotransmitter activity can be objectively studied using brain imaging and biochemical analysis, providing empirical support for biological explanations.',
      'Practical applications \u2014 understanding synaptic transmission has led to effective drug treatments (SSRIs for depression, L-DOPA for Parkinson\u2019s), directly improving lives.',
      'Detailed mechanistic model \u2014 the lock-and-key mechanism and summation concept explain complex behaviour at a precise cellular level.',
    ],
    limits: [
      'Reductionist \u2014 reducing complex behaviours like depression to neurotransmitter imbalances ignores cognitive, social, and environmental factors.',
      'SSRIs have limitations \u2014 they take weeks to work and are not effective for all patients, suggesting the serotonin model of depression is oversimplified.',
      'Animal research basis \u2014 much early neurotransmitter research was conducted on animals, raising issues of generalisability to human neural functioning.',
    ],
    essay: [
      { label: 'AO1 Neuron Types', point: 'Define sensory, relay, and motor neurons. Describe their structure: cell body, dendrites, axon, myelin sheath, nodes of Ranvier, terminal buttons.' },
      { label: 'AO1 Transmission', point: 'Explain synaptic transmission: electrical impulse \u2192 vesicles release neurotransmitter \u2192 diffuses across synapse \u2192 binds to receptor sites (lock and key).' },
      { label: 'AO1 Excitation/Inhibition', point: 'Explain excitation (adrenaline \u2014 makes firing more likely) vs inhibition (serotonin \u2014 makes firing less likely). Define summation as the process that determines whether the neuron fires.' },
      { label: 'AO3 Strength', point: 'Practical applications: SSRIs for depression demonstrate real-world value of understanding synaptic processes. Effective for many patients.' },
      { label: 'AO3 Limitation', point: 'Reductionist: reducing depression to serotonin levels ignores psychological factors. SSRIs take weeks to work, suggesting the model is incomplete.' },
      { label: 'AO3 Conclusion', point: 'Synaptic transmission provides a detailed, scientific explanation of neural communication, but behaviour likely involves an interaction of biological and psychological factors.' },
    ],
  },

  // ── LESSON 3: Localisation of Function ──
  {
    id: 3,
    title: 'Localisation of Function',
    short: 'Lesson 3',
    theme: themes[3],
    doNow: doNowSets[2],
    inputA: [
      'Localisation of function: different areas of the brain are responsible for different behaviours. The cortex has four lobes \u2014 frontal, parietal, occipital, and temporal \u2014 each with specialised centres.',
      'Motor area (back of frontal lobe) controls voluntary movement on the opposite side of the body. Somatosensory area (front of parietal lobe) processes touch, heat, and pressure from the skin.',
      'Visual area (occipital lobe) processes visual information \u2014 each eye sends info from the right visual field to the left visual cortex and vice versa. Auditory area (temporal lobe) analyses speech-based information.',
      'Broca\u2019s area (left frontal lobe) is responsible for speech production \u2014 damage causes slow, laborious speech (Broca\u2019s aphasia). Wernicke\u2019s area (left temporal lobe) handles language comprehension \u2014 damage causes fluent but meaningless speech (Wernicke\u2019s aphasia).',
    ],
    inputB: [
      'Brain scan evidence: Petersen et al. (1988) used brain scans to show Wernicke\u2019s area was active during a listening task and Broca\u2019s area during a reading task \u2014 supporting localisation with objective evidence.',
      'Case study evidence: Phineas Gage (1848) survived a tamping iron through his left frontal lobe but his personality changed dramatically \u2014 from calm and reserved to quick-tempered and rude \u2014 suggesting the frontal lobe regulates mood.',
      'Neurosurgical evidence: Dougherty et al. (2002) reported that a third of 44 OCD patients responded successfully to a cingulotomy (lesioning the cingulate gyrus), supporting localisation of mental disorder symptoms.',
      'Challenge \u2014 Lashley\u2019s equipotentiality: Lashley (1950) removed 10\u201350% of rat cortex and found no single area was more important for maze learning, suggesting higher cognitive functions may be holistically distributed rather than localised.',
    ],
    check: [
      { id: 1, question: 'Scenario: A stroke patient can understand what others say but cannot produce fluent speech. Their words are slow and laborious. Which brain area is most likely damaged?', options: ['Wernicke\u2019s area', 'Visual cortex', 'Broca\u2019s area', 'Motor area'], correct: 2, feedback: 'Broca\u2019s area (left frontal lobe) is responsible for speech production. Damage causes Broca\u2019s aphasia \u2014 slow, effortful speech with intact comprehension.' },
      { id: 2, question: 'Scenario: Another patient speaks fluently but their sentences are meaningless and contain nonsense words (neologisms). Which area is damaged?', options: ['Broca\u2019s area', 'Motor area', 'Somatosensory area', 'Wernicke\u2019s area'], correct: 3, feedback: 'Wernicke\u2019s area (left temporal lobe) handles language comprehension. Damage causes fluent but meaningless speech with neologisms.' },
      { id: 3, question: 'Scenario: A researcher removes varying amounts of cortex from rats but finds no specific area is more important for learning. This supports which theory?', options: ['Strict localisation', 'Hemispheric lateralisation', 'Holistic theory / equipotentiality', 'Split-brain theory'], correct: 2, feedback: 'Lashley\u2019s equipotentiality research suggested learning is too complex to be localised and requires the whole brain \u2014 supporting holistic theory over strict localisation.' },
      { id: 4, question: 'Match: The brain area in the occipital lobe that processes information from the eyes is the:', options: ['Auditory area', 'Motor area', 'Somatosensory area', 'Visual area'], correct: 3, feedback: 'The visual cortex in the occipital lobe receives and processes visual information, with each eye sending info from opposite visual fields.' },
      { id: 5, question: 'Match: Petersen et al. (1988) used brain scans to support localisation by showing different areas were active during:', options: ['Sleep vs waking', 'Listening vs reading tasks', 'Left vs right hand tasks', 'Emotional vs logical tasks'], correct: 1, feedback: 'Petersen et al. demonstrated Wernicke\u2019s area was active during listening and Broca\u2019s during reading \u2014 objective evidence for localised language functions.' },
    ],
    applicationTask: {
      title: 'Localisation \u2014 Case Study Application',
      scenario: 'Phineas Gage survived an explosion that sent a tamping iron through his left frontal lobe in 1848. Afterwards, his personality changed from calm and reserved to quick-tempered and rude. Using your knowledge of localisation, explain and evaluate what this case tells us about brain function.',
      prompts: [
        'Explain what localisation of function means and identify which brain area was damaged in Gage\u2019s case.',
        'Describe how the personality changes following Gage\u2019s accident support localisation theory.',
        'Use additional evidence (e.g. Petersen et al., Dougherty et al.) to support the idea that brain functions are localised.',
        'Evaluate localisation using Lashley\u2019s equipotentiality research and the concept of brain plasticity as counter-arguments.',
      ],
      rubric: [
        { criteria: 'AO1 Definition', descriptor: 'Clear definition of localisation with reference to specific brain areas and their functions.' },
        { criteria: 'Case Application', descriptor: 'Links Gage\u2019s frontal lobe damage to personality changes as evidence for localisation.' },
        { criteria: 'Supporting Evidence', descriptor: 'Uses named research (Petersen et al., Dougherty et al.) effectively.' },
        { criteria: 'AO3 Balance', descriptor: 'Evaluates with counter-evidence (Lashley, plasticity) for a balanced discussion.' },
      ],
    },
    evidence: [
      { study: 'Petersen et al. (1988)', finding: 'Used brain scans to demonstrate that Wernicke\u2019s area was active during a listening task and Broca\u2019s area was active during a reading task, providing objective evidence that language functions are localised.', eval: 'Strong scientific support using modern neuroimaging. However, brain scans show correlation (active during task) rather than proving the area is essential for the function.' },
      { study: 'Phineas Gage (1848)', finding: 'Survived damage to most of his left frontal lobe from a tamping iron explosion. His personality changed from calm and reserved to quick-tempered and rude, suggesting the frontal lobe is involved in regulating mood and personality.', eval: 'A landmark case in neuroscience. However, as a single case study it is difficult to generalise, and retrospective accounts of his personality changes may be unreliable.' },
      { study: 'Lashley (1950) \u2014 Equipotentiality', finding: 'Removed 10\u201350% of cortex in rats learning a maze. No single area proved more important than any other for learning, suggesting higher cognitive processes are distributed holistically across the brain.', eval: 'Challenges strict localisation. However, the study used rats (limiting generalisability to humans) and focused on learning \u2014 other functions like language may still be localised.' },
    ],
    strengths: [
      'Strong scientific evidence \u2014 modern brain scanning (Petersen et al.) provides objective, measurable support for localisation using techniques like fMRI.',
      'Neurosurgical support \u2014 Dougherty et al. (2002) found a third of OCD patients improved after cingulotomy, suggesting symptoms are localised to specific brain areas.',
      'Real-world applications \u2014 understanding localisation helps neurosurgeons target specific areas for treatment (e.g. brain tumours, epilepsy surgery) and aids rehabilitation.',
    ],
    limits: [
      'Lashley\u2019s equipotentiality challenges the theory \u2014 his research suggests that complex processes like learning may involve the whole brain rather than specific areas.',
      'Brain plasticity undermines localisation \u2014 after damage, other brain areas can take over lost functions (cortical remapping), suggesting functions are not permanently fixed to one area.',
      'Case studies like Gage are limited \u2014 single cases cannot be generalised, and historical accounts may be embellished or inaccurate.',
    ],
    essay: [
      { label: 'AO1 Definition', point: 'Define localisation of function. Describe the motor, somatosensory, visual, and auditory areas across the four cortical lobes.' },
      { label: 'AO1 Language Areas', point: 'Explain Broca\u2019s area (speech production, left frontal lobe) and Wernicke\u2019s area (language comprehension, left temporal lobe) with reference to the types of aphasia caused by damage.' },
      { label: 'AO1 Evidence', point: 'Describe Petersen et al. (1988): brain scans showed different areas active during listening vs reading. Reference Phineas Gage as case study evidence.' },
      { label: 'AO3 Strength', point: 'Brain scan evidence (Petersen et al.) provides objective, scientific support. Neurosurgical evidence (Dougherty et al.) also supports localisation.' },
      { label: 'AO3 Limitation', point: 'Lashley\u2019s equipotentiality suggests learning is holistic. Brain plasticity (cortical remapping) shows functions can be redistributed after damage.' },
      { label: 'AO3 Conclusion', point: 'Localisation is well-supported for specific functions (language), but higher cognitive processes may be more distributed. A combined approach acknowledges both localisation and holism.' },
    ],
  },

  // ── LESSON 4: Plasticity & Functional Recovery ──
  {
    id: 4,
    title: 'Plasticity & Functional Recovery',
    short: 'Lesson 4',
    theme: themes[4],
    doNow: doNowSets[3],
    inputA: [
      'Brain plasticity (neuroplasticity): the brain\u2019s ability to change and adapt its structure and function as a result of experience and new learning. This can occur throughout life, not just in childhood.',
      'Synaptic pruning: in infancy, synaptic connections peak at ~15,000 by age 2\u20133 (Gopnik et al. 1999). As we age, rarely used connections are deleted and frequently used ones are strengthened \u2014 shaping the brain through experience.',
      'Maguire et al. (2000): London taxi drivers had significantly more grey matter in the posterior hippocampus (spatial navigation) than controls. The longer in the job, the more pronounced the difference (positive correlation). The Knowledge test appears to physically alter brain structure.',
      'Draganski et al. (2006): medical students\u2019 brains showed learning-induced changes in the posterior hippocampus and parietal cortex when imaged 3 months before and after final exams.',
    ],
    inputB: [
      'Functional recovery after trauma: following stroke or injury, unaffected brain areas can adapt and compensate for damaged areas. This is another example of plasticity. Recovery can be spontaneous initially, then slow after weeks/months.',
      'Recovery mechanisms: axonal sprouting (new nerve endings connect with undamaged cells), reformation of blood vessels, recruitment of homologous areas on the opposite hemisphere (e.g. right-side Broca\u2019s equivalent takes over if left is damaged).',
      'Cognitive reserve: Schneider et al. (2014) found brain injury patients with more years of education had greater chances of disability-free recovery. Two-fifths of patients with 16+ years of education achieved DFR vs ~10% with fewer than 12 years.',
      'Bezzola et al. (2012): 40 hours of golf training produced changes in motor cortex neural representations in participants aged 40\u201360, showing plasticity continues throughout the lifespan. Lazar et al. (2005): experienced meditators had a thicker cortex than non-meditators.',
    ],
    check: [
      { id: 1, question: 'Scenario: A London taxi driver who has been working for 20 years has a brain scan. Compared to a control, which area would you expect to show the most structural difference?', options: ['Frontal lobe', 'Occipital lobe', 'Posterior hippocampus', 'Cerebellum'], correct: 2, feedback: 'Maguire et al. (2000) found taxi drivers had significantly more grey matter in the posterior hippocampus, associated with spatial navigation \u2014 with a positive correlation to years in the job.' },
      { id: 2, question: 'Scenario: A stroke patient has damage to Broca\u2019s area on the left side. After months of rehabilitation, speech begins to improve. What recovery mechanism best explains this?', options: ['Synaptic pruning', 'Recruitment of homologous areas', 'Increased myelin sheath', 'Reduced neurotransmitter activity'], correct: 1, feedback: 'The brain can recruit homologous (similar) areas on the opposite hemisphere \u2014 the right-side equivalent of Broca\u2019s area may take over speech production functions.' },
      { id: 3, question: 'Scenario: Two brain injury patients have similar damage. Patient A (PhD, 18 years education) recovers better than Patient B (10 years education). Which concept best explains this?', options: ['Synaptic pruning', 'Cognitive reserve', 'Fight or flight', 'Lateralisation'], correct: 1, feedback: 'Schneider et al. (2014) found that more years in education (cognitive reserve) predicted greater chances of disability-free recovery after brain injury.' },
      { id: 4, question: 'Match: The process where rarely used synaptic connections are deleted and frequently used ones are strengthened is called:', options: ['Axonal sprouting', 'Lateralisation', 'Synaptic pruning', 'Summation'], correct: 2, feedback: 'Synaptic pruning removes weak connections and strengthens used ones, shaping the brain through experience \u2014 peaking in infancy but continuing throughout life.' },
      { id: 5, question: 'Match: The growth of new nerve endings that connect with undamaged nerve cells to form new pathways after brain injury is called:', options: ['Synaptic pruning', 'Myelination', 'Axonal sprouting', 'Action potential'], correct: 2, feedback: 'Axonal sprouting is one of the key recovery mechanisms after trauma, forming new neuronal pathways to compensate for damaged areas.' },
    ],
    applicationTask: {
      title: 'Plasticity \u2014 Recovery Scenario',
      scenario: 'Gabby Giffords, a US politician, survived being shot in the head in 2011. With physical rehabilitation, she was able to walk, write with her left hand, and speak in short phrases within months. Doctors placed her in the top 5% of brain injury recoveries. Using your knowledge of plasticity, explain how such recovery is possible.',
      prompts: [
        'Define brain plasticity and functional recovery, explaining how they are related.',
        'Identify specific recovery mechanisms that may have contributed to Giffords\u2019 progress (axonal sprouting, homologous area recruitment).',
        'Use research evidence (Maguire et al., Schneider et al.) to support the idea that the brain can reorganise after damage.',
        'Evaluate the extent of functional recovery \u2014 consider why rehabilitation is needed and the concept of negative plasticity.',
      ],
      rubric: [
        { criteria: 'AO1 Definitions', descriptor: 'Clear definitions of plasticity and functional recovery with accurate mechanism descriptions.' },
        { criteria: 'Mechanism Detail', descriptor: 'Identifies specific processes: axonal sprouting, reformation of blood vessels, recruitment of homologous areas.' },
        { criteria: 'Evidence Use', descriptor: 'References named studies (Maguire, Schneider, Bezzola) with findings explained.' },
        { criteria: 'AO3 Balance', descriptor: 'Acknowledges that recovery is limited and requires rehabilitation; discusses negative plasticity.' },
      ],
    },
    evidence: [
      { study: 'Maguire et al. (2000)', finding: 'London taxi drivers had significantly more grey matter in the posterior hippocampus (spatial navigation) than matched controls. A positive correlation was found between time in the job and structural difference.', eval: 'Strong evidence for experience-driven plasticity (learning The Knowledge physically alters brain structure). However, it\u2019s correlational \u2014 people with larger hippocampi may be drawn to the job.' },
      { study: 'Draganski et al. (2006)', finding: 'Medical students showed learning-induced changes in the posterior hippocampus and parietal cortex when scanned 3 months before and after final exams.', eval: 'Supports the idea that intensive learning can physically change brain structure. However, the changes were observed over a specific period and long-term effects are unclear.' },
      { study: 'Schneider et al. (2014)', finding: 'Brain injury patients with more years of education (cognitive reserve) had significantly greater chances of disability-free recovery. Two-fifths with 16+ years of education achieved DFR compared to ~10% with <12 years.', eval: 'Suggests education builds a \u2018buffer\u2019 that aids recovery. However, education level may correlate with other factors (socioeconomic status, healthcare access) that also influence recovery.' },
    ],
    strengths: [
      'Practical applications \u2014 neurorehabilitation techniques (movement therapy, electrical stimulation) are informed by understanding plasticity, helping stroke and injury patients recover function.',
      'Strong empirical support \u2014 Maguire et al. and Draganski et al. provide objective brain scan evidence that experience physically changes brain structure.',
      'Lifespan relevance \u2014 Bezzola et al. (2012) showed neural changes in people aged 40\u201360, demonstrating plasticity continues throughout adulthood, not just childhood.',
    ],
    limits: [
      'Negative plasticity \u2014 the brain\u2019s ability to rewire can have maladaptive consequences: prolonged drug use causes poorer cognition (Medina et al. 2007), and 60\u201380% of amputees develop phantom limb syndrome (Ramachandran & Hirstein 1998).',
      'Age-related decline \u2014 functional plasticity tends to reduce with age. The brain has greater capacity for reorganisation in childhood, meaning recovery from trauma is generally better in younger people.',
      'Correlation vs causation \u2014 studies like Maguire et al. are correlational. It is possible that individuals who become taxi drivers already have larger hippocampi rather than the job causing the change.',
    ],
    essay: [
      { label: 'AO1 Plasticity', point: 'Define plasticity and synaptic pruning. Describe how experience changes brain structure \u2014 reference Maguire et al. (2000) and Draganski et al. (2006).' },
      { label: 'AO1 Functional Recovery', point: 'Explain functional recovery mechanisms: axonal sprouting, reformation of blood vessels, recruitment of homologous areas, and the role of cognitive reserve (Schneider et al.).' },
      { label: 'AO1 Lifespan Evidence', point: 'Reference Bezzola et al. (2012) on golf training and Lazar et al. (2005) on meditation to show plasticity continues throughout life.' },
      { label: 'AO3 Strength', point: 'Practical applications: understanding plasticity informs neurorehabilitation after stroke/injury. Brain scan studies provide objective empirical support.' },
      { label: 'AO3 Limitation', point: 'Negative plasticity (drug use, phantom limb syndrome) shows brain rewiring can be maladaptive. Age reduces plasticity. Maguire\u2019s study is correlational.' },
      { label: 'AO3 Conclusion', point: 'Plasticity is well-supported and practically important, but recovery has limits (age, severity of damage) and can sometimes be harmful (negative plasticity).' },
    ],
  },

  // ── LESSON 5: Split-Brain Research ──
  {
    id: 5,
    title: 'Split-Brain Research',
    short: 'Lesson 5',
    theme: themes[5],
    doNow: doNowSets[4],
    inputA: [
      'Hemispheric lateralisation: certain mental processes are mainly controlled by one hemisphere rather than the other. Language is lateralised to the left hemisphere in ~95% of right-handed people.',
      'Sperry (1968) studied split-brain patients who had undergone commissurotomy \u2014 surgical severing of the corpus callosum (and other connecting tissues) to treat severe epilepsy. This removed the main communication line between hemispheres.',
      'Procedure: images/words were projected to either the right or left visual field while the patient fixated on a central point. Images were flashed for 1/10th of a second to prevent eye movement spreading information to both hemispheres.',
      'Key finding \u2014 Describing: objects shown to the right visual field (left hemisphere) could be easily named. Objects shown to the left visual field (right hemisphere) could NOT be named \u2014 patient reported seeing \u2018nothing\u2019 \u2014 because language centres are in the left hemisphere.',
    ],
    inputB: [
      'Recognition by touch: although patients couldn\u2019t verbally identify objects in the left visual field, they could select a matching object from a grab-bag using their left hand (controlled by the right hemisphere). E.g. an ashtray was selected in response to a picture of a cigarette.',
      'Composite words: when \u2018key\u2019 was shown to the left visual field and \u2018ring\u2019 to the right, the patient selected a key with their left hand but said the word \u2018ring\u2019 \u2014 demonstrating independent hemisphere processing.',
      'Matching faces: the right hemisphere appeared dominant for face recognition. The face shown to the left visual field (right hemisphere) was consistently selected in matching tasks, while the left hemisphere dominated for verbal descriptions.',
      'Conclusion: the left hemisphere is the \u2018analyser\u2019 (verbal, analytical tasks) and the right hemisphere is the \u2018synthesiser\u2019 (spatial tasks, face recognition, music). However, in the normal brain, both hemispheres work together via the corpus callosum.',
    ],
    check: [
      { id: 1, question: 'Scenario: A split-brain patient is shown the word \u2018BALL\u2019 in their left visual field. When asked what they see, they say \u2018nothing.\u2019 Why?', options: ['The left visual field sends to the right hemisphere, which lacks language centres', 'The patient has gone blind in one eye', 'The image was too fast to register', 'The left hemisphere blocked the information'], correct: 0, feedback: 'The left visual field projects to the right hemisphere, which typically lacks language centres. Without the corpus callosum to transfer information, the patient cannot verbally report what they saw.' },
      { id: 2, question: 'Scenario: The same patient is asked to select the matching object with their left hand from a bag. They correctly select a ball. How is this possible?', options: ['They are guessing randomly', 'The left hand is controlled by the right hemisphere, which processed the image', 'The corpus callosum transferred the information', 'The left hemisphere directed the left hand'], correct: 1, feedback: 'The left hand is controlled by the right hemisphere, which received and processed the image from the left visual field. The patient can\u2019t name it but can recognise it through touch.' },
      { id: 3, question: 'Scenario: In a composite word test, \u2018key\u2019 appears on the left and \u2018ring\u2019 on the right. The patient says \u2018ring\u2019 but picks up a key with their left hand. Which best explains this result?', options: ['The patient is confused and choosing randomly', 'Each hemisphere processes its own visual field independently \u2014 left hemisphere says \u2018ring\u2019, right hemisphere selects key', 'The corpus callosum is still partially functional', 'The patient is trying to trick the researcher'], correct: 1, feedback: 'With the corpus callosum severed, each hemisphere works independently: the left hemisphere (receiving \u2018ring\u2019) controls speech, while the right hemisphere (receiving \u2018key\u2019) controls the left hand.' },
      { id: 4, question: 'Match: The operation that severs the corpus callosum to treat severe epilepsy is called:', options: ['Lobotomy', 'Cingulotomy', 'Commissurotomy', 'Craniotomy'], correct: 2, feedback: 'Commissurotomy involves cutting the corpus callosum and other connecting tissues between the hemispheres, originally performed to prevent epileptic seizures crossing between hemispheres.' },
      { id: 5, question: 'Match: According to Sperry\u2019s research, the hemisphere most associated with spatial tasks and face recognition is the:', options: ['Left hemisphere', 'Right hemisphere', 'Both equally', 'Cerebellum'], correct: 1, feedback: 'Sperry found the right hemisphere was dominant for spatial tasks, face recognition, and music, while the left hemisphere specialised in verbal and analytical processing.' },
    ],
    applicationTask: {
      title: 'Split-Brain \u2014 Exam Application',
      scenario: 'Kim Peek was born without a corpus callosum. Despite a low IQ of 87, he had extraordinary memory \u2014 word-for-word recall of over 12,000 books and could read two pages simultaneously (one with each eye/hemisphere). Using your knowledge of split-brain research, discuss what this natural split-brain case tells us.',
      prompts: [
        'Explain what the corpus callosum normally does and what happens when it is absent or severed.',
        'Compare Peek\u2019s naturally occurring split-brain with Sperry\u2019s surgical split-brain patients.',
        'Discuss how Peek\u2019s bilateral language centres differ from typical lateralisation patterns.',
        'Evaluate the generalisability of findings from both Sperry\u2019s patients and cases like Peek.',
      ],
      rubric: [
        { criteria: 'AO1 Corpus Callosum', descriptor: 'Accurate explanation of the corpus callosum\u2019s role in connecting hemispheres.' },
        { criteria: 'Comparison', descriptor: 'Clear comparison between surgical (Sperry) and natural (Peek) split-brain cases.' },
        { criteria: 'Lateralisation', descriptor: 'Discussion of typical lateralisation vs Peek\u2019s bilateral language centres.' },
        { criteria: 'AO3 Evaluation', descriptor: 'Acknowledges small, atypical samples limit generalisability of split-brain findings.' },
      ],
    },
    evidence: [
      { study: 'Sperry (1968) \u2014 Key findings', finding: 'Split-brain patients could name objects in the right visual field (left hemisphere) but not the left visual field (right hemisphere). However, they could select objects by touch with the left hand, demonstrating the right hemisphere understood the object even without language.', eval: 'Pioneering research that earned a Nobel Prize. Established that the left hemisphere analyses (verbal tasks) and the right synthesises (spatial tasks). However, the procedure was highly controlled and may not reflect everyday brain functioning.' },
      { study: 'Composite Words & Face Matching', finding: 'In composite word tests, patients said the word shown to the right (left hemisphere controls speech) but selected the object shown to left (right hemisphere controls left hand). In face matching, the right hemisphere consistently dominated.', eval: 'Demonstrates clear lateralisation of function. However, pop-psychology has oversimplified this into \u2018left-brain vs right-brain\u2019 categorisation, which modern neuroscience does not support in everyday brain function.' },
      { study: 'Limitations of the sample', finding: 'Only 11 patients took part in all variations. All had a history of severe epilepsy, which may have caused unique brain changes. Some had more complete disconnection than others.', eval: 'The small, atypical sample severely limits generalisability. Epilepsy may have already reorganised brain function before surgery. The control group (non-epileptic individuals) may have been inappropriate.' },
    ],
    strengths: [
      'Clearly demonstrated lateralised brain functions \u2014 left hemisphere for verbal/analytical tasks, right hemisphere for spatial tasks and face recognition. This was a groundbreaking contribution to neuroscience.',
      'Highly controlled methodology \u2014 images flashed for 1/10th of a second to prevent eye movement, ensuring only one hemisphere received information. This allowed precise conclusions about lateralisation.',
      'Prompted important theoretical debates about consciousness \u2014 Pucetti (1977) suggested the two hemispheres represent a form of duality (\u2018two minds\u2019), while others argue the hemispheres form an integrated system.',
    ],
    limits: [
      'Small and atypical sample \u2014 only 11 participants, all with severe epilepsy. This limits generalisability as epilepsy may have caused unique brain changes not present in the normal population.',
      'Functional differences may be overstated \u2014 split-brain research led to pop-psychology oversimplifying \u2018left-brain\u2019 vs \u2018right-brain\u2019 people. In normal brains, both hemispheres communicate constantly for most tasks.',
      'The two hemispheres are not fully independent in real life \u2014 even in split-brain patients, some information can cross via subcortical connections, and in normal brains the corpus callosum integrates function seamlessly.',
    ],
    essay: [
      { label: 'AO1 Lateralisation', point: 'Define hemispheric lateralisation. Explain the role of the corpus callosum and the procedure of commissurotomy in Sperry\u2019s studies.' },
      { label: 'AO1 Key Findings', point: 'Describe Sperry\u2019s findings: naming objects (left hemisphere), recognition by touch (right hemisphere), composite words, and face matching results.' },
      { label: 'AO1 Conclusion', point: 'Summarise: left hemisphere = analyser (verbal), right hemisphere = synthesiser (spatial, faces). Both normally work together via the corpus callosum.' },
      { label: 'AO3 Strength', point: 'Highly controlled methodology (1/10th second flash, fixation point). Clearly demonstrated lateralisation. Nobel Prize-winning contribution to neuroscience.' },
      { label: 'AO3 Limitation', point: 'Small atypical sample (11 epileptic patients). Difficult to generalise. Functional differences overstated in pop-psychology. Normal brains work as an integrated system.' },
      { label: 'AO3 Conclusion', point: 'Split-brain research established lateralisation as a key brain concept, but in everyday functioning both hemispheres work together. The research has limited ecological validity.' },
    ],
  },

  // ── LESSON 6: Ways of Investigating the Brain ──
  {
    id: 6,
    title: 'Ways of Investigating the Brain',
    short: 'Lesson 6',
    theme: themes[6],
    doNow: doNowSets[5],
    inputA: [
      'fMRI (functional magnetic resonance imaging): detects changes in blood oxygenation and flow during neural activity. Active areas consume more oxygen, triggering the haemodynamic response. Produces 3D activation maps showing which brain areas are involved in specific tasks.',
      'EEG (electroencephalogram): electrodes on the scalp measure electrical activity from millions of neurons. Records overall brainwave patterns (alpha, beta, theta, delta waves). Used clinically to diagnose epilepsy and study sleep stages.',
      'ERPs (event-related potentials): extracted from EEG data using a statistical averaging technique that filters out background brain activity. Isolates neural responses to specific stimuli or tasks. E.g. the P300 component is linked to attention and working memory.',
      'Post-mortem examination: the brain is analysed after death to link observed deficits during lifetime to physical brain abnormalities. Broca and Wernicke relied on post-mortems to establish language\u2013brain links decades before neuroimaging existed.',
    ],
    inputB: [
      'fMRI strengths: non-invasive, risk-free (no radiation), very high spatial resolution (millimetre detail). Weaknesses: expensive, requires stillness, poor temporal resolution (~5-second lag), measures blood flow not individual neurons.',
      'EEG strengths: extremely high temporal resolution (single millisecond), invaluable for diagnosing epilepsy and studying sleep stages. Weakness: cannot pinpoint the exact source of neural activity \u2014 too generalised (signal from thousands of neurons).',
      'ERPs strengths: much more specific than raw EEG, excellent temporal resolution, can isolate responses linked to specific cognitive processes. Weaknesses: lack of standardisation between studies, difficult to completely eliminate background noise.',
      'Post-mortem strengths: vital foundation for early neuroscience (Broca, Wernicke), allows direct tissue analysis. Weaknesses: observed damage may be unrelated to the deficit under review, consent and ethical issues, cannot establish cause and effect.',
    ],
    check: [
      { id: 1, question: 'Scenario: A researcher wants to identify precisely which brain areas are active when a person reads vs listens. Which technique provides the best spatial resolution for this?', options: ['EEG', 'Post-mortem', 'fMRI', 'ERPs'], correct: 2, feedback: 'fMRI provides high spatial resolution (millimetre detail), producing 3D activation maps that show exactly which brain areas are involved in specific tasks.' },
      { id: 2, question: 'Scenario: A clinician suspects a patient has epilepsy and needs to detect irregular brainwave patterns in real time. Which technique is most appropriate?', options: ['fMRI', 'Post-mortem', 'EEG', 'CT scan'], correct: 2, feedback: 'EEG is ideal for diagnosing epilepsy because it records brainwave patterns in real time with excellent temporal resolution, easily detecting irregular bursts of activity.' },
      { id: 3, question: 'Scenario: A researcher notices that raw EEG data is too general. They want to isolate the brain\u2019s specific response to a visual stimulus. Which technique should they use?', options: ['fMRI', 'ERPs', 'Post-mortem', 'PET scan'], correct: 1, feedback: 'ERPs use statistical averaging to filter out extraneous brain activity from EEG data, isolating the specific neural response to a particular stimulus or event.' },
      { id: 4, question: 'Match: The main weakness of fMRI compared to EEG is its:', options: ['Low spatial resolution', 'Poor temporal resolution', 'Inability to scan living humans', 'Reliance on post-mortem tissue'], correct: 1, feedback: 'fMRI has excellent spatial but poor temporal resolution (~5-second lag). EEG has the opposite: excellent temporal resolution but poor spatial resolution.' },
      { id: 5, question: 'Match: Broca and Wernicke established key language\u2013brain links decades before neuroimaging using which method?', options: ['fMRI', 'ERPs', 'EEG', 'Post-mortem examinations'], correct: 3, feedback: 'Post-mortem examinations allowed early neuroscientists to examine brains after death and link observed language deficits to specific areas of physical damage.' },
    ],
    applicationTask: {
      title: 'Brain Investigation \u2014 Method Comparison',
      scenario: 'A research team wants to study how the brain processes different types of long-term memory. They are debating whether to use fMRI, EEG, or ERPs. Using your knowledge of brain investigation methods, advise the team on which technique(s) to use and why.',
      prompts: [
        'Explain the key features of fMRI, EEG, and ERPs \u2014 what each measures and how.',
        'Compare the spatial and temporal resolution of fMRI vs EEG/ERPs for studying memory processes.',
        'Recommend which technique(s) would be most suitable for this study, justifying your choice.',
        'Evaluate the chosen method\u2019s strengths and limitations in the context of memory research.',
      ],
      rubric: [
        { criteria: 'AO1 Technique Knowledge', descriptor: 'Accurate description of how each technique works and what it measures.' },
        { criteria: 'Comparison', descriptor: 'Clear comparison of spatial vs temporal resolution across techniques.' },
        { criteria: 'Justified Recommendation', descriptor: 'Logical recommendation with clear justification linked to the research aim.' },
        { criteria: 'AO3 Evaluation', descriptor: 'Balanced strengths/limitations of the chosen method in context.' },
      ],
    },
    evidence: [
      { study: 'fMRI \u2014 Spatial Resolution', finding: 'fMRI detects changes in blood oxygenation to map active brain areas with millimetre precision. It is non-invasive and risk-free, producing detailed 3D activation maps.', eval: 'High spatial resolution is excellent for localisation research. However, it cannot capture real-time neural activity (5-second lag) and measures blood flow rather than individual neuron firing.' },
      { study: 'EEG \u2014 Temporal Resolution', finding: 'EEG records brainwave patterns with millisecond precision using scalp electrodes. It has been invaluable for diagnosing epilepsy and mapping the stages of sleep.', eval: 'Excellent temporal resolution but the generalised signal from thousands of neurons means it cannot identify the precise source of neural activity.' },
      { study: 'Post-mortem Evidence \u2014 Historical Foundation', finding: 'Broca and Wernicke established that specific brain areas control language by examining patients\u2019 brains after death, linking observed language deficits to areas of physical damage.', eval: 'Provided foundational evidence for localisation. However, post-mortems cannot establish causation \u2014 observed damage may be unrelated to the deficit \u2014 and consent is an ethical issue.' },
    ],
    strengths: [
      'Modern techniques (fMRI, EEG, ERPs) are non-invasive and can study the living brain in action, providing objective and replicable scientific evidence.',
      'Each method complements the others \u2014 fMRI excels at spatial resolution while EEG/ERPs excel at temporal resolution. Using techniques together provides a comprehensive picture.',
      'Post-mortem examinations provided a crucial historical foundation for neuroscience (Broca, Wernicke) and remain useful for studying rare neurological conditions.',
    ],
    limits: [
      'No single technique provides perfect data \u2014 fMRI has poor temporal resolution, EEG has poor spatial resolution, and post-mortems cannot study the living brain.',
      'fMRI is expensive and requires participants to stay perfectly still, limiting the types of tasks that can be studied and the populations that can participate.',
      'ERP methodology lacks standardisation between studies, making it difficult to replicate findings, and background noise must be completely eliminated for valid data.',
    ],
    essay: [
      { label: 'AO1 fMRI', point: 'Describe fMRI: measures blood oxygenation changes, produces 3D activation maps, high spatial resolution, non-invasive, risk-free.' },
      { label: 'AO1 EEG & ERPs', point: 'Describe EEG (brainwave patterns, high temporal resolution, diagnoses epilepsy) and ERPs (statistical averaging isolates specific neural responses from EEG data).' },
      { label: 'AO1 Post-mortem', point: 'Describe post-mortem examinations: direct brain analysis after death, foundational for Broca and Wernicke\u2019s work on language localisation.' },
      { label: 'AO3 Strengths', point: 'fMRI: excellent spatial resolution. EEG: excellent temporal resolution. Post-mortem: unique direct tissue analysis. Techniques complement each other.' },
      { label: 'AO3 Limitations', point: 'fMRI: poor temporal resolution, expensive. EEG: too generalised. ERPs: lack standardisation. Post-mortem: cannot establish causation, ethical issues.' },
      { label: 'AO3 Conclusion', point: 'No single method is sufficient. The best approach combines techniques (e.g. fMRI + EEG) to gain both spatial and temporal resolution for a complete picture.' },
    ],
  },

  // ── LESSON 7: Circadian Rhythms ──
  {
    id: 7,
    title: 'Circadian Rhythms',
    short: 'Lesson 7',
    theme: themes[7],
    doNow: doNowSets[6],
    inputA: [
      'Circadian rhythms are biological rhythms that follow an approximately 24-hour cycle (circa = about, diem = day). They are governed by endogenous pacemakers (internal body clocks) and entrained by exogenous zeitgebers (external cues like light).',
      'The sleep/wake cycle: without external cues (\u2018free-running\u2019), the body\u2019s internal clock continues to regulate sleep and wakefulness. Siffre\u2019s cave study found that his free-running rhythm settled to around 25 hours despite having no exposure to natural light.',
      'Aschoff & Wever (1976): participants spent 4 weeks in a WWII bunker without natural light. Most displayed a circadian rhythm between 24\u201325 hours. This supports the existence of a strong endogenous clock that runs slightly longer than 24 hours.',
      'Core body temperature: varies by ~2\u00b0C over 24 hours \u2014 lowest at ~4:30am (36\u00b0C), peaks at ~6pm (38\u00b0C). Folkard et al. (1977) found children had better recall of stories heard at 3pm than 9am, suggesting temperature affects cognitive performance.',
    ],
    inputB: [
      'Practical application \u2014 shift work: night workers experience a circadian trough around 6am with reduced concentration. Boivin et al. (1996) found mistakes are more likely at this time. Knutsson (2003) found shift workers are 3x more likely to develop heart disease.',
      'Chronotherapeutics: research into circadian rhythms has revealed peak times when drugs are most effective. This has led to guidelines on drug dosing timing for anticancer, cardiovascular, and anti-epileptic medications (Baraldo 2008).',
      'Limitation \u2014 poor control: Siffre used artificial light (lamp on when awake, off when asleep), assumed to have no effect. However, Czeisler et al. (1999) showed dim lighting alone could shift rhythms from 22\u201328 hours, suggesting Siffre\u2019s light was a confounding variable.',
      'Individual differences: sleep/wake cycles can vary from 13\u201365 hours (Czeisler et al. 1999). Duffy et al. (2001) identified \u2018larks\u2019 (early to bed, early to rise) and \u2018owls\u2019 (late to bed, late to rise). Siffre himself found his rhythm was slower at age 60 than as a young man.',
    ],
    check: [
      { id: 1, question: 'Scenario: A factory manager notices more accidents occur at 6am on night shifts. Using circadian rhythm research, which explanation is most appropriate?', options: ['Workers are being deliberately careless', 'The circadian trough around 6am causes reduced concentration (Boivin et al.)', 'Workers have not been trained properly', 'The factory equipment malfunctions at night'], correct: 1, feedback: 'Boivin et al. (1996) showed that the circadian trough around 6am causes reduced concentration in night workers, making mistakes and accidents more likely.' },
      { id: 2, question: 'Scenario: Siffre spent months in a cave with no natural light. His sleep/wake cycle extended to ~25 hours. What does this suggest about the biological clock?', options: ['Humans cannot function without light', 'The endogenous clock free-runs at slightly more than 24 hours, needing external cues to entrain it', 'Siffre\u2019s results cannot be trusted', 'Light has no effect on circadian rhythms'], correct: 1, feedback: 'Siffre\u2019s free-running rhythm of ~25 hours (and Aschoff & Wever\u2019s similar findings) suggest the endogenous clock runs slightly longer than 24 hours and is normally entrained to 24 hours by exogenous zeitgebers like daylight.' },
      { id: 3, question: 'Scenario: A doctor wants to maximise the effectiveness of a cancer drug. Research into circadian rhythms suggests they should consider:', options: ['Giving the drug at random times', 'Timing the drug dosage to match peak circadian effectiveness (chronotherapeutics)', 'Only giving the drug during sleep', 'Avoiding drug treatment entirely'], correct: 1, feedback: 'Chronotherapeutics (Baraldo 2008) uses knowledge of circadian rhythms to time drug dosing for maximum effectiveness \u2014 a direct practical application of biological rhythm research.' },
      { id: 4, question: 'Match: The free-running circadian rhythm found in Siffre\u2019s cave study was approximately:', options: ['20 hours', '22 hours', '25 hours', '30 hours'], correct: 2, feedback: 'Both Siffre\u2019s cave study and Aschoff & Wever\u2019s bunker study found free-running rhythms of approximately 25 hours without external zeitgebers.' },
      { id: 5, question: 'Match: Core body temperature is at its lowest at approximately:', options: ['Noon', '6pm', '9pm', '4:30am'], correct: 3, feedback: 'Core body temperature reaches its lowest point (~36\u00b0C) at approximately 4:30am and peaks (~38\u00b0C) around 6pm, varying by about 2\u00b0C over the day.' },
    ],
    applicationTask: {
      title: 'Circadian Rhythms \u2014 Shift Work Application',
      scenario: 'A hospital is considering introducing permanent night shifts for nurses. Using your knowledge of circadian rhythms, write a report advising on the potential risks and how they might be managed.',
      prompts: [
        'Explain what circadian rhythms are and how they affect alertness and performance over a 24-hour period.',
        'Use research evidence (Boivin et al., Knutsson) to outline the specific risks of night shift work.',
        'Suggest how chronotherapeutics and understanding of the sleep/wake cycle could help manage these risks.',
        'Evaluate the strength of evidence for circadian rhythm disruption, noting limitations (small samples, individual differences).',
      ],
      rubric: [
        { criteria: 'AO1 Rhythm Knowledge', descriptor: 'Accurate definition and explanation of circadian rhythms with reference to the sleep/wake cycle.' },
        { criteria: 'Evidence Application', descriptor: 'Named studies (Boivin, Knutsson, Siffre) applied to the shift work context.' },
        { criteria: 'Practical Suggestions', descriptor: 'Sensible management strategies based on chronotherapeutics and rhythm research.' },
        { criteria: 'AO3 Evaluation', descriptor: 'Acknowledges individual differences, small samples, and poor control in key studies.' },
      ],
    },
    evidence: [
      { study: 'Siffre\u2019s Cave Study', finding: 'Michel Siffre spent extended periods underground without natural light. His free-running biological rhythm settled to approximately 25 hours, though he continued to fall asleep and wake up on a regular schedule.', eval: 'Supports the existence of an endogenous clock. However, it is a single case study with limited generalisability, and Siffre used artificial light which may have acted as a confounding variable (Czeisler et al. 1999).' },
      { study: 'Aschoff & Wever (1976)', finding: 'Participants spent 4 weeks in a WWII bunker without natural light. All but one displayed a circadian rhythm between 24\u201325 hours (the exception extended to 29 hours).', eval: 'Corroborates Siffre\u2019s findings with a larger sample. However, the sample was still relatively small and participants\u2019 access to artificial light may have confounded results.' },
      { study: 'Shift Work Research (Boivin + Knutsson)', finding: 'Boivin et al. (1996) found a period of reduced concentration around 6am in night workers. Knutsson (2003) found shift workers are three times more likely to develop heart disease, partly due to the stress of adjusting sleep patterns.', eval: 'Strong practical application with real-world implications for workplace policy. However, other factors (lifestyle, diet, socioeconomic status) may contribute to the health risks, not just circadian disruption.' },
    ],
    strengths: [
      'Practical applications \u2014 understanding circadian rhythms informs shift work policy (reducing accidents at circadian troughs) and chronotherapeutics (optimising drug timing). This has real economic and health benefits.',
      'Consistent evidence \u2014 multiple studies (Siffre, Aschoff & Wever) independently found free-running rhythms of ~25 hours, providing converging evidence for a robust endogenous clock.',
      'Links to wider biology \u2014 circadian rhythm research connects to core body temperature, hormone release, and cognitive performance, showing rhythms regulate multiple body systems simultaneously.',
    ],
    limits: [
      'Small samples and case studies \u2014 Siffre is a single individual; Aschoff & Wever used a small group. Results may not be representative of the wider population, especially considering age and individual differences.',
      'Poor control of confounding variables \u2014 use of artificial light in cave/bunker studies may have acted as an uncontrolled exogenous zeitgeber (Czeisler et al. 1999 showed dim light alone can shift rhythms).',
      'Individual differences \u2014 circadian cycles vary from 13\u201365 hours across individuals (Czeisler et al.) and differ by age. Larks/owls distinction (Duffy et al. 2001) further complicates generalisation.',
    ],
    essay: [
      { label: 'AO1 Definition', point: 'Define circadian rhythms (~24-hour cycle). Describe the sleep/wake cycle and core body temperature variation (lowest 4:30am, peaks 6pm).' },
      { label: 'AO1 Research', point: 'Describe Siffre\u2019s cave study (~25-hour free-running rhythm) and Aschoff & Wever (1976) bunker study (24\u201325 hour rhythms without natural light).' },
      { label: 'AO1 Applications', point: 'Explain shift work implications (Boivin\u2019s 6am trough, Knutsson\u2019s 3x heart disease risk) and chronotherapeutics (drug timing \u2014 Baraldo 2008).' },
      { label: 'AO3 Strength', point: 'Practical applications (shift work policy, drug timing) demonstrate real-world value. Converging evidence from multiple studies supports a ~25-hour endogenous clock.' },
      { label: 'AO3 Limitation', point: 'Small samples (Siffre), poor control (artificial light as confounding variable \u2014 Czeisler et al.), and significant individual differences (13\u201365 hours, larks/owls).' },
      { label: 'AO3 Conclusion', point: 'Research strongly supports endogenous circadian rhythms but methodological issues and individual variation mean findings should be applied cautiously.' },
    ],
  },

  // ── LESSON 8: Infradian & Ultradian Rhythms ──
  {
    id: 8,
    title: 'Infradian & Ultradian Rhythms',
    short: 'Lesson 8',
    theme: themes[8],
    doNow: doNowSets[7],
    inputA: [
      'Infradian rhythms take longer than 24 hours to complete. The menstrual cycle (~28 days) is governed by monthly changes in oestrogen and progesterone that regulate ovulation. It is endogenous but may be influenced by exogenous factors.',
      'Stern & McClintock (1998): demonstrated menstrual synchrony via pheromones. Pads with pheromones from different cycle stages were applied to 20 women \u2014 68% experienced cycle changes that brought them closer to the donor\u2019s cycle.',
      'Seasonal Affective Disorder (SAD): a depressive disorder with a seasonal pattern, triggered during winter months when daylight hours are shorter. Thought to be caused by prolonged melatonin secretion (from the pineal gland) reducing serotonin production in the brain.',
      'Phototherapy for SAD: a lightbox simulating strong light can relieve symptoms in up to 60% of sufferers (Eastman et al. 1998). However, a 30% placebo effect was found with a sham negative-ion generator, casting doubt on the specific mechanism.',
    ],
    inputB: [
      'Ultradian rhythms take less than 24 hours. The sleep cycle spans approximately 90 minutes and repeats throughout the night, comprising 5 stages with distinct brainwave patterns measurable by EEG.',
      'Stages 1\u20132: light sleep (alpha \u2192 theta waves, person easily woken). Stages 3\u20134: deep/slow-wave sleep (delta waves, difficult to wake). Stage 5: REM sleep \u2014 brain activity resembles waking state, body is paralysed, highly correlated with dreaming.',
      'Dement & Kleitman (1957): monitored 9 participants in a sleep lab using EEG. Found REM activity was highly correlated with dreaming, brain activity varied with dream vividness, and participants woken during REM had very accurate dream recall.',
      'The Basic Rest-Activity Cycle (BRAC): Kleitman (1969) proposed that the 90-minute cycle continues during waking hours as periods of alertness followed by fatigue. Ericsson et al. (1993) found top violinists practised in 90-minute sessions with breaks.',
    ],
    check: [
      { id: 1, question: 'Scenario: A group of women living in close proximity over several months find their menstrual cycles gradually synchronising. Which explanation is supported by research?', options: ['Synchronisation is due to shared diet', 'Pheromones influence cycle timing (Stern & McClintock 1998)', 'It is a coincidence only', 'Synchronisation is caused by shared medication'], correct: 1, feedback: 'Stern & McClintock (1998) demonstrated that pheromones can influence menstrual cycle timing \u2014 68% of women moved closer to their donor\u2019s cycle.' },
      { id: 2, question: 'Scenario: A patient with depression notices their symptoms worsen every winter and improve in spring. A doctor prescribes a lightbox. What condition is this and how does the treatment work?', options: ['Clinical depression treated with SSRIs', 'SAD \u2014 phototherapy resets melatonin levels disrupted by reduced winter daylight', 'Insomnia treated with sleep medication', 'Circadian disruption treated with chronotherapeutics'], correct: 1, feedback: 'SAD is an infradian (circannual) rhythm linked to prolonged melatonin secretion in winter. Phototherapy simulates strong light to reset melatonin levels, relieving symptoms in up to 60% of sufferers.' },
      { id: 3, question: 'Scenario: A researcher wakes participants during different sleep stages and asks about dreaming. Which stage has the highest correlation with vivid dream reports?', options: ['Stage 1', 'Stage 3', 'Stage 4', 'Stage 5 (REM)'], correct: 3, feedback: 'Dement & Kleitman (1957) found REM sleep (Stage 5) is highly correlated with dreaming. Brain activity during REM resembles the waking brain, and dream recall is most accurate when woken from this stage.' },
      { id: 4, question: 'Match: A biological rhythm with a cycle longer than 24 hours is classified as:', options: ['Circadian', 'Ultradian', 'Infradian', 'Circannual only'], correct: 2, feedback: 'Infradian rhythms have cycles exceeding 24 hours (e.g. the menstrual cycle at ~28 days, SAD as a circannual rhythm). Ultradian rhythms are shorter than 24 hours.' },
      { id: 5, question: 'Match: The 90-minute cycle during sleep involving stages 1\u20135 is an example of:', options: ['A circadian rhythm', 'An infradian rhythm', 'An ultradian rhythm', 'A circannual rhythm'], correct: 2, feedback: 'The sleep cycle (~90 minutes, repeating through the night) is an ultradian rhythm \u2014 multiple cycles occur within 24 hours. Kleitman proposed a similar 90-minute BRAC during waking hours.' },
    ],
    applicationTask: {
      title: 'Biological Rhythms \u2014 Sleep Research Scenario',
      scenario: 'A sleep researcher wants to study the relationship between REM sleep and dreaming. They plan to monitor participants overnight using EEG and wake them at different stages. Using your knowledge of ultradian rhythms, design and evaluate this study.',
      prompts: [
        'Explain the stages of the sleep cycle and identify which brainwave patterns characterise each stage.',
        'Describe how Dement & Kleitman (1957) investigated the link between REM sleep and dreaming.',
        'Apply your knowledge to suggest how the researcher should control for confounding variables (caffeine, alcohol, etc.).',
        'Evaluate the use of EEG in sleep research, considering its strengths and limitations.',
      ],
      rubric: [
        { criteria: 'AO1 Sleep Stages', descriptor: 'Accurate description of all 5 sleep stages with correct brainwave patterns.' },
        { criteria: 'Study Description', descriptor: 'Clear account of Dement & Kleitman\u2019s method and findings.' },
        { criteria: 'Design Application', descriptor: 'Sensible controls suggested based on methodological understanding.' },
        { criteria: 'AO3 Evaluation', descriptor: 'Balanced evaluation of EEG for sleep research (high temporal resolution but generalised signal).' },
      ],
    },
    evidence: [
      { study: 'Stern & McClintock (1998)', finding: 'Pheromone samples from 9 women at different menstrual cycle stages were applied to 20 other women. 68% experienced cycle changes that moved them closer to their odour donor\u2019s cycle, supporting pheromone-driven synchrony.', eval: 'Suggests exogenous factors (pheromones) influence the endogenous menstrual cycle. However, the study used small samples, relied on self-report of cycle onset, and other studies (e.g. Trevathan et al. 1993) have failed to replicate synchrony.' },
      { study: 'Dement & Kleitman (1957)', finding: 'Monitored 9 adults in a sleep lab using EEG, controlling for caffeine and alcohol. REM was highly correlated with dreaming, brain activity varied with dream vividness, and participants had accurate dream recall when woken during REM.', eval: 'Landmark study establishing REM as a key component of the ultradian sleep cycle. Replications support the findings. However, the sample was very small (9 participants), limiting generalisability.' },
      { study: 'SAD & Phototherapy (Eastman et al. 1998)', finding: 'Phototherapy (lightbox simulating strong light) relieved SAD symptoms in up to 60% of patients. However, a sham negative-ion generator produced a 30% placebo effect.', eval: 'Supports the role of light and melatonin in SAD, with practical treatment applications. However, the significant placebo effect raises questions about whether the improvement is specifically due to the chemical mechanism of light exposure.' },
    ],
    strengths: [
      'Strong empirical foundation \u2014 Dement & Kleitman\u2019s sleep lab research uses objective EEG measurement, and findings have been consistently replicated across multiple studies.',
      'Practical applications \u2014 phototherapy for SAD provides a tangible treatment benefit for 60% of sufferers. BRAC research has implications for education and workplace scheduling (optimal break timing).',
      'Evolutionary significance \u2014 menstrual synchrony may have had adaptive value: females menstruating and becoming pregnant together meant newborns could be cared for collectively.',
    ],
    limits: [
      'Methodological issues \u2014 McClintock\u2019s synchronisation study used small samples and self-reported cycle data. Confounding variables (stress, diet, exercise) were not fully controlled.',
      'Placebo effect in SAD treatment \u2014 Eastman et al. found a 30% placebo rate, questioning whether phototherapy works through its specific mechanism or through expectation effects.',
      'Limited generalisability \u2014 Dement & Kleitman studied only 9 adults. Schank (2004) questioned the evolutionary value of menstrual synchrony, arguing avoidance of synchrony might be more adaptive.',
    ],
    essay: [
      { label: 'AO1 Infradian', point: 'Define infradian rhythms (>24 hours). Describe the menstrual cycle (oestrogen/progesterone) and SAD (melatonin/serotonin link, circannual pattern).' },
      { label: 'AO1 Ultradian', point: 'Define ultradian rhythms (<24 hours). Describe the 5 sleep stages (alpha/theta/delta/REM waves, ~90-minute cycle) and BRAC.' },
      { label: 'AO1 Research', point: 'Describe Stern & McClintock (1998): pheromone study, 68% synchronisation. Dement & Kleitman (1957): REM correlated with dreaming in sleep lab.' },
      { label: 'AO3 Strength', point: 'Dement & Kleitman\u2019s use of EEG provides objective, replicable evidence. Phototherapy for SAD has practical treatment value (60% effective).' },
      { label: 'AO3 Limitation', point: 'Small samples throughout (9 in D&K, 29 in McClintock). SAD phototherapy has 30% placebo effect (Eastman et al.). Synchrony not replicated (Trevathan et al.).' },
      { label: 'AO3 Conclusion', point: 'Both infradian and ultradian rhythms are well-documented with practical applications, but methodological limitations (small samples, poor control, placebo effects) warrant caution.' },
    ],
  },

  // ── LESSON 9: Endogenous Pacemakers & Exogenous Zeitgebers ──
  {
    id: 9,
    title: 'Endogenous Pacemakers & Exogenous Zeitgebers',
    short: 'Lesson 9',
    theme: themes[9],
    doNow: doNowSets[8],
    inputA: [
      'Endogenous pacemakers are internal body clocks. The suprachiasmatic nucleus (SCN) \u2014 a tiny bundle of nerve cells in the hypothalamus \u2014 is the primary pacemaker for circadian rhythms. It receives light information directly from the optic chiasm even when eyes are closed.',
      'DeCoursey et al. (2000): destroyed SCN connections in chipmunks, then returned them to the wild. Their sleep/wake cycle disappeared and by the end of the 80-day study, a significant proportion had been killed by predators (awake and vulnerable when they should have been asleep).',
      'Ralph et al. (1990): bred mutant hamsters with a 20-hour sleep/wake cycle. When SCN cells from mutant foetal tissue were transplanted into normal hamsters, the normal hamsters\u2019 cycles defaulted to 20 hours. This confirms the SCN\u2019s role as the master clock.',
      'The pineal gland (behind the hypothalamus) receives information from the SCN and produces melatonin during the night \u2014 a hormone that induces sleep. Melatonin production is inhibited by light during the day.',
    ],
    inputB: [
      'Exogenous zeitgebers are external cues that entrain (reset) our biological rhythms. Light is the most important zeitgeber \u2014 it resets the SCN and affects hormone secretion and blood circulation.',
      'Campbell & Murphy (1998): shone a light pad on the back of participants\u2019 knees while they slept, producing a shift in the sleep/wake cycle of up to 3 hours \u2014 suggesting light is detected by body receptor sites, not just eyes. (Note: findings have not been replicated.)',
      'Social cues: infant sleep/wake cycles are initially random but become entrained by ~16 weeks through parent-imposed schedules (mealtimes, bedtimes). Adapting to local schedules is also effective for overcoming jet lag.',
      'Peripheral oscillators: Damiola et al. (2000) showed changing feeding patterns in mice altered liver cell circadian rhythms by up to 12 hours while leaving the SCN unaffected \u2014 suggesting multiple body clocks can act independently of the master clock.',
    ],
    check: [
      { id: 1, question: 'Scenario: Chipmunks with destroyed SCN connections are released into the wild. Many are killed by predators within weeks. What does this demonstrate about the SCN?', options: ['The SCN controls vision', 'The SCN maintains the circadian sleep/wake cycle \u2014 without it, animals are awake at dangerous times', 'Chipmunks cannot survive in the wild', 'The SCN controls digestion'], correct: 1, feedback: 'DeCoursey et al. (2000) showed that without a functioning SCN, the sleep/wake cycle disappears. The chipmunks were awake and vulnerable when they should have been asleep, leading to increased predation.' },
      { id: 2, question: 'Scenario: A hamster with a normal 24-hour cycle receives SCN cells from a mutant hamster with a 20-hour cycle. The recipient\u2019s cycle changes to 20 hours. What does this confirm?', options: ['Melatonin alone controls rhythms', 'The SCN is the master circadian pacemaker', 'Exogenous zeitgebers override all pacemakers', 'Hamsters and humans have identical brains'], correct: 1, feedback: 'Ralph et al. (1990) confirmed the SCN\u2019s role as the master pacemaker \u2014 transplanting mutant SCN tissue transferred the donor\u2019s circadian rhythm to the recipient.' },
      { id: 3, question: 'Scenario: A blind man has a circadian rhythm of 24.9 hours that cannot be adjusted despite social cues (regular mealtimes, schedules). What does this suggest about exogenous zeitgebers?', options: ['Social cues are always more powerful than pacemakers', 'Exogenous zeitgebers may have little bearing on the internal rhythm in some cases', 'Blindness prevents all circadian rhythms', 'The man has no endogenous pacemaker'], correct: 1, feedback: 'Miles et al. (1977) reported a blind man whose 24.9-hour rhythm could not be adjusted by social cues, suggesting that exogenous zeitgebers are sometimes insufficient to override the endogenous clock.' },
      { id: 4, question: 'Match: The hormone produced by the pineal gland that induces sleep and is inhibited by light is:', options: ['Adrenaline', 'Serotonin', 'Thyroxine', 'Melatonin'], correct: 3, feedback: 'Melatonin is produced by the pineal gland during darkness and induces sleep. Its production is inhibited by daylight, helping to maintain the sleep/wake cycle.' },
      { id: 5, question: 'Match: Damiola et al. (2000) demonstrated that changing feeding patterns altered circadian rhythms in which body cells independently of the SCN?', options: ['Brain cells', 'Lung cells', 'Liver cells', 'Skin cells'], correct: 2, feedback: 'Damiola et al. found that altering feeding patterns in mice shifted liver cell rhythms by up to 12 hours while the SCN remained unaffected, revealing independent peripheral oscillators.' },
    ],
    applicationTask: {
      title: 'Pacemakers & Zeitgebers \u2014 Jet Lag Advice',
      scenario: 'A traveller is flying from London to Tokyo (9 hours ahead). They want to minimise jet lag. Using your knowledge of endogenous pacemakers and exogenous zeitgebers, advise them on how to adjust their sleep/wake cycle.',
      prompts: [
        'Explain the role of the SCN and melatonin in maintaining the normal sleep/wake cycle.',
        'Describe how exogenous zeitgebers (light, social cues) can help entrain the circadian rhythm to a new time zone.',
        'Use research evidence (Siffre, Campbell & Murphy, social cue research) to support your advice.',
        'Evaluate the effectiveness of zeitgeber-based strategies, considering individual differences and the interactionist perspective.',
      ],
      rubric: [
        { criteria: 'AO1 Pacemaker Knowledge', descriptor: 'Accurate explanation of the SCN, melatonin, and their role in the sleep/wake cycle.' },
        { criteria: 'Zeitgeber Application', descriptor: 'Clear advice linking light exposure and social cues to circadian entrainment.' },
        { criteria: 'Evidence Support', descriptor: 'Named research used to justify advice (Siffre, Campbell & Murphy, Miles et al.).' },
        { criteria: 'AO3 Evaluation', descriptor: 'Acknowledges individual differences and that pacemakers and zeitgebers interact \u2014 neither alone fully explains the rhythm.' },
      ],
    },
    evidence: [
      { study: 'DeCoursey et al. (2000) \u2014 SCN Lesion Study', finding: 'Destroyed SCN connections in chipmunks who were returned to their natural habitat. The sleep/wake cycle disappeared, and a significant proportion were killed by predators during the 80-day study.', eval: 'Powerful demonstration of the SCN\u2019s role in maintaining the circadian rhythm. However, it raises serious ethical concerns about animal welfare \u2014 the chipmunks were exposed to considerable harm and risk.' },
      { study: 'Ralph et al. (1990) \u2014 SCN Transplant', finding: 'Transplanted SCN cells from mutant hamsters (20-hour cycle) into normal hamsters, whose cycles then defaulted to 20 hours. This confirms the SCN as the biological clock that determines circadian rhythm length.', eval: 'Provides compelling evidence that the SCN is the master pacemaker. However, animal studies may not generalise directly to human circadian regulation, which involves more complex social and environmental interactions.' },
      { study: 'Campbell & Murphy (1998) \u2014 Light on Knees', finding: 'Shone a light pad on the back of participants\u2019 knees while asleep, producing a deviation in the sleep/wake cycle of up to 3 hours, suggesting light may be detected by body receptor sites beyond the eyes.', eval: 'Intriguing finding that challenges the assumption that only the eyes detect light for circadian purposes. However, the study has NOT been replicated, and critics suggest limited light exposure to the eyes may have confounded results.' },
    ],
    strengths: [
      'Strong animal evidence \u2014 DeCoursey et al. and Ralph et al. provide compelling demonstrations of the SCN\u2019s role as the master circadian pacemaker, with convergent findings across species.',
      'Practical applications \u2014 understanding the interaction of pacemakers and zeitgebers informs jet lag management, shift work scheduling, and treatment for circadian disorders like DSPD (delayed sleep phase disorder).',
      'Interactionist approach \u2014 the research shows that endogenous pacemakers and exogenous zeitgebers interact in maintaining rhythms, providing a more complete and nuanced explanation than either alone.',
    ],
    limits: [
      'Ethical concerns \u2014 the DeCoursey study caused significant harm to animals (chipmunks killed by predators). Whether such findings justify the procedures is debatable.',
      'Generalisation from animal studies \u2014 results from chipmunks and hamsters may not directly apply to human circadian regulation, which involves more complex social and environmental factors.',
      'Zeitgeber influence may be overstated \u2014 Miles et al. (1977) reported a blind man whose rhythm could not be adjusted by social cues. Arctic residents show normal sleep despite continuous summer light. Some individuals\u2019 clocks resist external entrainment.',
    ],
    essay: [
      { label: 'AO1 Pacemakers', point: 'Define endogenous pacemakers. Describe the SCN (hypothalamus, receives light via optic chiasm) and pineal gland (produces melatonin at night, inhibited by light).' },
      { label: 'AO1 Zeitgebers', point: 'Define exogenous zeitgebers. Describe the role of light (key zeitgeber), social cues (infant entrainment by ~16 weeks), and peripheral oscillators (Damiola et al. 2000 \u2014 liver cells).' },
      { label: 'AO1 Animal Studies', point: 'Describe DeCoursey et al. (2000): SCN removal \u2192 sleep/wake cycle lost \u2192 chipmunks killed. Ralph et al. (1990): SCN transplant transferred 20-hour rhythm to normal hamsters.' },
      { label: 'AO3 Strength', point: 'Converging animal evidence for the SCN as master clock. Practical applications for jet lag, shift work, and circadian disorders. Interactionist approach provides a nuanced understanding.' },
      { label: 'AO3 Limitation', point: 'Ethical concerns with animal studies (DeCoursey). Limited generalisability from animals to humans. Zeitgeber influence has limits (Miles et al.\u2019s blind man, Arctic studies).' },
      { label: 'AO3 Conclusion', point: 'Pacemakers and zeitgebers interact to regulate biological rhythms. Neither alone fully explains the sleep/wake cycle. An interactionist approach is most appropriate.' },
    ],
  },
];

function shuffleArray<T>(arr: T[]) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function Slide({ children, isPresentation, theme }: { children: ReactNode; isPresentation: boolean; theme: Theme }) {
  return (
    <div className={`min-h-full p-${isPresentation ? '10' : '6'} bg-gradient-to-br ${theme.gradient} via-slate-950 to-slate-950 relative overflow-hidden`}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-grid-dots pointer-events-none" />
      <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-60" />
      <div className="max-w-5xl mx-auto relative z-10">{children}</div>
    </div>
  );
}

function PhaseHeader({ phase, title, isPresentation, theme }: { phase: string; title: string; isPresentation: boolean; theme: Theme }) {
  return (
    <div className="mb-5">
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs uppercase tracking-widest border glass-panel ${theme.accentText} ${theme.accentBorder} animate-shimmer`}>
        {theme.icon}
        <span className="font-semibold">{phase}</span>
      </div>
      <h2 className={`${isPresentation ? 'text-4xl' : 'text-3xl'} font-bold text-white mt-3 tracking-tight`}>{title}</h2>
    </div>
  );
}

function DoNowQuiz({ questions, theme, isPresentation }: { questions: DoNowQuestion[]; theme: Theme; isPresentation: boolean }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0);
  const allAnswered = Object.keys(answers).length >= questions.length;

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-2 h-full content-start transition-all ${isPresentation ? 'gap-12' : 'gap-6'}`}>
      {/* LEFT COLUMN: Instructions & Buttons */}
      <div className="space-y-4">
        {/* Task description box */}
        <div className={`glass-panel rounded-xl border ${theme.accentBorder} ${isPresentation ? 'p-10' : 'p-5'} relative overflow-hidden`}>
          <div className="absolute inset-0 bg-gradient-to-br from-current/5 to-transparent pointer-events-none" />
          <h3 className={`font-bold text-white mb-2 relative ${isPresentation ? 'text-4xl' : 'text-lg'}`}>Task: Activation &amp; Retrieval</h3>
          <p className={`text-slate-300 relative ${isPresentation ? 'text-2xl' : 'text-sm'}`}>
            Answer the following questions based on your prior knowledge to activate relevant schemas for this lesson.
          </p>
        </div>

        {/* Action buttons */}
        <div className={`flex flex-col ${isPresentation ? 'gap-6' : 'gap-3'}`}>
          {!showResults ? (
            <>
              <button
                onClick={() => setShowResults(true)}
                disabled={!allAnswered}
                className={`${theme.accentButton} disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold w-full transition-all shadow-lg ${isPresentation ? 'px-12 py-8 text-3xl' : 'px-8 py-3'}`}
              >
                Submit Answers
              </button>
              <button
                onClick={() => setShowResults(true)}
                className={`bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 rounded-xl font-semibold w-full transition-all ${isPresentation ? 'px-12 py-6 text-2xl' : 'px-8 py-2 text-sm'}`}
              >
                Reveal All Answers
              </button>
            </>
          ) : (
            <div className={`bg-green-900/20 border border-green-500/50 rounded-xl w-full text-center animate-popIn ${isPresentation ? 'p-10' : 'p-4'}`}>
              <span className={`font-bold text-green-400 block mb-1 ${isPresentation ? 'text-6xl mb-4' : 'text-2xl'}`}>Score: {score} / {questions.length}</span>
              <span className={`text-slate-400 ${isPresentation ? 'text-2xl' : 'text-xs'}`}>Check corrections on the right.</span>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Scrollable Questions */}
      <div className={`space-y-2 overflow-y-auto ${isPresentation ? 'pr-4' : 'pr-2'}`} style={{ maxHeight: '65vh' }}>
        {questions.map((q) => (
          <div key={q.id} className={`bg-slate-900 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors ${isPresentation ? 'p-6 mb-4' : 'p-3'}`}>
            <h4 className={`font-semibold text-slate-200 mb-2 ${isPresentation ? 'text-2xl mb-4' : 'text-xs'}`}>
              <span className={`${theme.accentText} mr-2 font-mono`}>Q{q.id}</span>{q.question}
            </h4>
            {isPresentation ? (
              /* PRESENTATION MODE: show correct answer only after reveal */
              <div className="min-h-[40px]">
                {showResults && (
                  <div className="text-green-400 font-bold text-3xl animate-fadeIn mt-2 flex items-center gap-2">
                    <CheckCircle2 size={32} /> {q.options[q.correct]}
                  </div>
                )}
              </div>
            ) : (
              /* EDIT MODE: show clickable option buttons */
              <div className="grid grid-cols-1 gap-1.5">
                {q.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => !showResults && setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                    className={`text-left rounded-lg transition-all px-3 py-1.5 text-xs border font-mono w-full ${
                      showResults
                        ? idx === q.correct
                          ? 'bg-green-900/40 border-green-500 text-green-100'
                          : answers[q.id] === idx
                            ? 'bg-red-900/40 border-red-500 text-red-100'
                            : 'bg-slate-800/50 border-transparent text-slate-500 opacity-50'
                        : answers[q.id] === idx
                          ? `${theme.accentBg} ${theme.accentBorder} text-white`
                          : 'bg-slate-800 border-transparent hover:bg-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function KnowledgeCheck({ questions, theme, isPresentation }: { questions: CheckQuestion[]; theme: Theme; isPresentation: boolean }) {
  const items = useMemo(
    () => questions.map((q) => {
      const decorated = q.options.map((opt, idx) => ({ opt, idx }));
      const shuffled = shuffleArray(decorated);
      return {
        ...q,
        options: shuffled.map((x) => x.opt),
        correct: shuffled.findIndex((x) => x.idx === q.correct),
      };
    }),
    [questions],
  );

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [currentCard, setCurrentCard] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const totalAnswered = Object.keys(answers).length;
  const score = items.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0);

  const resetCheck = () => {
    setAnswers({});
    setSubmitted(false);
    setCurrentCard(0);
    setShowFeedback(false);
  };

  /* ── PRESENTATION MODE: Single card at a time ── */
  if (isPresentation) {
    const q = items[currentCard];
    const userAnswer = answers[q.id];
    const isCorrect = userAnswer === q.correct;
    const progress = ((currentCard + 1) / items.length) * 100;
    const answered = userAnswer !== undefined;

    const handleAnswer = (idx: number) => {
      if (showFeedback) return;
      setAnswers((prev) => ({ ...prev, [q.id]: idx }));
      setShowFeedback(true);
    };

    const handleNext = () => {
      if (currentCard < items.length - 1) {
        setCurrentCard((c) => c + 1);
        setShowFeedback(false);
      } else {
        setSubmitted(true);
      }
    };

    const handlePrev = () => {
      if (currentCard > 0) {
        setCurrentCard((c) => c - 1);
        setShowFeedback(false);
      }
    };

    // Final score card
    if (submitted) {
      return (
        <div className="flex flex-col items-center justify-center gap-8 animate-fadeIn">
          <div className={`rounded-2xl border ${theme.accentBorder} bg-gradient-to-br ${theme.gradient} via-slate-900/80 to-slate-900/80 p-12 text-center max-w-xl w-full`}>
            <p className="text-slate-400 text-xl uppercase tracking-widest mb-2">Knowledge Check Complete</p>
            <p className={`text-7xl font-extrabold ${theme.accentText} mb-4`}>{score} / {items.length}</p>
            <p className="text-slate-300 text-2xl mb-6">
              {score === items.length ? 'Perfect score! 🎉' : score >= items.length - 1 ? 'Great work!' : 'Keep practising!'}
            </p>
            <button onClick={resetCheck} className={`${theme.accentButton} text-white font-bold rounded-xl px-10 py-4 text-xl transition-all shadow-lg`}>Try Again</button>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-2xl mx-auto">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="h-2.5 bg-slate-700 rounded-full overflow-hidden">
            <div className={`h-full ${theme.accentButton.split(' ')[0]} transition-all duration-300 rounded-full`} style={{ width: `${progress}%` }} />
          </div>
          <p className="text-slate-400 mt-2 text-center text-xl">Question {currentCard + 1} of {items.length}</p>
        </div>

        {/* Question card */}
        <div className={`rounded-2xl border ${theme.accentBorder} bg-gradient-to-br ${theme.gradient} via-slate-900/80 to-slate-900/80 p-10 shadow-xl animate-expandIn`} key={currentCard}>
          <h3 className="text-white font-bold text-3xl mb-8 leading-snug">
            <span className={`${theme.accentText} mr-3 font-mono`}>Q{q.id}</span>{q.question}
          </h3>

          {/* Large answer buttons */}
          <div className="space-y-4 mb-8">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left p-5 rounded-xl border-2 transition-all text-xl font-semibold ${
                  showFeedback
                    ? idx === q.correct
                      ? 'border-green-500 bg-green-900/30 text-green-200'
                      : userAnswer === idx
                        ? 'border-red-500 bg-red-900/30 text-red-200'
                        : 'border-slate-700/40 bg-slate-800/30 text-slate-500 opacity-50'
                    : userAnswer === idx
                      ? `${theme.accentBorder} ${theme.accentBg} text-white`
                      : 'border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-500 hover:bg-slate-700/50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {showFeedback && answered && (
            <div className={`flex items-start gap-4 p-5 rounded-xl mb-6 animate-fadeIn ${
              isCorrect ? 'bg-green-900/20 border border-green-500/50' : 'bg-red-900/20 border border-red-500/50'
            }`}>
              {isCorrect ? <CheckCircle2 className="text-green-400 shrink-0 mt-0.5" size={28} /> : <XCircle className="text-red-400 shrink-0 mt-0.5" size={28} />}
              <div>
                <p className={`font-bold text-xl mb-1 ${isCorrect ? 'text-green-300' : 'text-red-300'}`}>
                  {isCorrect ? 'Correct!' : `Incorrect — answer: ${q.options[q.correct]}`}
                </p>
                <p className="text-slate-300 text-lg leading-relaxed">{q.feedback}</p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <button
              onClick={handlePrev}
              disabled={currentCard === 0}
              className="px-6 py-3 rounded-xl border border-slate-600 text-slate-300 font-semibold text-lg disabled:opacity-40 disabled:cursor-not-allowed hover:border-slate-500 transition-all"
            >
              ← Previous
            </button>
            {showFeedback ? (
              <button
                onClick={handleNext}
                className={`${theme.accentButton} text-white font-bold rounded-xl px-8 py-3 text-lg transition-all shadow-lg`}
              >
                {currentCard < items.length - 1 ? 'Next →' : 'See Results'}
              </button>
            ) : (
              <div className="px-6 py-3 text-slate-500 text-lg">Select an answer</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ── EDIT MODE: All questions visible ── */
  return (
    <div className="space-y-4">
      {items.map((q) => {
        const answered = answers[q.id] !== undefined;
        const ok = answers[q.id] === q.correct;
        return (
          <div key={q.id} className={`rounded-xl p-4 border bg-slate-900/60 ${theme.accentBorder}`}>
            <p className="text-sm text-white font-medium mb-2">{q.id}. {q.question}</p>
            <div className="grid gap-2">
              {q.options.map((opt, idx) => (
                <button
                  key={opt}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`text-left px-3 py-2 rounded-lg border text-sm transition ${answers[q.id] === idx ? `${theme.accentBg} ${theme.accentBorder}` : 'border-slate-700 hover:border-slate-500'} text-slate-200`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {submitted && answered && (
              <p className={`mt-2 text-xs ${ok ? 'text-green-300' : 'text-red-300'}`}>
                {ok ? <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" /> : <XCircle className="w-3.5 h-3.5 inline mr-1" />}
                {ok ? 'Correct.' : `Not quite. Correct answer: ${q.options[q.correct]}.`} {q.feedback}
              </p>
            )}
          </div>
        );
      })}

      <div className="rounded-xl p-4 border bg-slate-900/60 border-slate-700 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-300">
          {submitted ? (
            <span>
              Score: <strong className={theme.accentText}>{score}/{items.length}</strong>
            </span>
          ) : (
            <span>Answered: <strong className={theme.accentText}>{totalAnswered}/{items.length}</strong></span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={resetCheck}
            className="px-3 py-1.5 rounded-lg text-xs bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            Reset
          </button>
          <button
            onClick={() => setSubmitted(true)}
            disabled={submitted || totalAnswered !== items.length}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white disabled:bg-slate-700 disabled:text-slate-500 ${theme.accentButton}`}
          >
            Submit Check
          </button>
        </div>
      </div>
    </div>
  );
}

function ApplicationTaskWithRubric({ lesson, theme, isPresentation }: { lesson: Lesson; theme: Theme; isPresentation: boolean }) {
  const [revealed, setRevealed] = useState(false);
  const [selfMark, setSelfMark] = useState<Record<string, 'secure' | 'developing' | 'not-yet'>>({});
  const [currentRubricCard, setCurrentRubricCard] = useState(0);
  const [currentPromptCard, setCurrentPromptCard] = useState(0);

  const secureCount = Object.values(selfMark).filter((v) => v === 'secure').length;
  const rubric = lesson.applicationTask.rubric;
  const prompts = lesson.applicationTask.prompts;

  // Presentation mode: card-based layout
  if (isPresentation) {
    return (
      <div className="space-y-5">
        <div className={`rounded-xl p-7 border bg-slate-900/60 ${theme.accentBorder}`}>
          <h3 className={`text-2xl font-semibold ${theme.accentText}`}>{lesson.applicationTask.title}</h3>
          <p className="text-slate-300 text-lg mt-3 leading-relaxed">{lesson.applicationTask.scenario}</p>
        </div>

        {/* Prompts: one-at-a-time card */}
        <div className={`rounded-xl p-6 border bg-slate-900/60 ${theme.accentBorder}`}>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm uppercase tracking-wider text-slate-400">Prompt {currentPromptCard + 1} of {prompts.length}</p>
            <div className="flex gap-1.5">{prompts.map((_, i) => <div key={i} className={`w-8 h-2 rounded-full ${i === currentPromptCard ? theme.accentButton.split(' ')[0] : i < currentPromptCard ? 'bg-green-500' : 'bg-slate-700'}`} />)}</div>
          </div>
          <p className="text-white text-xl leading-relaxed">{prompts[currentPromptCard]}</p>
          <div className="flex justify-between mt-5">
            <button onClick={() => setCurrentPromptCard(p => Math.max(0, p - 1))} disabled={currentPromptCard === 0}
              className="px-5 py-2.5 rounded-xl border border-slate-600 text-slate-300 font-semibold text-base disabled:opacity-40 disabled:cursor-not-allowed">← Prev</button>
            <button onClick={() => setCurrentPromptCard(p => Math.min(prompts.length - 1, p + 1))} disabled={currentPromptCard === prompts.length - 1}
              className={`${theme.accentButton} text-white font-bold rounded-xl px-6 py-2.5 text-base disabled:opacity-40 disabled:cursor-not-allowed`}>Next →</button>
          </div>
        </div>

        {/* Rubric reveal */}
        <div className={`rounded-xl p-5 border border-slate-700 bg-slate-900/60`}>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className="text-lg text-slate-300">Reveal rubric and self-assess against each criterion.</p>
            <button onClick={() => setRevealed((v) => !v)} className={`px-5 py-2.5 rounded-lg text-sm font-semibold text-white ${theme.accentButton}`}>
              {revealed ? 'Hide Rubric' : 'Reveal Rubric'}
            </button>
          </div>
        </div>

        {revealed && (
          <div className="space-y-4">
            {/* Progress bar */}
            <div className="flex items-center gap-2">
              <p className="text-sm text-slate-400">Criterion {currentRubricCard + 1} of {rubric.length}</p>
              <div className="flex-1 flex gap-1.5">{rubric.map((_, i) => <div key={i} className={`flex-1 h-2.5 rounded-full ${i === currentRubricCard ? theme.accentButton.split(' ')[0] : i < currentRubricCard ? 'bg-green-500' : 'bg-slate-700'}`} />)}</div>
            </div>

            {/* Single rubric card */}
            <div className={`rounded-xl p-7 border bg-slate-900/60 ${theme.accentBorder}`}>
              <p className={`text-xl font-semibold ${theme.accentText} mb-3`}>{rubric[currentRubricCard].criteria}</p>
              <p className="text-slate-300 text-lg leading-relaxed">{rubric[currentRubricCard].descriptor}</p>
              <div className="flex gap-3 mt-5 flex-wrap">
                {[
                  { value: 'secure', label: 'Secure', cls: 'bg-green-600/20 text-green-300 border-green-500/30' },
                  { value: 'developing', label: 'Developing', cls: 'bg-amber-600/20 text-amber-300 border-amber-500/30' },
                  { value: 'not-yet', label: 'Not Yet', cls: 'bg-red-600/20 text-red-300 border-red-500/30' },
                ].map((option) => {
                  const active = selfMark[rubric[currentRubricCard].criteria] === option.value;
                  return (
                    <button key={option.value} onClick={() => setSelfMark((prev) => ({ ...prev, [rubric[currentRubricCard].criteria]: option.value as 'secure' | 'developing' | 'not-yet' }))}
                      className={`px-5 py-2.5 rounded-xl text-base border font-semibold ${active ? option.cls : 'border-slate-700 text-slate-400 hover:border-slate-500'}`}>
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button onClick={() => setCurrentRubricCard(c => Math.max(0, c - 1))} disabled={currentRubricCard === 0}
                className="px-5 py-2.5 rounded-xl border border-slate-600 text-slate-300 font-semibold text-base disabled:opacity-40 disabled:cursor-not-allowed">← Prev</button>
              <p className={`text-lg font-semibold ${theme.accentText} self-center`}>{secureCount}/{rubric.length} secure</p>
              <button onClick={() => setCurrentRubricCard(c => Math.min(rubric.length - 1, c + 1))} disabled={currentRubricCard === rubric.length - 1}
                className={`${theme.accentButton} text-white font-bold rounded-xl px-6 py-2.5 text-base disabled:opacity-40 disabled:cursor-not-allowed`}>Next →</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Edit mode: original layout
  return (
    <div className="space-y-4">
      <div className={`rounded-xl p-5 border bg-slate-900/60 ${theme.accentBorder}`}>
        <h3 className={`text-lg font-semibold ${theme.accentText}`}>{lesson.applicationTask.title}</h3>
        <p className="text-slate-300 text-sm mt-2 leading-relaxed">{lesson.applicationTask.scenario}</p>
      </div>

      <div className="grid gap-3">
        {prompts.map((prompt, index) => (
          <div key={prompt} className={`rounded-xl p-4 border bg-slate-900/60 ${theme.accentBorder}`}>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Prompt {index + 1}</p>
            <p className="text-slate-200 text-sm mt-1">{prompt}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl p-4 border border-slate-700 bg-slate-900/60">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm text-slate-300">Reveal rubric and self-assess against each criterion.</p>
          <button onClick={() => setRevealed((v) => !v)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white ${theme.accentButton}`}>
            {revealed ? 'Hide Rubric' : 'Reveal Rubric'}
          </button>
        </div>
      </div>

      {revealed && (
        <div className="grid gap-3">
          {rubric.map((item) => (
            <div key={item.criteria} className={`rounded-xl p-4 border bg-slate-900/60 ${theme.accentBorder}`}>
              <p className={`text-sm font-semibold ${theme.accentText}`}>{item.criteria}</p>
              <p className="text-slate-300 text-sm mt-1">{item.descriptor}</p>
              <div className="flex gap-2 mt-3 flex-wrap">
                {[
                  { value: 'secure', label: 'Secure', cls: 'bg-green-600/20 text-green-300 border-green-500/30' },
                  { value: 'developing', label: 'Developing', cls: 'bg-amber-600/20 text-amber-300 border-amber-500/30' },
                  { value: 'not-yet', label: 'Not Yet', cls: 'bg-red-600/20 text-red-300 border-red-500/30' },
                ].map((option) => {
                  const active = selfMark[item.criteria] === option.value;
                  return (
                    <button
                      key={option.value}
                      onClick={() => setSelfMark((prev) => ({ ...prev, [item.criteria]: option.value as 'secure' | 'developing' | 'not-yet' }))}
                      className={`px-2.5 py-1 rounded-md text-xs border ${active ? option.cls : 'border-slate-700 text-slate-400 hover:border-slate-500'}`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="rounded-xl p-4 border border-slate-700 bg-slate-900/60 flex items-center justify-between">
            <p className="text-sm text-slate-300">Self-assessment progress</p>
            <p className={`text-sm font-semibold ${theme.accentText}`}>{secureCount}/{rubric.length} secure</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ── MATCHING EXERCISE COMPONENT ──

function MatchingExercise({ lessonId, theme, isPresentation }: { lessonId: number; theme: Theme; isPresentation: boolean }) {
  const pairs = matchingData[lessonId] || [];
  const shuffledDefs = useMemo(() => shuffleArray(pairs.map((p) => ({ id: p.id, text: p.definition }))), [pairs]);
  const [selectedTerm, setSelectedTerm] = useState<number | null>(null);
  const [matches, setMatches] = useState<Record<number, number>>({});
  const [incorrect, setIncorrect] = useState<number | null>(null);
  const matched = Object.keys(matches).length;
  const allMatched = matched === pairs.length;

  const handleDefClick = (defId: number) => {
    if (selectedTerm === null) return;
    if (selectedTerm === defId) {
      setMatches((prev) => ({ ...prev, [selectedTerm]: defId }));
      setSelectedTerm(null);
      setIncorrect(null);
    } else {
      setIncorrect(defId);
      setTimeout(() => setIncorrect(null), 800);
    }
  };

  const reset = () => { setSelectedTerm(null); setMatches({}); setIncorrect(null); };

  return (
    <div className={isPresentation ? 'space-y-5' : 'space-y-4'}>
      <p className={`${isPresentation ? 'text-lg' : 'text-sm'} text-slate-400`}>Select a term, then select its matching definition. Correct matches lock in.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className={isPresentation ? 'space-y-3' : 'space-y-2'}>
          <p className={`${isPresentation ? 'text-sm' : 'text-xs'} uppercase tracking-wider font-semibold ${theme.accentText}`}>Terms</p>
          {pairs.map((p) => {
            const isMatched = matches[p.id] !== undefined;
            const isSelected = selectedTerm === p.id;
            return (
              <button key={p.id} onClick={() => !isMatched && setSelectedTerm(p.id)} disabled={isMatched}
                className={`w-full text-left rounded-xl border transition ${isPresentation ? 'px-6 py-4 text-lg font-medium' : 'px-4 py-3 text-sm'} ${isMatched ? 'border-green-500/40 bg-green-500/10 text-green-300' : isSelected ? `${theme.accentBg} ${theme.accentBorder} ${theme.accentText}` : 'border-slate-700 hover:border-slate-500 text-slate-200'}`}>
                {isMatched && <CheckCircle2 className={`${isPresentation ? 'w-5 h-5' : 'w-3.5 h-3.5'} inline mr-2`} />}{p.term}
              </button>
            );
          })}
        </div>
        <div className={isPresentation ? 'space-y-3' : 'space-y-2'}>
          <p className={`${isPresentation ? 'text-sm' : 'text-xs'} uppercase tracking-wider font-semibold ${theme.accentText}`}>Definitions</p>
          {shuffledDefs.map((d) => {
            const isMatched = Object.values(matches).includes(d.id);
            const isWrong = incorrect === d.id;
            return (
              <button key={d.id} onClick={() => handleDefClick(d.id)} disabled={isMatched || selectedTerm === null}
                className={`w-full text-left rounded-xl border transition ${isPresentation ? 'px-6 py-4 text-lg' : 'px-4 py-3 text-sm'} ${isMatched ? 'border-green-500/40 bg-green-500/10 text-green-300' : isWrong ? 'border-red-500/60 bg-red-500/10 text-red-300 animate-pulse' : selectedTerm ? 'border-slate-600 hover:border-slate-400 text-slate-300 cursor-pointer' : 'border-slate-700 text-slate-400 cursor-not-allowed'}`}>
                {isMatched && <CheckCircle2 className={`${isPresentation ? 'w-5 h-5' : 'w-3.5 h-3.5'} inline mr-2`} />}{d.text}
              </button>
            );
          })}
        </div>
      </div>
      <div className={`glass-panel rounded-xl border border-slate-700 flex items-center justify-between ${isPresentation ? 'p-5' : 'p-4'}`}>
        <p className={`${isPresentation ? 'text-lg' : 'text-sm'} text-slate-300`}>
          {allMatched ? <span className="text-green-300 font-semibold animate-popIn">All matched! Well done.</span> : <span>Matched: <strong className={theme.accentText}>{matched}/{pairs.length}</strong></span>}
        </p>
        {/* Progress mini-bar */}
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            {pairs.map((_, i) => <div key={i} className={`w-2 h-2 rounded-full transition-all ${i < matched ? 'bg-green-500 scale-100' : 'bg-slate-700 scale-75'}`} />)}
          </div>
          <button onClick={reset} className={`rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 ${isPresentation ? 'px-5 py-2.5 text-sm' : 'px-3 py-1.5 text-xs'}`}>Reset</button>
        </div>
      </div>
    </div>
  );
}

// ── SCENARIO ACTIVITY COMPONENT ──

function ScenarioActivity({ lessonId, theme, isPresentation }: { lessonId: number; theme: Theme; isPresentation: boolean }) {
  const steps = scenarioData[lessonId] || [];
  const [currentStep, setCurrentStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const step = steps[currentStep];

  const handleChoice = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (step.choices[idx].correct) setScore((s) => s + 1);
  };
  const nextStep = () => {
    if (currentStep < steps.length - 1) { setCurrentStep((s) => s + 1); setSelected(null); }
    else setFinished(true);
  };
  const reset = () => { setCurrentStep(0); setSelected(null); setScore(0); setFinished(false); };

  if (finished) {
    return (
      <div className="space-y-4">
        <div className={`glass-panel rounded-xl border text-center ${theme.accentBorder} ${isPresentation ? 'p-10' : 'p-6'}`}>
          <p className={`font-bold ${theme.accentText} ${isPresentation ? 'text-5xl' : 'text-2xl'}`}>{score}/{steps.length}</p>
          <p className={`text-slate-300 mt-2 ${isPresentation ? 'text-xl' : 'text-sm'}`}>Scenario decisions correct</p>
          <p className={`text-slate-400 mt-1 ${isPresentation ? 'text-base' : 'text-xs'}`}>{score === steps.length ? 'Perfect application of knowledge!' : 'Review the lesson content and try again.'}</p>
        </div>
        <button onClick={reset} className={`rounded-lg font-semibold text-white ${theme.accentButton} ${isPresentation ? 'px-8 py-3 text-lg' : 'px-4 py-2 text-sm'}`}>Try Again</button>
      </div>
    );
  }
  if (!step) return null;

  return (
    <div className={isPresentation ? 'space-y-5' : 'space-y-4'}>
      {/* Animated timeline — inspired by RoadToRuin */}
      <div className="relative flex items-center justify-between px-6 py-4 bg-slate-900/50 rounded-xl border border-slate-800/60">
        <div className="absolute left-6 right-6 top-1/2 h-0.5 bg-slate-700 -z-0" />
        <div className="absolute left-6 top-1/2 h-0.5 -z-0 transition-all duration-500" style={{ width: `${steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0}%`, background: `linear-gradient(90deg, ${theme.accentText.includes('blue') ? '#3b82f6' : theme.accentText.includes('green') ? '#22c55e' : theme.accentText.includes('purple') ? '#a855f7' : theme.accentText.includes('amber') ? '#f59e0b' : theme.accentText.includes('red') ? '#ef4444' : theme.accentText.includes('cyan') ? '#06b6d4' : theme.accentText.includes('rose') ? '#f43f5e' : theme.accentText.includes('indigo') ? '#6366f1' : '#8b5cf6'}, transparent)` }} />
        {steps.map((_, i) => (
          <div key={i} className="relative z-10">
            <div className={`${isPresentation ? 'w-10 h-10' : 'w-7 h-7'} rounded-full flex items-center justify-center border-2 transition-all duration-300 text-xs font-bold ${i < currentStep ? `${theme.accentButton.split(' ')[0]} border-transparent text-white` : i === currentStep ? `bg-slate-900 ${theme.accentBorder} ${theme.accentText}` : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
              {i < currentStep ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
              {i === currentStep && <div className={`absolute inset-0 rounded-full border-2 ${theme.accentBorder} animate-ping opacity-40`} />}
            </div>
          </div>
        ))}
      </div>
      <div className={`rounded-xl border glass-panel ${theme.accentBorder} ${isPresentation ? 'p-7' : 'p-5'}`}>
        <p className={`uppercase tracking-widest text-slate-400 mb-2 font-mono ${isPresentation ? 'text-sm' : 'text-xs'}`}>Scenario {currentStep + 1} of {steps.length}</p>
        <p className={`text-slate-200 leading-relaxed ${isPresentation ? 'text-xl' : 'text-sm'}`}>{step.situation}</p>
        <p className={`font-semibold mt-3 ${theme.accentText} ${isPresentation ? 'text-xl' : 'text-sm'}`}>{step.question}</p>
      </div>
      <div className={isPresentation ? 'grid gap-3' : 'grid gap-2'}>
        {step.choices.map((choice, idx) => {
          const isSelected = selected === idx;
          const showResult = selected !== null;
          return (
            <button key={choice.label} onClick={() => handleChoice(idx)} disabled={showResult}
              className={`text-left rounded-xl border transition ${isPresentation ? 'px-6 py-4 text-lg' : 'px-4 py-3 text-sm'} ${showResult ? (choice.correct ? 'border-green-500/40 bg-green-500/10 text-green-300' : isSelected ? 'border-red-500/40 bg-red-500/10 text-red-300' : 'border-slate-800 text-slate-500') : 'border-slate-700 hover:border-slate-500 text-slate-200'}`}>
              {choice.label}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className={`rounded-xl border bg-slate-900/60 ${step.choices[selected].correct ? 'border-green-500/30' : 'border-red-500/30'} ${isPresentation ? 'p-6' : 'p-4'}`}>
          <p className={`${isPresentation ? 'text-lg' : 'text-sm'} ${step.choices[selected].correct ? 'text-green-300' : 'text-red-300'}`}>
            {step.choices[selected].correct ? <CheckCircle2 className={`${isPresentation ? 'w-5 h-5' : 'w-3.5 h-3.5'} inline mr-1`} /> : <XCircle className={`${isPresentation ? 'w-5 h-5' : 'w-3.5 h-3.5'} inline mr-1`} />}
            {step.choices[selected].feedback}
          </p>
          <button onClick={nextStep} className={`mt-3 rounded-lg font-semibold text-white ${theme.accentButton} ${isPresentation ? 'px-6 py-2.5 text-base' : 'px-4 py-1.5 text-xs'}`}>
            {currentStep < steps.length - 1 ? 'Next Scenario \u2192' : 'See Results'}
          </button>
        </div>
      )}
    </div>
  );
}

// ── EXAM QUESTIONS WITH RUBRIC COMPONENT ──

function ExamQuestionsWithRubric({ lesson, theme, isPresentation }: { lesson: Lesson; theme: Theme; isPresentation: boolean }) {
  const exam = examQuestions[lesson.id];
  const [revealed, setRevealed] = useState(false);
  const [selfMark, setSelfMark] = useState<string | null>(null);
  const [currentEssayCard, setCurrentEssayCard] = useState(0);
  const markBands = [
    { band: 'Top Band (13\u201316)', descriptor: 'Thorough AO1 knowledge with accurate, detailed description. Effective AO3 evaluation well-developed with research evidence. Clear, coherent, and well-organised.' },
    { band: 'Mid Band (9\u201312)', descriptor: 'Reasonable AO1 knowledge that is mostly accurate. Reasonable AO3 evaluation with some elaboration. Generally clear with some lapses.' },
    { band: 'Lower Band (5\u20138)', descriptor: 'Limited AO1 knowledge with some inaccuracies. Basic AO3 evaluation with minimal elaboration. Lacks clarity in places.' },
    { band: 'Bottom Band (1\u20134)', descriptor: 'Very limited or inaccurate AO1. Little or no AO3 evaluation. Poorly organised and lacks coherence.' },
  ];

  const essayPoints = lesson.essay;
  // In presentation mode: essay points shown as card navigation, then mark bands page
  const totalCards = essayPoints.length + 1; // +1 for mark bands card
  const isOnMarkBands = currentEssayCard >= essayPoints.length;

  // Presentation mode: card-based essay plan + mark bands
  if (isPresentation) {
    return (
      <div className="space-y-5">
        {/* Question card */}
        <div className={`rounded-xl p-7 border bg-slate-900/60 ${theme.accentBorder}`}>
          <div className="flex items-center gap-3 mb-4">
            <span className={`px-3 py-1.5 rounded-md text-sm font-bold border ${theme.accentBg} ${theme.accentText} ${theme.accentBorder}`}>{exam?.marks ?? 16} MARKS</span>
            <span className="text-sm text-slate-400">Extended Writing Practice</span>
          </div>
          <p className="text-white text-2xl font-serif italic leading-relaxed">&ldquo;{exam?.question}&rdquo;</p>
        </div>

        {/* Reveal button */}
        <div className={`rounded-xl p-5 border border-slate-700 bg-slate-900/60`}>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className="text-lg text-slate-300">Plan your answer, then reveal the model plan and self-assess.</p>
            <button onClick={() => { setRevealed((v) => !v); setCurrentEssayCard(0); }} className={`px-5 py-2.5 rounded-lg text-sm font-semibold text-white ${theme.accentButton}`}>
              {revealed ? 'Hide Plan' : 'Reveal Model Plan'}
            </button>
          </div>
        </div>

        {revealed && (
          <div className="space-y-4">
            {/* Progress bar */}
            <div className="flex items-center gap-2">
              <p className="text-sm text-slate-400">{isOnMarkBands ? 'Self-Assessment' : `Point ${currentEssayCard + 1} of ${essayPoints.length}`}</p>
              <div className="flex-1 flex gap-1.5">
                {Array.from({ length: totalCards }).map((_, i) => (
                  <div key={i} className={`flex-1 h-2.5 rounded-full ${i === currentEssayCard ? theme.accentButton.split(' ')[0] : i < currentEssayCard ? 'bg-green-500' : 'bg-slate-700'}`} />
                ))}
              </div>
            </div>

            {/* Current card */}
            {!isOnMarkBands ? (
              <div className={`rounded-xl p-7 border bg-slate-900/60 ${theme.accentBorder} min-h-[200px] flex flex-col justify-center`}>
                <p className={`text-sm uppercase tracking-wider ${theme.accentText} mb-3`}>{essayPoints[currentEssayCard].label}</p>
                <p className="text-white text-xl leading-relaxed">{essayPoints[currentEssayCard].point}</p>
              </div>
            ) : (
              <div className={`rounded-xl p-7 border border-slate-700 bg-slate-900/60`}>
                <p className={`text-xl font-semibold mb-5 ${theme.accentText}`}>Mark Bands — Self-Assessment</p>
                <div className="grid gap-3">
                  {markBands.map((band) => {
                    const active = selfMark === band.band;
                    return (
                      <button key={band.band} onClick={() => setSelfMark(band.band)}
                        className={`text-left px-6 py-4 rounded-xl border text-base transition ${active ? `${theme.accentBg} ${theme.accentBorder}` : 'border-slate-700 hover:border-slate-500'}`}>
                        <p className={`font-semibold text-lg ${active ? theme.accentText : 'text-slate-300'}`}>{band.band}</p>
                        <p className="text-slate-400 text-base mt-1">{band.descriptor}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-4">
              <button onClick={() => setCurrentEssayCard(c => Math.max(0, c - 1))} disabled={currentEssayCard === 0}
                className="px-5 py-2.5 rounded-xl border border-slate-600 text-slate-300 font-semibold text-base disabled:opacity-40 disabled:cursor-not-allowed">← Previous</button>
              <button onClick={() => setCurrentEssayCard(c => Math.min(totalCards - 1, c + 1))} disabled={currentEssayCard === totalCards - 1}
                className={`${theme.accentButton} text-white font-bold rounded-xl px-6 py-2.5 text-base disabled:opacity-40 disabled:cursor-not-allowed`}>
                {currentEssayCard < essayPoints.length - 1 ? 'Next Point →' : currentEssayCard === essayPoints.length - 1 ? 'Mark Bands →' : ''}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Edit mode: original layout
  return (
    <div className="space-y-4">
      <div className={`rounded-xl p-5 border bg-slate-900/60 ${theme.accentBorder}`}>
        <div className="flex items-center gap-3 mb-3">
          <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${theme.accentBg} ${theme.accentText} ${theme.accentBorder}`}>{exam?.marks ?? 16} MARKS</span>
          <span className="text-xs text-slate-400">Extended Writing Practice</span>
        </div>
        <p className="text-white text-base font-serif italic leading-relaxed">&ldquo;{exam?.question}&rdquo;</p>
      </div>

      <div className="rounded-xl p-4 border border-slate-700 bg-slate-900/60">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm text-slate-300">Plan your answer, then reveal the model plan and self-assess.</p>
          <button onClick={() => setRevealed((v) => !v)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white ${theme.accentButton}`}>
            {revealed ? 'Hide Plan' : 'Reveal Model Plan'}
          </button>
        </div>
      </div>

      {revealed && (
        <>
          <div className="grid gap-3">
            {essayPoints.map((p) => (
              <div key={p.label} className={`rounded-xl p-4 border bg-slate-900/60 ${theme.accentBorder}`}>
                <p className={`text-xs uppercase tracking-wider ${theme.accentText}`}>{p.label}</p>
                <p className="text-slate-200 text-sm mt-1">{p.point}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl p-4 border border-slate-700 bg-slate-900/60">
            <p className={`text-sm font-semibold mb-3 ${theme.accentText}`}>Mark Bands \u2014 Self-Assessment</p>
            <div className="grid gap-2">
              {markBands.map((band) => {
                const active = selfMark === band.band;
                return (
                  <button key={band.band} onClick={() => setSelfMark(band.band)}
                    className={`text-left px-4 py-3 rounded-xl border text-sm transition ${active ? `${theme.accentBg} ${theme.accentBorder}` : 'border-slate-700 hover:border-slate-500'}`}>
                    <p className={`font-semibold ${active ? theme.accentText : 'text-slate-300'}`}>{band.band}</p>
                    <p className="text-slate-400 text-xs mt-1">{band.descriptor}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ── INTERACTIVE SIMULATIONS ──

// L1: Stress Response System Simulator — Type 1: SIMULATION — Interact with the body's fight-or-flight system
function FightOrFlightSim({ theme }: { theme: Theme }) {
  const [mode, setMode] = useState<'sympathetic' | 'parasympathetic'>('parasympathetic');
  const [threatLevel, setThreatLevel] = useState(0);
  const [showDetail, setShowDetail] = useState<string | null>(null);
  const [adrenalineWave, setAdrenalineWave] = useState(0);

  useEffect(() => {
    if (mode === 'sympathetic') {
      const t = setInterval(() => setAdrenalineWave(p => (p + 1) % 100), 60);
      return () => clearInterval(t);
    }
    setAdrenalineWave(0);
  }, [mode]);

  useEffect(() => {
    if (threatLevel >= 5) setMode('sympathetic');
    else setMode('parasympathetic');
  }, [threatLevel]);

  const isSym = mode === 'sympathetic';
  const intensity = Math.min(threatLevel / 10, 1);

  const bodyMetrics = [
    { label: 'Heart Rate', icon: '❤️', sym: `${Math.round(70 + intensity * 130)} bpm`, para: '70 bpm', detail: isSym ? 'Adrenaline from the adrenal medulla binds to receptors on the heart, increasing rate and force of contraction to pump blood to skeletal muscles.' : 'Parasympathetic branch via the vagus nerve slows heart rate. This is the resting state — the body conserves energy.' },
    { label: 'Pupils', icon: '👁️', sym: '⬤ Dilated', para: '• Constricted', detail: isSym ? 'Sympathetic activation dilates pupils (mydriasis) to let in maximum light — enhancing visual awareness of threats in the environment.' : 'Parasympathetic branch constricts pupils (miosis) — less light is needed in safe conditions.' },
    { label: 'Breathing', icon: '🫁', sym: `${Math.round(12 + intensity * 28)} /min`, para: '12 /min', detail: isSym ? 'Air passages dilate (bronchodilation) and breathing rate increases to deliver more oxygen to the blood for the muscles. Adrenaline directly causes this.' : 'Breathing is slow and regular. The parasympathetic state promotes efficient, calm respiration at rest.' },
    { label: 'Digestion', icon: '🍽️', sym: '⛔ Inhibited', para: '✅ Active', detail: isSym ? 'Blood is diverted AWAY from the digestive system to the skeletal muscles. This is why stress causes "butterflies in your stomach" — reduced gut activity.' : 'The parasympathetic state is sometimes called "rest and digest". Saliva production increases, stomach acid flows, peristalsis is active.' },
    { label: 'Muscles', icon: '💪', sym: `Tensed (${Math.round(intensity * 100)}%)`, para: 'Relaxed', detail: isSym ? 'Blood loaded with oxygen and glucose is diverted to skeletal muscles. Liver releases glycogen (converted to glucose) to fuel the muscles for fight or flight.' : 'Muscles are relaxed in the parasympathetic state. Blood flows to internal organs rather than skeletal muscles.' },
    { label: 'Sweat', icon: '💧', sym: '💦 Increased', para: 'Normal', detail: isSym ? 'Sweat glands activated by the sympathetic branch to cool the body during exertion. This is why Jim Bob was "shaking, sweating" when he reached the bus.' : 'Sweat production is minimal at rest. The body maintains a comfortable temperature without extra cooling.' },
  ];

  const reset = () => { setThreatLevel(0); setMode('parasympathetic'); setShowDetail(null); };

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-400">⚡ <strong>Stress Response Simulator:</strong> Adjust the threat level to see how the ANS switches between sympathetic and parasympathetic states. Click any metric for textbook detail.</p>

      {/* Threat slider */}
      <div className={`rounded-xl p-4 border bg-slate-900/80 ${theme.accentBorder}`}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs uppercase tracking-wider text-slate-400">Threat Level</span>
          <span className={`text-sm font-bold px-3 py-1 rounded-full ${isSym ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
            {isSym ? '🔴 SYMPATHETIC — Fight or Flight' : '🟢 PARASYMPATHETIC — Rest & Digest'}
          </span>
        </div>
        <input type="range" min="0" max="10" value={threatLevel} onChange={e => setThreatLevel(Number(e.target.value))}
          className="w-full h-3 rounded-full appearance-none cursor-pointer"
          style={{ background: `linear-gradient(to right, #10b981 0%, #f59e0b 50%, #ef4444 100%)` }} />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>😌 Safe</span><span>😰 Uneasy</span><span>😱 DANGER</span>
        </div>
      </div>

      {/* Body diagram with metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {bodyMetrics.map(m => (
          <button key={m.label} onClick={() => setShowDetail(showDetail === m.label ? null : m.label)}
            className={`rounded-xl p-3 border text-left transition-all ${showDetail === m.label ? `${theme.accentBg} ${theme.accentBorder}` : 'border-slate-700 hover:border-slate-500'} ${isSym ? 'bg-red-950/30' : 'bg-slate-900/60'}`}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{m.icon}</span>
              <span className="text-xs font-semibold text-slate-300">{m.label}</span>
            </div>
            <p className={`text-sm font-bold transition-all ${isSym ? 'text-red-300' : 'text-emerald-300'}`}>
              {isSym ? m.sym : m.para}
            </p>
          </button>
        ))}
      </div>

      {/* Adrenaline visual pulse */}
      {isSym && (
        <div className="rounded-xl p-3 border border-red-500/30 bg-red-950/20">
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-semibold text-amber-300">Adrenaline Surge</span>
          </div>
          <div className="h-8 rounded-lg bg-slate-900/80 overflow-hidden relative">
            <div className="absolute inset-0 flex items-center px-1">
              {Array.from({ length: 30 }).map((_, i) => {
                const x = ((i / 30) * 100 + adrenalineWave) % 100;
                const h = Math.sin((x / 100) * Math.PI * 4) * intensity * 100;
                return <div key={i} className="flex-1 mx-px rounded-full bg-red-400/80" style={{ height: `${Math.abs(h)}%`, minHeight: '2px', transition: 'height 0.1s' }} />;
              })}
            </div>
          </div>
          <p className="text-xs text-red-300/60 mt-1">Hypothalamus → Sympathetic ANS → Adrenal Medulla → Adrenaline released into bloodstream</p>
        </div>
      )}

      {/* Detail panel */}
      {showDetail && (
        <div className={`rounded-xl p-4 border ${theme.accentBorder} bg-slate-900/60 animate-fadeIn`}>
          <p className={`text-xs font-semibold uppercase tracking-wider ${theme.accentText} mb-1`}>{showDetail}</p>
          <p className="text-sm text-slate-300">{bodyMetrics.find(m => m.label === showDetail)?.detail}</p>
        </div>
      )}

      {/* Pathway summary */}
      <div className={`rounded-xl p-3 border bg-slate-900/60 ${theme.accentBorder}`}>
        <p className="text-xs text-slate-400 mb-2 font-semibold">🔗 Pathway</p>
        <div className="flex items-center gap-1 flex-wrap text-xs">
          {(isSym
            ? ['Stressor detected', '→', 'Hypothalamus', '→', 'Sympathetic ANS', '→', 'Adrenal medulla', '→', 'Adrenaline', '→', 'Physiological arousal']
            : ['Threat passes', '→', 'Hypothalamus', '→', 'Parasympathetic ANS', '→', 'Vagus nerve', '→', 'Acetylcholine', '→', 'Rest & digest']
          ).map((step, i) => (
            <span key={i} className={step === '→' ? 'text-slate-600' : `px-2 py-1 rounded-lg ${isSym ? 'bg-red-500/10 text-red-300' : 'bg-emerald-500/10 text-emerald-300'} font-medium`}>{step}</span>
          ))}
        </div>
      </div>

      <button onClick={reset} className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-slate-300">Reset</button>
    </div>
  );
}

// ═══ L2: Neurons & Synaptic Transmission ═══
function SynapseTransmissionSim({ theme }: { theme: Theme }) {
  const [tab, setTab] = useState<'ap' | 'lockkey'>('ap');
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setTab('ap')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'ap' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>⚡ Action Potential</button>
        <button onClick={() => setTab('lockkey')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'lockkey' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>🔐 Lock &amp; Key</button>
      </div>
      {tab === 'ap' ? <ActionPotentialSim theme={theme} /> : <LockKeySim theme={theme} />}
    </div>
  );
}

/* Action Potential Wave Visualiser */
function ActionPotentialSim({ theme }: { theme: Theme }) {
  const [firing, setFiring] = useState(false);
  const [wavePos, setWavePos] = useState(-1);
  const [showDetail, setShowDetail] = useState<number | null>(null);

  useEffect(() => {
    if (!firing) return;
    const t = setInterval(() => setWavePos(p => { if (p >= 110) { setFiring(false); return -1; } return p + 2; }), 50);
    return () => clearInterval(t);
  }, [firing]);

  const fire = () => { setFiring(true); setWavePos(0); };
  const voltage = wavePos < 0 ? -70 : wavePos < 30 ? -70 + (wavePos / 30) * 110 : wavePos < 50 ? 40 - ((wavePos - 30) / 20) * 120 : wavePos < 70 ? -80 + ((wavePos - 50) / 20) * 10 : -70;

  const segments = [
    { x: 10, label: 'Cell Body', detail: 'The cell body (soma) contains the nucleus. If incoming signals exceed the threshold (−50mV), an action potential is triggered — an all-or-nothing electrical impulse.' },
    { x: 30, label: 'Na⁺ In', detail: 'Voltage-gated sodium channels OPEN → Na⁺ ions rush IN (depolarisation). The membrane potential shoots from −70mV to +40mV in about 1ms.' },
    { x: 55, label: 'K⁺ Out', detail: 'Na⁺ channels close, K⁺ channels OPEN → K⁺ ions rush OUT (repolarisation). The membrane potential drops rapidly, briefly undershooting to −80mV (hyperpolarisation).' },
    { x: 80, label: 'Terminal', detail: 'The action potential arrives at the terminal button. Calcium channels open → synaptic vesicles fuse with the membrane → neurotransmitter is released into the synaptic cleft.' },
  ];

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">⚡ <strong>Action Potential Visualiser:</strong> Fire the neuron to watch depolarisation sweep along the axon. Click segment labels for detail.</p>
      {/* Axon diagram */}
      <div className={`rounded-xl p-4 border bg-slate-950/80 ${theme.accentBorder} relative overflow-hidden`}>
        <svg viewBox="0 0 100 30" className="w-full h-24">
          {/* Axon body */}
          <rect x="5" y="10" width="90" height="10" rx="5" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
          {/* Myelin segments */}
          {[18, 34, 50, 66].map(x => <rect key={x} x={x} y="8" width="10" height="14" rx="3" fill="#475569" opacity="0.4" />)}
          {/* Wave pulse */}
          {wavePos >= 0 && (
            <circle cx={5 + wavePos * 0.9} cy="15" r="4" fill="none" stroke="#fbbf24" strokeWidth="1.5" opacity={0.9}>
              <animate attributeName="r" values="3;6;3" dur="0.3s" repeatCount="indefinite" />
            </circle>
          )}
          {wavePos >= 0 && <rect x={5} y="12" width={Math.min(wavePos * 0.9, 90)} height="6" rx="3" fill="url(#apGrad)" opacity="0.5" />}
          <defs><linearGradient id="apGrad" x1="0" x2="1"><stop offset="0%" stopColor="#fbbf24" stopOpacity="0" /><stop offset="80%" stopColor="#fbbf24" stopOpacity="0.6" /><stop offset="100%" stopColor="#fbbf24" stopOpacity="0" /></linearGradient></defs>
          {/* Labels */}
          {segments.map((s, i) => (
            <g key={i} onClick={() => setShowDetail(showDetail === i ? null : i)} className="cursor-pointer">
              <circle cx={s.x} cy="25" r="2.5" fill={wavePos >= s.x ? '#fbbf24' : '#475569'} />
              <text x={s.x} y="29" textAnchor="middle" className="text-[3px] fill-slate-500 font-bold">{s.label}</text>
            </g>
          ))}
        </svg>
        {/* Voltage readout */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-slate-500 font-mono">Membrane Potential:</span>
          <span className={`text-lg font-mono font-bold ${voltage > 0 ? 'text-amber-400' : voltage < -75 ? 'text-blue-400' : 'text-slate-300'}`}>{Math.round(voltage)}mV</span>
        </div>
        {/* Voltage bar */}
        <div className="h-3 rounded-full bg-slate-800 overflow-hidden mt-1 relative">
          <div className="absolute inset-0 flex items-center"><div className="absolute left-1/2 w-px h-full bg-slate-600" /><span className="absolute left-[calc(50%-8px)] text-[7px] text-slate-600 -top-0.5">0mV</span></div>
          <div className={`h-full rounded-full transition-all duration-100 ${voltage > 0 ? 'bg-amber-500' : voltage < -75 ? 'bg-blue-500' : 'bg-green-500/60'}`} style={{ width: `${((voltage + 90) / 140) * 100}%` }} />
        </div>
      </div>
      {showDetail !== null && (
        <div className={`rounded-xl p-3 border ${theme.accentBorder} bg-slate-900/60 animate-fadeIn`}>
          <p className={`text-xs font-bold ${theme.accentText} mb-1`}>{segments[showDetail].label}</p>
          <p className="text-sm text-slate-300">{segments[showDetail].detail}</p>
        </div>
      )}
      <div className="flex gap-2">
        <button onClick={fire} disabled={firing} className={`${theme.accentButton} text-white font-semibold rounded-lg transition-all disabled:opacity-50 px-5 py-2 text-sm`}>{firing ? 'Firing…' : '⚡ Fire Neuron'}</button>
        <button onClick={() => { setFiring(false); setWavePos(-1); setShowDetail(null); }} className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-slate-300">Reset</button>
      </div>
      {/* Pathway */}
      <div className={`rounded-xl p-3 border border-slate-700 bg-slate-900/40`}>
        <p className="text-xs text-slate-400 mb-1 font-semibold">🔗 Action Potential Sequence</p>
        <div className="flex items-center gap-1 flex-wrap text-xs">
          {['Resting (−70mV)', '→', 'Threshold (−50mV)', '→', 'Depolarisation (+40mV)', '→', 'Repolarisation', '→', 'Hyperpolarisation (−80mV)', '→', 'Resting'].map((s, i) => (
            <span key={i} className={s === '→' ? 'text-slate-600' : `px-2 py-0.5 rounded-lg bg-amber-500/10 text-amber-300 font-medium`}>{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Lock-and-Key Receptor Simulation with Excitation / Inhibition */
function LockKeySim({ theme }: { theme: Theme }) {
  const ntTypes = [
    { id: 'serotonin', label: '🟣 Serotonin', shape: '●', color: 'bg-purple-500', effect: 'inhibitory' as const, detail: 'Serotonin is an INHIBITORY neurotransmitter — it makes the postsynaptic neuron LESS likely to fire. Low serotonin is linked to depression. SSRIs (e.g., Prozac) block reuptake to keep serotonin in the cleft longer.' },
    { id: 'dopamine', label: '🟡 Dopamine', shape: '◆', color: 'bg-yellow-500', effect: 'excitatory' as const, detail: 'Dopamine is EXCITATORY — it makes the postsynaptic neuron MORE likely to fire. Associated with reward, pleasure, and motivation. Excess dopamine is linked to schizophrenia.' },
    { id: 'noradrenaline', label: '🔴 Noradrenaline', shape: '▲', color: 'bg-red-500', effect: 'excitatory' as const, detail: 'Noradrenaline is EXCITATORY and plays a key role in the fight-or-flight response. It increases heart rate, blood pressure, and arousal. Released by the adrenal medulla and sympathetic nervous system.' },
    { id: 'ssri', label: '💊 SSRI Drug', shape: '■', color: 'bg-cyan-500', effect: 'blocker' as const, detail: 'SSRIs (Selective Serotonin Reuptake Inhibitors) are NOT neurotransmitters. They BLOCK the reuptake pump, preventing serotonin from being reabsorbed. This increases serotonin availability in the synaptic cleft.' },
  ];
  const [selected, setSelected] = useState<string | null>(null);
  const [docked, setDocked] = useState<Record<string, boolean>>({});
  const [showFeedback, setShowFeedback] = useState<string | null>(null);
  const [balance, setBalance] = useState(0); // positive = excitatory wins

  const dock = (id: string) => {
    const nt = ntTypes.find(n => n.id === id)!;
    setDocked(prev => ({ ...prev, [id]: true }));
    setShowFeedback(id);
    setSelected(null);
    if (nt.effect === 'excitatory') setBalance(b => b + 1);
    else if (nt.effect === 'inhibitory') setBalance(b => b - 1);
  };

  const reset = () => { setSelected(null); setDocked({}); setShowFeedback(null); setBalance(0); };
  const allDocked = Object.keys(docked).length >= ntTypes.length;

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">🔐 <strong>Lock &amp; Key:</strong> Select a neurotransmitter, then click the receptor to dock it. Watch the excitation/inhibition balance shift.</p>
      {/* NT selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {ntTypes.map(nt => (
          <button key={nt.id} onClick={() => !docked[nt.id] && setSelected(nt.id)} disabled={!!docked[nt.id]}
            className={`rounded-xl p-3 border text-left text-xs transition-all ${docked[nt.id] ? 'border-green-500/30 bg-green-500/5 opacity-60' : selected === nt.id ? `${theme.accentBg} ${theme.accentBorder}` : 'border-slate-700 hover:border-slate-500'}`}>
            <span className="font-semibold text-slate-200">{nt.label}</span>
            <span className={`block text-[10px] mt-0.5 ${nt.effect === 'excitatory' ? 'text-red-400' : nt.effect === 'inhibitory' ? 'text-blue-400' : 'text-cyan-400'}`}>{nt.effect === 'blocker' ? 'Reuptake blocker' : nt.effect}</span>
          </button>
        ))}
      </div>
      {/* Synapse visual */}
      <div className={`rounded-xl p-4 border bg-slate-950/80 ${theme.accentBorder}`}>
        <div className="flex items-center justify-center gap-6">
          {/* Presynaptic */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-16 h-16 rounded-full border-2 border-amber-500/40 bg-amber-500/10 flex items-center justify-center text-amber-300 text-xs font-bold">PRE</div>
            <span className="text-[9px] text-slate-500">Terminal button</span>
          </div>
          {/* Cleft with floating molecules */}
          <div className="relative w-20 h-20 border-l border-r border-dashed border-slate-700 flex items-center justify-center">
            <span className="text-[8px] text-slate-600 absolute -top-4">Synaptic Cleft</span>
            {selected && !docked[selected] && (
              <div className="animate-[float_1.5s_ease-in-out_infinite] text-lg">
                {ntTypes.find(n => n.id === selected)?.shape}
              </div>
            )}
          </div>
          {/* Postsynaptic receptor */}
          <button onClick={() => selected && !docked[selected] && dock(selected)} disabled={!selected}
            className={`w-16 h-16 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${selected ? `${theme.accentBorder} ${theme.accentBg} ${theme.accentText} cursor-pointer hover:scale-110` : 'border-slate-700 bg-slate-900 text-slate-600 cursor-not-allowed'}`}>
            {selected ? '🔓' : '🔒'}
            <span className="sr-only">POST</span>
          </button>
        </div>
        <p className="text-center text-[10px] text-slate-500 mt-2">{selected ? `Click the receptor to dock ${ntTypes.find(n => n.id === selected)?.label}` : 'Select a neurotransmitter above'}</p>
      </div>
      {/* Excitation / Inhibition balance beam */}
      <div className={`rounded-xl p-3 border border-slate-700 bg-slate-900/60`}>
        <p className="text-xs text-slate-400 font-semibold mb-2">⚖️ Excitation vs Inhibition Balance</p>
        <div className="relative h-6 rounded-full bg-slate-800 overflow-hidden">
          <div className="absolute inset-0 flex"><div className="w-1/2 bg-blue-500/10" /><div className="w-1/2 bg-red-500/10" /></div>
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-500 z-10" />
          <div className={`absolute top-0 bottom-0 transition-all duration-500 ${balance > 0 ? 'bg-red-500/40' : balance < 0 ? 'bg-blue-500/40' : ''}`}
            style={{ left: balance >= 0 ? '50%' : `${50 + balance * 15}%`, width: `${Math.abs(balance) * 15}%` }} />
        </div>
        <div className="flex justify-between text-[10px] mt-1"><span className="text-blue-400">← Inhibition</span><span className={`font-bold ${balance > 0 ? 'text-red-400' : balance < 0 ? 'text-blue-400' : 'text-slate-400'}`}>{balance > 0 ? 'FIRE! (threshold exceeded)' : balance < 0 ? 'Suppressed' : 'Resting'}</span><span className="text-red-400">Excitation →</span></div>
      </div>
      {/* Feedback */}
      {showFeedback && (
        <div className={`rounded-xl p-3 border ${theme.accentBorder} bg-slate-900/60 animate-fadeIn`}>
          <p className={`text-xs font-bold ${theme.accentText} mb-1`}>{ntTypes.find(n => n.id === showFeedback)?.label}</p>
          <p className="text-sm text-slate-300">{ntTypes.find(n => n.id === showFeedback)?.detail}</p>
        </div>
      )}
      {allDocked && (
        <div className={`rounded-xl p-3 border border-green-500/30 bg-green-500/5`}>
          <p className="text-sm text-green-300 font-semibold">✓ All neurotransmitters docked!</p>
          <p className="text-xs text-slate-400 mt-1">📚 <strong>Summation:</strong> The combined effect of excitatory and inhibitory signals determines whether the postsynaptic neuron fires. If net excitation exceeds the threshold (−50mV), an action potential is triggered.</p>
        </div>
      )}
      <button onClick={reset} className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-slate-300">Reset</button>
    </div>
  );
}

// ═══ L3: Localisation of Function ═══
function BrainRegionMapper({ theme }: { theme: Theme }) {
  const [tab, setTab] = useState<'circuit' | 'gage'>('circuit');
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setTab('circuit')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'circuit' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>🗣️ Language Circuit</button>
        <button onClick={() => setTab('gage')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'gage' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>🧠 Gage Impact</button>
      </div>
      {tab === 'circuit' ? <LanguageCircuitSim theme={theme} /> : <GageImpactSim theme={theme} />}
    </div>
  );
}

/* Language Circuit Animation */
function LanguageCircuitSim({ theme }: { theme: Theme }) {
  const [activeNode, setActiveNode] = useState(-1);
  const [running, setRunning] = useState(false);
  const nodes = [
    { label: 'Sound Input', x: 5, y: 50, detail: 'Auditory stimulus (e.g., hearing a question) enters via the ears and is processed by the primary auditory cortex in the temporal lobe.' },
    { label: "Wernicke's", x: 25, y: 65, detail: "Wernicke's area (posterior temporal lobe) is responsible for LANGUAGE COMPREHENSION. Damage causes fluent but meaningless speech (Wernicke's aphasia). Discovered by Carl Wernicke (1874)." },
    { label: 'Arcuate Fasciculus', x: 45, y: 35, detail: 'The arcuate fasciculus is a bundle of nerve fibres connecting Wernicke\'s area to Broca\'s area. Damage causes conduction aphasia — the person can understand and produce speech but cannot repeat words.' },
    { label: "Broca's", x: 65, y: 55, detail: "Broca's area (left frontal lobe) is responsible for SPEECH PRODUCTION. Damage causes slow, effortful speech with intact comprehension (Broca's aphasia). Paul Broca (1861) discovered it via patient 'Tan'." },
    { label: 'Motor Cortex', x: 82, y: 40, detail: 'The motor cortex (posterior frontal lobe) sends signals to muscles of the mouth, tongue, and larynx to produce the physical movements of speech.' },
    { label: '🗣️ Speech', x: 95, y: 55, detail: 'The spoken response is produced. This entire circuit processes heard speech in milliseconds, demonstrating the highly localised yet connected nature of brain function.' },
  ];

  useEffect(() => {
    if (!running) return;
    let step = 0;
    setActiveNode(0);
    const t = setInterval(() => { step++; if (step >= nodes.length) { setRunning(false); return; } setActiveNode(step); }, 1200);
    return () => clearInterval(t);
  }, [running]);

  const run = () => { setRunning(true); setActiveNode(0); };

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">🗣️ <strong>Language Circuit:</strong> Watch speech processing flow through the brain. Click any node for detail, or press Play to animate the full pathway.</p>
      <div className={`rounded-xl p-4 border bg-slate-950/80 ${theme.accentBorder} relative`}>
        <svg viewBox="0 0 100 80" className="w-full h-44">
          {/* Connection lines */}
          {nodes.slice(0, -1).map((n, i) => {
            const next = nodes[i + 1];
            return <line key={i} x1={n.x} y1={n.y} x2={next.x} y2={next.y} stroke={i <= activeNode - 1 ? '#fbbf24' : '#334155'} strokeWidth="0.8" strokeDasharray={i <= activeNode - 1 ? 'none' : '2 2'} />;
          })}
          {/* Nodes */}
          {nodes.map((n, i) => (
            <g key={i} onClick={() => { if (!running) setActiveNode(i); }} className="cursor-pointer">
              <circle cx={n.x} cy={n.y} r={i === activeNode ? 5 : 4} fill={i === activeNode ? '#fbbf24' : i < activeNode ? '#22c55e' : '#475569'} opacity={i === activeNode ? 1 : 0.7}>
                {i === activeNode && <animate attributeName="r" values="4;6;4" dur="1s" repeatCount="indefinite" />}
              </circle>
              <text x={n.x} y={n.y - 6} textAnchor="middle" className={`text-[3px] font-bold ${i === activeNode ? 'fill-amber-300' : i < activeNode ? 'fill-green-400' : 'fill-slate-500'}`}>{n.label}</text>
            </g>
          ))}
          {/* Travelling pulse */}
          {running && activeNode >= 0 && activeNode < nodes.length && (
            <circle cx={nodes[activeNode].x} cy={nodes[activeNode].y} r="7" fill="none" stroke="#fbbf24" strokeWidth="1" opacity="0.5">
              <animate attributeName="r" values="5;9;5" dur="0.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.6;0.1;0.6" dur="0.6s" repeatCount="indefinite" />
            </circle>
          )}
        </svg>
      </div>
      {activeNode >= 0 && activeNode < nodes.length && (
        <div className={`rounded-xl p-3 border ${theme.accentBorder} bg-slate-900/60 animate-fadeIn`}>
          <p className={`text-xs font-bold ${theme.accentText} mb-1`}>Stage {activeNode + 1}: {nodes[activeNode].label}</p>
          <p className="text-sm text-slate-300">{nodes[activeNode].detail}</p>
        </div>
      )}
      <div className="flex gap-2">
        <button onClick={run} disabled={running} className={`${theme.accentButton} text-white font-semibold rounded-lg px-5 py-2 text-sm disabled:opacity-50`}>{running ? 'Playing…' : '▶ Play Circuit'}</button>
        <button onClick={() => { setRunning(false); setActiveNode(-1); }} className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-slate-300">Reset</button>
      </div>
    </div>
  );
}

/* Phineas Gage Impact Mapper */
function GageImpactSim({ theme }: { theme: Theme }) {
  const regions = [
    { label: 'Prefrontal Cortex', y: 20, damaged: true, detail: 'SEVERELY DAMAGED: The iron rod destroyed much of Gage\'s left prefrontal cortex. This area is responsible for decision-making, personality, social behaviour, and impulse control. After the accident, Gage became "fitful, irreverent, profane" — his personality changed dramatically while his intellect remained intact.' },
    { label: 'Motor Cortex', y: 35, damaged: false, detail: 'INTACT: The motor cortex (posterior frontal lobe) was not in the rod\'s path. Gage retained voluntary movement and could walk/work normally. This demonstrates that motor and personality functions are localised in DIFFERENT areas.' },
    { label: 'Broca\'s Area', y: 50, damaged: false, detail: 'MOSTLY INTACT: Gage retained his speech production ability, though lateralisation means left hemisphere damage could have affected this. His case demonstrates that personality and language are handled by distinct frontal lobe regions.' },
    { label: 'Temporal Lobe', y: 65, damaged: false, detail: 'INTACT: Auditory processing and Wernicke\'s area were unaffected. Gage could understand language normally, supporting localisation — comprehension and personality are separate functions.' },
  ];
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">🧠 <strong>Gage Impact Mapper:</strong> Click brain regions to see how the iron rod affected (or spared) different functions. This case is foundational evidence for localisation of function.</p>
      <div className={`rounded-xl p-4 border bg-slate-950/80 ${theme.accentBorder}`}>
        <div className="grid grid-cols-[80px_1fr] gap-4 items-center">
          {/* Brain side view */}
          <div className="relative">
            <svg viewBox="0 0 60 80" className="w-full">
              <ellipse cx="30" cy="40" rx="25" ry="35" fill="#1e293b" stroke="#475569" strokeWidth="1" />
              {/* Iron rod path */}
              <line x1="20" y1="70" x2="35" y2="8" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
              <text x="42" y="12" className="text-[5px] fill-red-400 font-bold">Rod</text>
              {/* Region markers */}
              {regions.map((r, i) => (
                <g key={i} onClick={() => setSelected(i)} className="cursor-pointer">
                  <circle cx={i === 0 ? 30 : i === 1 ? 35 : i === 2 ? 22 : 25} cy={r.y} r={selected === i ? 4 : 3} fill={r.damaged ? '#ef4444' : '#22c55e'} opacity={selected === i ? 1 : 0.6}>
                    {selected === i && <animate attributeName="r" values="3;5;3" dur="1s" repeatCount="indefinite" />}
                  </circle>
                </g>
              ))}
            </svg>
          </div>
          {/* Region buttons list */}
          <div className="space-y-2">
            {regions.map((r, i) => (
              <button key={i} onClick={() => setSelected(selected === i ? null : i)} className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition ${selected === i ? `${theme.accentBg} ${theme.accentBorder}` : 'border-slate-700 hover:border-slate-500'}`}>
                <span className={`inline-block w-2 h-2 rounded-full mr-2 ${r.damaged ? 'bg-red-500' : 'bg-green-500'}`} />
                <span className="text-slate-200 font-semibold">{r.label}</span>
                <span className={`ml-2 text-[10px] ${r.damaged ? 'text-red-400' : 'text-green-400'}`}>{r.damaged ? 'DAMAGED' : 'Intact'}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {selected !== null && (
        <div className={`rounded-xl p-3 border ${regions[selected].damaged ? 'border-red-500/30 bg-red-500/5' : 'border-green-500/30 bg-green-500/5'} animate-fadeIn`}>
          <p className={`text-xs font-bold ${regions[selected].damaged ? 'text-red-300' : 'text-green-300'} mb-1`}>{regions[selected].label}</p>
          <p className="text-sm text-slate-300">{regions[selected].detail}</p>
        </div>
      )}
      <div className="rounded-xl p-3 border border-slate-700 bg-slate-900/40 text-xs text-slate-400">
        📚 <strong>Evaluation:</strong> Gage's case (1848) was early evidence for localisation. However, it's a case study (n=1), original medical records are limited, and post-accident descriptions may have been exaggerated. Modern brain scan research (fMRI) provides stronger evidence.
      </div>
    </div>
  );
}

// ═══ L4: Plasticity & Functional Recovery ═══
function PlasticityScanner({ theme }: { theme: Theme }) {
  const [tab, setTab] = useState<'pruning' | 'maguire'>('pruning');
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setTab('pruning')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'pruning' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>✂️ Synaptic Pruning</button>
        <button onClick={() => setTab('maguire')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'maguire' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>🚕 Maguire Scanner</button>
      </div>
      {tab === 'pruning' ? <SynapticPruningSim theme={theme} /> : <MaguireScanSim theme={theme} />}
    </div>
  );
}

/* Synaptic Pruning Time-Lapse */
function SynapticPruningSim({ theme }: { theme: Theme }) {
  const [age, setAge] = useState(0); // 0=birth, 1=2yr, 2=adolescence, 3=adult
  const labels = ['Birth', 'Age 2 (Peak)', 'Adolescence', 'Adult'];
  const synapseCounts = [2500, 15000, 8000, 7500];
  const descriptions = [
    'At birth, neurons have ~2,500 synapses each. Rapid synaptogenesis begins as the brain starts forming connections driven by experience.',
    'By age 2, synapse density PEAKS at ~15,000 per neuron — nearly double the adult level. The brain is maximally plastic, ready to learn any language, skill, or behaviour.',
    'During adolescence, "use it or lose it" kicks in. Unused synaptic connections are eliminated (pruned). Frequently used pathways are strengthened and myelinated.',
    'The adult brain retains ~7,500 synapses per neuron. The network is now EFFICIENT — fewer but stronger, more myelinated connections. This is why learning a second language is harder after puberty.',
  ];

  // Generate random nodes — more at younger ages, pruned at older
  const nodes = useMemo(() => {
    const seed = [
      { x: 20, y: 30 }, { x: 40, y: 20 }, { x: 60, y: 35 }, { x: 80, y: 25 },
      { x: 30, y: 55 }, { x: 50, y: 50 }, { x: 70, y: 60 }, { x: 25, y: 75 },
      { x: 55, y: 70 }, { x: 75, y: 75 }, { x: 15, y: 50 }, { x: 85, y: 50 },
      { x: 35, y: 40 }, { x: 65, y: 45 }, { x: 45, y: 65 }, { x: 90, y: 35 },
    ];
    return seed;
  }, []);

  const visibleCount = [8, 16, 11, 10][age];
  const connectionDensity = [0.3, 0.6, 0.35, 0.3][age];
  const nodeOpacity = [0.5, 0.9, 0.7, 0.8][age];
  const lineThickness = [0.3, 0.4, 0.6, 0.8][age];

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">✂️ <strong>Synaptic Pruning:</strong> Drag the slider to see how synaptic density changes from birth to adulthood. More is not always better — pruning creates efficiency.</p>
      <div className={`rounded-xl p-4 border bg-slate-950/80 ${theme.accentBorder}`}>
        <svg viewBox="0 0 100 80" className="w-full h-44">
          {/* Connections */}
          {nodes.slice(0, visibleCount).map((a, i) =>
            nodes.slice(0, visibleCount).map((b, j) => {
              if (j <= i) return null;
              const dist = Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
              if (dist > 35 || Math.random() > connectionDensity) return null;
              return <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={age >= 2 ? '#22c55e' : '#fbbf24'} strokeWidth={lineThickness} opacity={0.3} />;
            })
          )}
          {/* Nodes */}
          {nodes.slice(0, visibleCount).map((n, i) => (
            <circle key={i} cx={n.x} cy={n.y} r={age === 1 ? 2.5 : 2} fill={age >= 2 ? '#22c55e' : '#fbbf24'} opacity={nodeOpacity}>
              {age === 1 && <animate attributeName="opacity" values="0.6;1;0.6" dur={`${1 + i * 0.2}s`} repeatCount="indefinite" />}
            </circle>
          ))}
        </svg>
        <div className="flex items-center justify-between mt-2">
          <span className={`text-xs font-bold ${theme.accentText}`}>{labels[age]}</span>
          <span className="text-xs text-slate-400 font-mono">~{synapseCounts[age].toLocaleString()} synapses/neuron</span>
        </div>
        <input type="range" min="0" max="3" value={age} onChange={e => setAge(Number(e.target.value))} className="w-full h-3 rounded-full appearance-none cursor-pointer mt-2" style={{ background: 'linear-gradient(to right, #fbbf24, #fbbf24, #22c55e, #22c55e)' }} />
        <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
          {labels.map(l => <span key={l}>{l}</span>)}
        </div>
      </div>
      <div className={`rounded-xl p-3 border ${theme.accentBorder} bg-slate-900/60`}>
        <p className="text-sm text-slate-300">{descriptions[age]}</p>
      </div>
      <div className="rounded-xl p-3 border border-slate-700 bg-slate-900/40 text-xs text-slate-400">
        📚 <strong>Key principle:</strong> "Use it or lose it." Neural pathways that are frequently activated become stronger (myelinated). Those rarely used are pruned. This makes the brain more efficient but less plastic over time.
      </div>
    </div>
  );
}

/* Maguire Taxi Driver Hippocampus Scan */
function MaguireScanSim({ theme }: { theme: Theme }) {
  const [slider, setSlider] = useState(0); // 0 = control, 100 = experienced driver
  const years = Math.round(slider / 100 * 40);
  const posteriorGrowth = 1 + (slider / 100) * 0.35; // 35% larger
  const anteriorShrink = 1 - (slider / 100) * 0.15; // 15% smaller
  const showDetail = slider > 0;

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">🚕 <strong>Maguire Scanner:</strong> Drag the slider from non-taxi-driver to experienced driver. Watch the posterior hippocampus grow as spatial memory demands increase.</p>
      <div className={`rounded-xl p-4 border bg-slate-950/80 ${theme.accentBorder}`}>
        <div className="grid grid-cols-2 gap-4">
          {/* Left brain — anterior hippocampus */}
          <div className="text-center">
            <p className="text-[10px] text-slate-500 font-semibold mb-2 uppercase tracking-wider">Anterior Hippocampus</p>
            <div className="flex justify-center">
              <div className="rounded-full border-2 border-blue-500/40 flex items-center justify-center transition-all duration-500" style={{ width: `${70 * anteriorShrink}px`, height: `${50 * anteriorShrink}px`, background: `rgba(59, 130, 246, ${0.1 + (1 - slider / 100) * 0.2})` }}>
                <span className="text-blue-400 text-xs font-mono">{(anteriorShrink * 100).toFixed(0)}%</span>
              </div>
            </div>
            <p className={`text-[10px] mt-1 ${slider > 50 ? 'text-red-400' : 'text-slate-500'}`}>{slider > 50 ? '↓ Shrinking' : 'Baseline'}</p>
          </div>
          {/* Right brain — posterior hippocampus */}
          <div className="text-center">
            <p className="text-[10px] text-slate-500 font-semibold mb-2 uppercase tracking-wider">Posterior Hippocampus</p>
            <div className="flex justify-center">
              <div className="rounded-full border-2 border-green-500/40 flex items-center justify-center transition-all duration-500" style={{ width: `${70 * posteriorGrowth}px`, height: `${50 * posteriorGrowth}px`, background: `rgba(34, 197, 94, ${0.1 + (slider / 100) * 0.3})` }}>
                <span className="text-green-400 text-xs font-mono">{(posteriorGrowth * 100).toFixed(0)}%</span>
              </div>
            </div>
            <p className={`text-[10px] mt-1 ${slider > 50 ? 'text-green-400' : 'text-slate-500'}`}>{slider > 50 ? '↑ Growing' : 'Baseline'}</p>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-500">Non-driver</span>
            <span className={`text-xs font-bold ${theme.accentText}`}>{years} years driving</span>
            <span className="text-xs text-slate-500">40+ years</span>
          </div>
          <input type="range" min="0" max="100" value={slider} onChange={e => setSlider(Number(e.target.value))} className="w-full h-3 rounded-full appearance-none cursor-pointer" style={{ background: 'linear-gradient(to right, #475569, #22c55e)' }} />
        </div>
      </div>
      {showDetail && (
        <div className={`rounded-xl p-3 border ${theme.accentBorder} bg-slate-900/60 animate-fadeIn`}>
          <p className="text-sm text-slate-300">
            {years < 10 ? 'Early career: Small measurable differences in hippocampal volume emerging. Spatial navigation demands are beginning to drive neuroplastic change.' :
             years < 25 ? 'Mid-career: Significant posterior hippocampal enlargement. Maguire found a POSITIVE CORRELATION between years of driving and posterior hippocampal volume.' :
             'Highly experienced: Maximum posterior growth observed. Maguire et al. (2000) used MRI to scan 16 taxi drivers vs matched controls. The posterior hippocampus was significantly larger in drivers — evidence of experience-driven plasticity.'}
          </p>
        </div>
      )}
      <div className="rounded-xl p-3 border border-slate-700 bg-slate-900/40 text-xs text-slate-400">
        📚 <strong>Maguire et al. (2000):</strong> London taxi drivers who must learn "The Knowledge" (25,000 streets + 20,000 landmarks) showed significantly larger posterior hippocampi. Volume correlated with years of service. Supports neuroplasticity but cannot establish cause and effect (quasi-experiment — no random allocation).
      </div>
    </div>
  );
}

// ═══ L5: Split-Brain Research ═══
function SplitBrainExperiment({ theme }: { theme: Theme }) {
  const [tab, setTab] = useState<'field' | 'face'>('field');
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setTab('field')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'field' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>👁️ Visual Field Lab</button>
        <button onClick={() => setTab('face')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'face' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>😐 Face Matcher</button>
      </div>
      {tab === 'field' ? <VisualFieldLab theme={theme} /> : <CompositeFactMatcher theme={theme} />}
    </div>
  );
}

/* Visual Field Experiment Replay */
function VisualFieldLab({ theme }: { theme: Theme }) {
  const trials = [
    { word: 'KEY', field: 'left' as const, emoji: '🔑' },
    { word: 'RING', field: 'right' as const, emoji: '💍' },
    { word: 'BALL', field: 'left' as const, emoji: '⚽' },
    { word: 'CUP', field: 'right' as const, emoji: '☕' },
  ];
  const [idx, setIdx] = useState(0);
  const [flashed, setFlashed] = useState(false);
  const [showWord, setShowWord] = useState(false);
  const [predicted, setPredicted] = useState<{ say: boolean | null; grab: boolean | null }>({ say: null, grab: null });
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const trial = trials[idx];
  const canSay = trial.field === 'right'; // Right VF → Left hemisphere → speech
  const canGrab = trial.field === 'left'; // Left VF → Right hemisphere → left hand

  const flash = () => { setShowWord(true); setFlashed(true); setTimeout(() => setShowWord(false), 300); };
  const reveal = () => { setRevealed(true); if (predicted.say === canSay && predicted.grab === canGrab) setScore(s => s + 1); };
  const next = () => { if (idx < trials.length - 1) { setIdx(i => i + 1); setFlashed(false); setShowWord(false); setPredicted({ say: null, grab: null }); setRevealed(false); } else setDone(true); };
  const reset = () => { setIdx(0); setFlashed(false); setShowWord(false); setPredicted({ say: null, grab: null }); setRevealed(false); setScore(0); setDone(false); };

  if (done) return (
    <div className="space-y-4">
      <div className={`rounded-xl p-6 border text-center ${theme.accentBorder} bg-slate-900/60`}>
        <p className={`text-3xl font-bold ${theme.accentText}`}>{score}/{trials.length}</p>
        <p className="text-slate-300 text-sm mt-2">{score === trials.length ? 'Perfect understanding of lateralisation!' : 'Remember: Left VF → Right hemisphere (no speech, left hand). Right VF → Left hemisphere (speech).'}</p>
      </div>
      <button onClick={reset} className={`${theme.accentButton} text-white font-semibold rounded-lg px-5 py-2 text-sm`}>Run Again</button>
    </div>
  );

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">👁️ <strong>Sperry's Lab:</strong> Flash the word, then predict what the split-brain patient can do.</p>
      <div className="flex gap-1">{trials.map((_, i) => <div key={i} className={`flex-1 h-2 rounded-full ${i < idx ? 'bg-green-500' : i === idx ? theme.accentButton.split(' ')[0] : 'bg-slate-700'}`} />)}</div>
      {/* Visual field display */}
      <div className={`rounded-xl border bg-slate-950 ${theme.accentBorder} overflow-hidden`}>
        <div className="grid grid-cols-2 h-32 relative">
          <div className="border-r border-slate-700 flex items-center justify-center bg-slate-950">
            {showWord && trial.field === 'left' && <span className="text-2xl font-bold text-white animate-fadeIn">{trial.word}</span>}
            <span className="absolute top-1 left-2 text-[9px] text-slate-600">LEFT visual field</span>
            <span className="absolute bottom-1 left-2 text-[8px] text-slate-700">→ Right hemisphere</span>
          </div>
          <div className="flex items-center justify-center bg-slate-950">
            {showWord && trial.field === 'right' && <span className="text-2xl font-bold text-white animate-fadeIn">{trial.word}</span>}
            <span className="absolute top-1 right-2 text-[9px] text-slate-600">RIGHT visual field</span>
            <span className="absolute bottom-1 right-2 text-[8px] text-slate-700">→ Left hemisphere</span>
          </div>
          {/* Fixation point */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-red-500" />
        </div>
      </div>
      {!flashed && <button onClick={flash} className={`${theme.accentButton} text-white font-semibold rounded-lg px-5 py-2 text-sm`}>⚡ Flash Word ({trial.field.toUpperCase()} field)</button>}
      {flashed && !revealed && (
        <div className="grid grid-cols-2 gap-3">
          <div className={`rounded-xl p-3 border bg-slate-900/60 ${theme.accentBorder}`}>
            <p className="text-xs font-semibold text-white mb-2">Can they SAY the word?</p>
            <div className="flex gap-2">
              <button onClick={() => setPredicted(p => ({ ...p, say: true }))} className={`flex-1 px-3 py-2 rounded-lg border text-sm ${predicted.say === true ? 'border-green-500/40 bg-green-500/10 text-green-300' : 'border-slate-700 text-slate-400'}`}>Yes</button>
              <button onClick={() => setPredicted(p => ({ ...p, say: false }))} className={`flex-1 px-3 py-2 rounded-lg border text-sm ${predicted.say === false ? 'border-red-500/40 bg-red-500/10 text-red-300' : 'border-slate-700 text-slate-400'}`}>No</button>
            </div>
          </div>
          <div className={`rounded-xl p-3 border bg-slate-900/60 ${theme.accentBorder}`}>
            <p className="text-xs font-semibold text-white mb-2">Can they GRAB it (left hand)?</p>
            <div className="flex gap-2">
              <button onClick={() => setPredicted(p => ({ ...p, grab: true }))} className={`flex-1 px-3 py-2 rounded-lg border text-sm ${predicted.grab === true ? 'border-green-500/40 bg-green-500/10 text-green-300' : 'border-slate-700 text-slate-400'}`}>Yes</button>
              <button onClick={() => setPredicted(p => ({ ...p, grab: false }))} className={`flex-1 px-3 py-2 rounded-lg border text-sm ${predicted.grab === false ? 'border-red-500/40 bg-red-500/10 text-red-300' : 'border-slate-700 text-slate-400'}`}>No</button>
            </div>
          </div>
        </div>
      )}
      {flashed && !revealed && <button onClick={reveal} disabled={predicted.say === null || predicted.grab === null} className={`${theme.accentButton} text-white font-semibold rounded-lg px-5 py-2 text-sm disabled:opacity-50`}>Reveal</button>}
      {revealed && (
        <div className="space-y-2">
          <div className={`rounded-xl p-3 border ${predicted.say === canSay ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
            <p className={`text-xs font-bold ${predicted.say === canSay ? 'text-green-300' : 'text-red-300'}`}>{predicted.say === canSay ? '✓' : '✗'} Say it: {canSay ? 'YES' : 'NO'}</p>
            <p className="text-xs text-slate-400 mt-0.5">{canSay ? `Right VF → Left hemisphere → Broca's area → can verbalise "${trial.word}"` : `Left VF → Right hemisphere → NO speech centres → patient says "nothing"`}</p>
          </div>
          <div className={`rounded-xl p-3 border ${predicted.grab === canGrab ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
            <p className={`text-xs font-bold ${predicted.grab === canGrab ? 'text-green-300' : 'text-red-300'}`}>{predicted.grab === canGrab ? '✓' : '✗'} Grab (left hand): {canGrab ? 'YES' : 'NO'}</p>
            <p className="text-xs text-slate-400 mt-0.5">{canGrab ? `Left VF → Right hemisphere → controls left hand → can select ${trial.emoji} by touch` : `Right VF → Left hemisphere → but left hand is controlled by RIGHT hemisphere → cannot select`}</p>
          </div>
          <button onClick={next} className={`${theme.accentButton} text-white font-semibold rounded-lg px-5 py-2 text-sm`}>{idx < trials.length - 1 ? 'Next Trial →' : 'See Results'}</button>
        </div>
      )}
    </div>
  );
}

/* Composite Face Matcher */
function CompositeFactMatcher({ theme }: { theme: Theme }) {
  const trials = [
    { leftFace: '👩', rightFace: '👨', leftName: 'Sarah', rightName: 'Tom' },
    { leftFace: '👵', rightFace: '👦', leftName: 'Grandma', rightName: 'Boy' },
    { leftFace: '🧑‍🔬', rightFace: '🧑‍🍳', leftName: 'Scientist', rightName: 'Chef' },
  ];
  const [idx, setIdx] = useState(0);
  const [sayPred, setSayPred] = useState<string | null>(null);
  const [pointPred, setPointPred] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const trial = trials[idx];

  // Patient SAYS the right-VF face (left hemisphere = speech), POINTS to left-VF face (right hemisphere = spatial/recognition)
  const correctSay = trial.rightName;
  const correctPoint = trial.leftName;

  const reveal = () => { setRevealed(true); if (sayPred === correctSay && pointPred === correctPoint) setScore(s => s + 1); };
  const next = () => { if (idx < trials.length - 1) { setIdx(i => i + 1); setSayPred(null); setPointPred(null); setRevealed(false); } };
  const reset = () => { setIdx(0); setSayPred(null); setPointPred(null); setRevealed(false); setScore(0); };

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">😐 <strong>Composite Face Test:</strong> A split-brain patient sees two half-faces simultaneously (one per visual field). Predict which face they SAY vs POINT to.</p>
      {/* Composite face display */}
      <div className={`rounded-xl p-4 border bg-slate-950/80 ${theme.accentBorder} text-center`}>
        <p className="text-[10px] text-slate-500 mb-2">Composite image shown to patient (fixation point at centre)</p>
        <div className="flex items-center justify-center">
          <div className="text-center">
            <span className="text-[10px] text-slate-600">Left VF</span>
            <div className="text-5xl border-r-2 border-dashed border-slate-600 pr-1">{trial.leftFace}</div>
            <span className="text-[10px] text-slate-600">→ R hemisphere</span>
          </div>
          <div className="text-center">
            <span className="text-[10px] text-slate-600">Right VF</span>
            <div className="text-5xl pl-1">{trial.rightFace}</div>
            <span className="text-[10px] text-slate-600">→ L hemisphere</span>
          </div>
        </div>
      </div>
      {/* Predictions */}
      {!revealed && (
        <div className="grid grid-cols-2 gap-3">
          <div className={`rounded-xl p-3 border bg-slate-900/60 ${theme.accentBorder}`}>
            <p className="text-xs font-semibold text-white mb-2">Patient SAYS they saw…</p>
            {[trial.leftName, trial.rightName].map(n => (
              <button key={n} onClick={() => setSayPred(n)} className={`w-full mb-1 px-3 py-2 rounded-lg border text-sm text-left ${sayPred === n ? `${theme.accentBg} ${theme.accentBorder} ${theme.accentText}` : 'border-slate-700 text-slate-400'}`}>{n}</button>
            ))}
          </div>
          <div className={`rounded-xl p-3 border bg-slate-900/60 ${theme.accentBorder}`}>
            <p className="text-xs font-semibold text-white mb-2">Patient POINTS to…</p>
            {[trial.leftName, trial.rightName].map(n => (
              <button key={n} onClick={() => setPointPred(n)} className={`w-full mb-1 px-3 py-2 rounded-lg border text-sm text-left ${pointPred === n ? `${theme.accentBg} ${theme.accentBorder} ${theme.accentText}` : 'border-slate-700 text-slate-400'}`}>{n}</button>
            ))}
          </div>
        </div>
      )}
      {!revealed && <button onClick={reveal} disabled={!sayPred || !pointPred} className={`${theme.accentButton} text-white font-semibold rounded-lg px-5 py-2 text-sm disabled:opacity-50`}>Check</button>}
      {revealed && (
        <div className="space-y-2">
          <div className={`rounded-xl p-3 border ${sayPred === correctSay ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
            <p className={`text-xs font-bold ${sayPred === correctSay ? 'text-green-300' : 'text-red-300'}`}>{sayPred === correctSay ? '✓' : '✗'} SAY: {correctSay}</p>
            <p className="text-xs text-slate-400">The right visual field face ({correctSay}) is processed by the LEFT hemisphere, which contains speech centres. The patient vocalises this face.</p>
          </div>
          <div className={`rounded-xl p-3 border ${pointPred === correctPoint ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
            <p className={`text-xs font-bold ${pointPred === correctPoint ? 'text-green-300' : 'text-red-300'}`}>{pointPred === correctPoint ? '✓' : '✗'} POINT: {correctPoint}</p>
            <p className="text-xs text-slate-400">The left visual field face ({correctPoint}) is processed by the RIGHT hemisphere, which handles spatial/facial recognition. The patient points to this face.</p>
          </div>
          {idx < trials.length - 1 ? (
            <button onClick={next} className={`${theme.accentButton} text-white font-semibold rounded-lg px-5 py-2 text-sm`}>Next →</button>
          ) : (
            <div className="text-center">
              <p className={`text-lg font-bold ${theme.accentText}`}>{score}/{trials.length} correct</p>
              <button onClick={reset} className="mt-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-slate-300">Reset</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ═══ L6: Ways of Investigating the Brain ═══
function BrainScanComparator({ theme }: { theme: Theme }) {
  const scenarios = [
    { patient: 'Patient A — Suspected language disorder', description: 'A 35-year-old is struggling to produce fluent speech. Neurologists need to see which brain areas are ACTIVE during a language task.', best: 'fmri', why: 'fMRI offers excellent spatial resolution to pinpoint which language areas (Broca\'s/Wernicke\'s) are active during a task. It shows brain ACTIVITY, not just structure.' },
    { patient: 'Patient B — Epilepsy monitoring', description: 'A child experiences seizures. Doctors need to record continuous brain activity overnight to identify seizure onset.', best: 'eeg', why: 'EEG has excellent temporal resolution (millisecond precision) and can record CONTINUOUSLY overnight. It\'s non-invasive, cheap, and ideal for monitoring seizure activity.' },
    { patient: 'Patient C — Cognitive timing research', description: 'Researchers want to measure EXACTLY when (in milliseconds) the brain processes a surprising stimulus.', best: 'erps', why: 'ERPs isolate the brain\'s response to a specific stimulus with millisecond precision. The P300 component (~300ms after stimulus) specifically signals surprise/novelty.' },
    { patient: 'Patient D — Historical brain study', description: 'A deceased patient showed unusual behaviour in life. Researchers want to examine brain tissue for structural damage.', best: 'postmortem', why: 'Post-mortem examination allows direct inspection of brain tissue at cellular level. It reveals exact lesion locations — like Broca did with patient "Tan" in 1861.' },
  ];
  const methods = [
    { id: 'fmri', label: '🧲 fMRI', spatial: '★★★★★', temporal: '★☆☆☆☆', strengths: 'Excellent spatial resolution, non-invasive, shows active areas', weakness: 'Poor temporal resolution (seconds delay), expensive, indirect measure' },
    { id: 'eeg', label: '📊 EEG', spatial: '★☆☆☆☆', temporal: '★★★★★', strengths: 'Excellent temporal resolution, cheap, portable, non-invasive', weakness: 'Poor spatial resolution, only surface activity, movement artifacts' },
    { id: 'erps', label: '⚡ ERPs', spatial: '★☆☆☆☆', temporal: '★★★★★', strengths: 'Precise timing of cognitive processes, isolates specific responses', weakness: 'Poor spatial, needs many trials, limited to time-locked stimuli' },
    { id: 'postmortem', label: '🔬 Post-mortem', spatial: '★★★★★', temporal: '☆☆☆☆☆', strengths: 'Maximum detail, see individual cells, identify exact lesions', weakness: 'Patient deceased, no activity, correlation only, relies on records' },
  ];

  const [sceneIdx, setSceneIdx] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [animFrame, setAnimFrame] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => { const t = setInterval(() => setAnimFrame(p => (p + 1) % 60), 80); return () => clearInterval(t); }, []);

  const scene = scenarios[sceneIdx];
  const isCorrect = chosen === scene.best;

  const check = () => { setRevealed(true); if (isCorrect) setScore(s => s + 1); };
  const next = () => { if (sceneIdx < scenarios.length - 1) { setSceneIdx(i => i + 1); setChosen(null); setRevealed(false); } else setDone(true); };
  const reset = () => { setSceneIdx(0); setChosen(null); setRevealed(false); setScore(0); setDone(false); };

  /* Animated scan result based on chosen method */
  const renderScanAnim = (methodId: string) => {
    const w = 200; const h = 50;
    if (methodId === 'fmri') return (
      <div className="rounded-lg bg-slate-950 p-2 border border-slate-800 h-14 flex items-center justify-center relative overflow-hidden">
        <span className="text-3xl opacity-20">🧠</span>
        {[30, 45, 60, 75].map((x, i) => <div key={i} className="absolute rounded-full bg-red-500" style={{ width: 8 + Math.sin((animFrame + i * 8) / 6) * 4, height: 8 + Math.sin((animFrame + i * 8) / 6) * 4, left: `${x}%`, top: `${20 + i * 15}%`, opacity: 0.4 + Math.sin((animFrame + i * 5) / 5) * 0.3 }} />)}
      </div>
    );
    if (methodId === 'eeg' || methodId === 'erps') return (
      <div className="rounded-lg bg-slate-950 p-1 border border-slate-800 h-14 overflow-hidden">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full"><polyline points={Array.from({ length: w }).map((_, x) => { const freq = methodId === 'erps' ? (x > 80 && x < 100 ? 30 : 8) : 10; const amp = methodId === 'erps' && x > 80 && x < 100 ? 20 : 10; const y = h / 2 - Math.sin(((x + animFrame * 2) / w) * freq * Math.PI) * amp; return `${x},${y}`; }).join(' ')} fill="none" stroke={methodId === 'erps' ? '#a855f7' : '#10b981'} strokeWidth="1.5" /></svg>
      </div>
    );
    return (
      <div className="rounded-lg bg-slate-950 p-2 border border-slate-800 h-14 flex items-center justify-center gap-2">
        <span className="text-3xl opacity-20">🧠</span>
        <div className="w-6 h-6 rounded-full bg-red-500/40 animate-pulse" />
        <span className="text-[9px] text-red-400">Lesion</span>
      </div>
    );
  };

  if (done) return (
    <div className="space-y-4">
      <div className={`rounded-xl p-6 border text-center ${theme.accentBorder} bg-slate-900/60`}>
        <p className={`text-3xl font-bold ${theme.accentText}`}>{score}/{scenarios.length}</p>
        <p className="text-slate-300 text-sm mt-2">{score === scenarios.length ? 'Perfect method selection!' : 'Review the spatial vs temporal resolution trade-offs.'}</p>
      </div>
      <button onClick={reset} className={`${theme.accentButton} text-white font-semibold rounded-lg px-5 py-2 text-sm`}>Try Again</button>
    </div>
  );

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">🔍 <strong>Scan Selector:</strong> Read the patient scenario and choose the best brain investigation method. See an animated preview of each scan type.</p>
      <div className="flex gap-1">{scenarios.map((_, i) => <div key={i} className={`flex-1 h-2 rounded-full ${i < sceneIdx ? 'bg-green-500' : i === sceneIdx ? theme.accentButton.split(' ')[0] : 'bg-slate-700'}`} />)}</div>
      <div className={`rounded-xl p-4 border bg-slate-900/80 ${theme.accentBorder}`}>
        <p className={`text-xs uppercase tracking-wider ${theme.accentText} mb-1`}>{scene.patient}</p>
        <p className="text-sm text-white">{scene.description}</p>
      </div>
      {/* Method cards */}
      <div className="grid grid-cols-2 gap-2">
        {methods.map(m => (
          <button key={m.id} onClick={() => !revealed && setChosen(m.id)} disabled={revealed}
            className={`rounded-xl p-3 border text-left transition ${revealed ? (m.id === scene.best ? 'border-green-500/40 bg-green-500/5' : chosen === m.id ? 'border-red-500/40 bg-red-500/5' : 'border-slate-800 opacity-50') : chosen === m.id ? `${theme.accentBg} ${theme.accentBorder}` : 'border-slate-700 hover:border-slate-500'}`}>
            <p className="text-sm font-semibold text-slate-200">{m.label}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Spatial: {m.spatial} | Temporal: {m.temporal}</p>
          </button>
        ))}
      </div>
      {/* Animated scan preview */}
      {chosen && !revealed && renderScanAnim(chosen)}
      {!revealed && <button onClick={check} disabled={!chosen} className={`${theme.accentButton} text-white font-semibold rounded-lg px-5 py-2 text-sm disabled:opacity-50`}>Submit</button>}
      {revealed && (
        <div className={`rounded-xl p-3 border ${isCorrect ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'} space-y-2`}>
          <p className={`text-sm font-bold ${isCorrect ? 'text-green-300' : 'text-red-300'}`}>{isCorrect ? '✓ Correct!' : `✗ Best method: ${methods.find(m => m.id === scene.best)?.label}`}</p>
          <p className="text-sm text-slate-300">{scene.why}</p>
          {renderScanAnim(scene.best)}
          <button onClick={next} className={`${theme.accentButton} text-white font-semibold rounded-lg px-4 py-1.5 text-xs`}>{sceneIdx < scenarios.length - 1 ? 'Next Scenario →' : 'See Results'}</button>
        </div>
      )}
    </div>
  );
}

// ═══ L7: Circadian Rhythms ═══
function CircadianClockSim({ theme }: { theme: Theme }) {
  const [tab, setTab] = useState<'siffre' | 'shift'>('siffre');
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setTab('siffre')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'siffre' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>🕳️ Siffre&apos;s Cave</button>
        <button onClick={() => setTab('shift')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'shift' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>🏭 Shift Work</button>
      </div>
      {tab === 'siffre' ? <SiffreCaveSim theme={theme} /> : <ShiftWorkSim theme={theme} />}
    </div>
  );
}

/* Siffre's Cave Simulator */
function SiffreCaveSim({ theme }: { theme: Theme }) {
  const [day, setDay] = useState(1);
  const [lightOn, setLightOn] = useState(false);
  const maxDays = 60;
  // Free-running rhythm ~25hr cycle — perceived day drifts later
  const freeRunDrift = lightOn ? 0 : (day - 1) * 1; // hours behind real time
  const perceivedHour = (8 + freeRunDrift) % 24; // Siffre thinks it's X when it's actually later
  const drift = lightOn ? 0 : freeRunDrift;

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">🕳️ <strong>Siffre&apos;s Cave:</strong> Advance through days to see how the biological clock drifts without light cues. Toggle light to see re-entrainment.</p>
      <div className={`rounded-xl p-4 border ${lightOn ? 'border-amber-500/40 bg-amber-950/20' : 'border-slate-700 bg-slate-950/80'} transition-all duration-500`}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-3xl">{lightOn ? '☀️' : '🕳️'}</span>
            <p className={`text-xs ${theme.accentText} font-bold mt-1`}>Day {day}/{maxDays}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-500">Siffre THINKS it is:</p>
            <p className="text-xl font-mono font-bold text-white">{String(Math.floor(perceivedHour)).padStart(2, '0')}:00</p>
            {!lightOn && day > 1 && <p className="text-[10px] text-red-400">Drifted {drift.toFixed(0)}h behind real time</p>}
          </div>
        </div>
        {/* Dual clock bars */}
        <div className="space-y-1">
          <div className="flex items-center gap-2"><span className="text-[9px] text-slate-500 w-16">Real time</span><div className="flex-1 h-4 rounded bg-slate-800 overflow-hidden flex">{Array.from({ length: 24 }).map((_, h) => <div key={h} className={`flex-1 ${h >= 21 || h < 6 ? 'bg-indigo-950' : 'bg-amber-500/20'} ${h === Math.floor(((8 + day * 24) % 24)) ? 'ring-1 ring-white' : ''}`} />)}</div></div>
          <div className="flex items-center gap-2"><span className="text-[9px] text-slate-500 w-16">Perceived</span><div className="flex-1 h-4 rounded bg-slate-800 overflow-hidden flex">{Array.from({ length: 24 }).map((_, h) => <div key={h} className={`flex-1 ${h >= 21 || h < 6 ? 'bg-indigo-950' : 'bg-amber-500/20'} ${h === Math.floor(perceivedHour) ? 'ring-1 ring-yellow-400' : ''}`} />)}</div></div>
        </div>
        <input type="range" min="1" max={maxDays} value={day} onChange={e => setDay(Number(e.target.value))} className="w-full h-3 rounded-full appearance-none cursor-pointer mt-3" style={{ background: 'linear-gradient(to right, #1e1b4b, #475569)' }} />
      </div>
      {/* Light toggle */}
      <div className={`rounded-xl p-3 border ${lightOn ? 'border-amber-500/30 bg-amber-500/5' : 'border-slate-700 bg-slate-900/40'} flex items-center justify-between`}>
        <div>
          <p className="text-sm font-semibold text-slate-300">💡 External Light Cue</p>
          <p className="text-xs text-slate-500">{lightOn ? 'Light re-entrains the rhythm to exactly 24 hours via the SCN' : 'No zeitgeber — rhythm free-runs at ~25 hours'}</p>
        </div>
        <button onClick={() => setLightOn(!lightOn)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${lightOn ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-400 border border-slate-600'}`}>{lightOn ? 'ON' : 'OFF'}</button>
      </div>
      <div className={`rounded-xl p-3 border ${theme.accentBorder} bg-slate-900/60`}>
        <p className="text-sm text-slate-300">
          {day < 10 ? 'Early days in the cave. Siffre\'s rhythm is close to 24 hours but beginning to drift — his body is running on its ENDOGENOUS clock (~25hr cycle).' :
           day < 30 ? `By day ${day}, Siffre's perceived time has drifted ${drift.toFixed(0)} hours behind real time. He has no idea what time it is. His free-running rhythm proves the existence of an internal biological clock.` :
           lightOn ? 'With light restored, the SCN detects brightness via the retinohypothalamic pathway and re-entrains the circadian rhythm to exactly 24 hours. Light is the PRINCIPAL zeitgeber.' :
           `After ${day} days underground, Siffre's perceived time is now ${drift.toFixed(0)} hours adrift. When he finally emerged (1972 study), he thought far fewer days had passed. This conclusively proves endogenous pacemakers exist but need zeitgebers for accuracy.`}
        </p>
      </div>
    </div>
  );
}

/* Shift-Work Disruption Dashboard */
function ShiftWorkSim({ theme }: { theme: Theme }) {
  const [hour, setHour] = useState(2);
  const [shiftType, setShiftType] = useState<'day' | 'night'>('night');
  const isNight = shiftType === 'night';
  const t = hour % 24;
  // Circadian metrics
  const melatonin = Math.max(0, Math.min(1, (t >= 21 || t <= 6) ? 0.5 + 0.5 * Math.cos(((t < 12 ? t + 24 : t) - 27) / 9 * Math.PI) : 0.05));
  const alertness = Math.max(0, Math.min(1, 0.5 + 0.5 * Math.sin(((t - 4) / 24) * Math.PI * 2)));
  const cortisol = Math.max(0, Math.min(1, 0.5 + 0.5 * Math.sin(((t - 2) / 24) * Math.PI * 2)));
  const temp = 36.0 + 1.5 * Math.sin(((t - 4) / 24) * Math.PI * 2) * 0.5 + 0.75;
  const inTrough = t >= 2 && t <= 6;
  const riskLevel = isNight && inTrough ? 'CRITICAL' : isNight ? 'ELEVATED' : 'NORMAL';

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">🏭 <strong>Shift Work Dashboard:</strong> Explore how working against the circadian rhythm creates dangerous desynchronisation.</p>
      <div className="flex gap-2">
        <button onClick={() => setShiftType('day')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${!isNight ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-400 border border-slate-600'}`}>☀️ Day Shift (6am-6pm)</button>
        <button onClick={() => setShiftType('night')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${isNight ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40' : 'bg-slate-800 text-slate-400 border border-slate-600'}`}>🌙 Night Shift (6pm-6am)</button>
      </div>
      <div className={`rounded-xl p-4 border ${inTrough && isNight ? 'border-red-500/40 bg-red-950/20' : `${theme.accentBorder} bg-slate-900/60`} transition-all`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-2xl font-mono font-bold ${theme.accentText}`}>{String(t).padStart(2, '0')}:00</span>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${riskLevel === 'CRITICAL' ? 'bg-red-500/20 text-red-300' : riskLevel === 'ELEVATED' ? 'bg-amber-500/20 text-amber-300' : 'bg-green-500/20 text-green-300'}`}>⚠️ {riskLevel}</span>
        </div>
        <input type="range" min="0" max="23" value={hour} onChange={e => setHour(Number(e.target.value))} className="w-full h-3 rounded-full appearance-none cursor-pointer" style={{ background: 'linear-gradient(to right, #1e1b4b 0%, #1e3a5f 25%, #fbbf24 50%, #f59e0b 62%, #6366f1 75%, #1e1b4b 100%)' }} />
        <div className="grid grid-cols-4 gap-2 mt-3">
          {[
            { label: 'Melatonin', val: melatonin, color: 'bg-indigo-500', icon: '💤' },
            { label: 'Alertness', val: alertness, color: 'bg-emerald-500', icon: '🧠' },
            { label: 'Cortisol', val: cortisol, color: 'bg-amber-500', icon: '⚡' },
            { label: 'Temp', val: (temp - 35.5) / 2.5, color: temp < 36.5 ? 'bg-blue-500' : 'bg-orange-500', icon: '🌡️' },
          ].map(m => (
            <div key={m.label} className="text-center">
              <span className="text-sm">{m.icon}</span>
              <div className="h-16 w-3 mx-auto rounded-full bg-slate-800 overflow-hidden flex flex-col-reverse mt-1">
                <div className={`${m.color} rounded-full transition-all duration-300`} style={{ height: `${m.val * 100}%` }} />
              </div>
              <span className="text-[9px] text-slate-500">{m.label}</span>
            </div>
          ))}
        </div>
      </div>
      {isNight && inTrough && (
        <div className="rounded-xl p-3 border border-red-500/30 bg-red-500/5 animate-fadeIn">
          <p className="text-sm text-red-300 font-semibold">⚠️ CIRCADIAN TROUGH (2-6am)</p>
          <p className="text-xs text-slate-300 mt-1">Boivin et al. (1996): Accident rates peak here. Melatonin is high, alertness at minimum, body temperature at its lowest. Cognitive performance follows temperature (Folkard et al., 1977). Nuclear disasters at Chernobyl (1:23am) and Three Mile Island (4:00am) occurred in this window.</p>
        </div>
      )}
      <div className="rounded-xl p-3 border border-slate-700 bg-slate-900/40 text-xs text-slate-400">
        📚 <strong>Key point:</strong> The endogenous pacemaker (SCN) maintains its day-oriented rhythm regardless of work schedule. Night shift workers are fighting their biology — their body says "sleep" while their job says "work." Bright lighting and forward-rotating shifts can reduce desynchronisation.
      </div>
    </div>
  );
}

// ═══ L8: Infradian & Ultradian Rhythms ═══
function SleepStageExplorer({ theme }: { theme: Theme }) {
  const [tab, setTab] = useState<'hypno' | 'cycle'>('hypno');
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setTab('hypno')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'hypno' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>🏗️ Sleep Architecture</button>
        <button onClick={() => setTab('cycle')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'cycle' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>🔄 Menstrual Cycle</button>
      </div>
      {tab === 'hypno' ? <SleepArchitectureSim theme={theme} /> : <MenstrualCycleSim theme={theme} />}
    </div>
  );
}

/* Sleep Architecture Hypnogram */
function SleepArchitectureSim({ theme }: { theme: Theme }) {
  const cycleData = [
    // Each cycle: array of { stage, duration, eeg }
    [{ s: 'Awake', d: 5, stageY: 0 }, { s: 'S1', d: 5, stageY: 1 }, { s: 'S2', d: 20, stageY: 2 }, { s: 'S3', d: 10, stageY: 3 }, { s: 'S4', d: 25, stageY: 4 }, { s: 'S3', d: 10, stageY: 3 }, { s: 'S2', d: 10, stageY: 2 }, { s: 'REM', d: 5, stageY: 0.5 }],
    [{ s: 'S2', d: 15, stageY: 2 }, { s: 'S3', d: 10, stageY: 3 }, { s: 'S4', d: 15, stageY: 4 }, { s: 'S3', d: 10, stageY: 3 }, { s: 'S2', d: 15, stageY: 2 }, { s: 'REM', d: 15, stageY: 0.5 }],
    [{ s: 'S2', d: 20, stageY: 2 }, { s: 'S3', d: 5, stageY: 3 }, { s: 'S2', d: 15, stageY: 2 }, { s: 'REM', d: 20, stageY: 0.5 }],
    [{ s: 'S2', d: 20, stageY: 2 }, { s: 'REM', d: 25, stageY: 0.5 }],
    [{ s: 'S1', d: 10, stageY: 1 }, { s: 'S2', d: 10, stageY: 2 }, { s: 'REM', d: 30, stageY: 0.5 }],
  ];

  const [visibleCycles, setVisibleCycles] = useState(1);
  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const stageColors: Record<string, string> = { 'Awake': '#06b6d4', 'S1': '#3b82f6', 'S2': '#6366f1', 'S3': '#8b5cf6', 'S4': '#7c3aed', 'REM': '#f43f5e' };
  const stageInfo: Record<string, string> = {
    'Awake': 'Relaxed wakefulness. Alpha waves (8-12Hz). Person is conscious.',
    'S1': 'Light sleep. Theta waves (4-7Hz). Easily woken. Hypnagogic hallucinations.',
    'S2': 'True sleep onset. Theta + sleep spindles (12-14Hz bursts) + K-complexes. Memory consolidation begins.',
    'S3': 'Deep sleep transition. Delta waves emerging (20-50%). Growth hormone secretion starts.',
    'S4': 'Deepest sleep (SWS). Delta waves dominant (>50%). Sleepwalking/night terrors occur here. Physical restoration.',
    'REM': 'Paradoxical sleep. Desynchronised waves (like waking). Rapid eye movements. Body paralysis (atonia). Vivid dreams — Dement & Kleitman (1957).',
  };

  // Build hypnogram points
  const allSegments = cycleData.slice(0, visibleCycles).flat();
  let totalMin = 0;
  const points: { x: number; y: number; stage: string; min: number }[] = [];
  allSegments.forEach(seg => {
    points.push({ x: totalMin, y: seg.stageY, stage: seg.s, min: totalMin });
    totalMin += seg.d;
    points.push({ x: totalMin, y: seg.stageY, stage: seg.s, min: totalMin });
  });

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">🏗️ <strong>Sleep Architecture:</strong> Build the night's hypnogram cycle by cycle. Click any stage label for EEG detail.</p>
      <div className={`rounded-xl p-4 border bg-slate-950/80 ${theme.accentBorder}`}>
        {/* Hypnogram */}
        <svg viewBox={`-30 -5 ${Math.max(totalMin + 10, 200)} 60`} className="w-full h-40">
          {/* Y-axis labels */}
          {['Awake', 'S1', 'S2', 'S3', 'S4'].map((label, i) => (
            <text key={label} x="-28" y={i * 12 + 3} className="text-[5px] fill-slate-500 cursor-pointer" onClick={() => setSelectedStage(selectedStage === label ? null : label)}>{label}</text>
          ))}
          <text x="-28" y={8} className="text-[5px] fill-rose-400 cursor-pointer" onClick={() => setSelectedStage(selectedStage === 'REM' ? null : 'REM')}>REM</text>
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map(i => <line key={i} x1="0" y1={i * 12} x2={totalMin} y2={i * 12} stroke="#1e293b" strokeWidth="0.3" />)}
          {/* Hypnogram line */}
          {points.length > 1 && <polyline points={points.map(p => `${p.x},${p.y * 12}`).join(' ')} fill="none" stroke="#f59e0b" strokeWidth="1.5" />}
          {/* Colored stage blocks */}
          {(() => { let px = 0; return allSegments.map((seg, i) => { const block = <rect key={i} x={px} y={seg.stageY * 12 - 2} width={seg.d} height={5} rx="1" fill={stageColors[seg.s]} opacity="0.25" />; px += seg.d; return block; }); })()}
          {/* REM markers */}
          {(() => { let px = 0; return allSegments.map((seg, i) => { const el = seg.s === 'REM' ? <rect key={`r${i}`} x={px} y={4} width={seg.d} height={3} rx="1" fill="#f43f5e" opacity="0.5" /> : null; px += seg.d; return el; }); })()}
          {/* Time markers */}
          {[0, 90, 180, 270, 360, 450].filter(m => m <= totalMin + 10).map(m => <text key={m} x={m} y={55} className="text-[4px] fill-slate-600">{m}m</text>)}
        </svg>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-slate-400">Cycles shown: {visibleCycles}/5</span>
          <div className="flex gap-2">
            <button onClick={() => setVisibleCycles(v => Math.max(1, v - 1))} className="px-2 py-1 rounded bg-slate-800 text-xs text-slate-400 hover:text-white">−</button>
            <button onClick={() => setVisibleCycles(v => Math.min(5, v + 1))} className={`px-2 py-1 rounded text-xs text-white ${theme.accentButton}`}>+ Add Cycle</button>
          </div>
        </div>
        {/* REM duration note */}
        <p className="text-[10px] text-rose-400/60 mt-1">Notice: REM periods get LONGER in later cycles (5min → 25min → 30min). SWS (S3/S4) gets SHORTER.</p>
      </div>
      {/* Stage info */}
      {selectedStage && (
        <div className={`rounded-xl p-3 border animate-fadeIn`} style={{ borderColor: stageColors[selectedStage] + '60', background: stageColors[selectedStage] + '08' }}>
          <p className="text-xs font-bold mb-1" style={{ color: stageColors[selectedStage] }}>{selectedStage}</p>
          <p className="text-sm text-slate-300">{stageInfo[selectedStage]}</p>
        </div>
      )}
      {/* Stage colour key */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(stageColors).map(([s, c]) => (
          <button key={s} onClick={() => setSelectedStage(selectedStage === s ? null : s)} className="flex items-center gap-1 text-[10px] text-slate-500 hover:text-slate-300">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: c }} />{s}
          </button>
        ))}
      </div>
      <div className="rounded-xl p-3 border border-slate-700 bg-slate-900/40 text-xs text-slate-400">
        📚 <strong>BRAC (90-min cycle):</strong> Each cycle takes ~90 minutes (Kleitman, 1969). Dement &amp; Kleitman (1957) woke participants during REM — 80-90% reported vivid dreams vs only 7% in NREM.
      </div>
    </div>
  );
}

/* Menstrual Cycle Hormone Dashboard */
function MenstrualCycleSim({ theme }: { theme: Theme }) {
  const [day, setDay] = useState(1);
  const phase = day <= 5 ? 'Menstruation' : day <= 13 ? 'Follicular' : day === 14 ? 'Ovulation' : 'Luteal';
  const phaseColor = { 'Menstruation': '#ef4444', 'Follicular': '#f59e0b', 'Ovulation': '#22c55e', 'Luteal': '#8b5cf6' }[phase];

  // Hormone levels (simplified curves)
  const fsh = day <= 13 ? Math.sin((day / 14) * Math.PI) * 0.6 + 0.2 : 0.1;
  const lh = day >= 12 && day <= 16 ? Math.exp(-((day - 14) ** 2) / 2) : 0.1;
  const oestrogen = day <= 14 ? Math.sin((day / 14) * Math.PI * 0.8) * 0.7 + 0.1 : 0.3 - (day - 14) / 28;
  const progesterone = day > 14 ? Math.sin(((day - 14) / 14) * Math.PI) * 0.8 + 0.1 : 0.05;

  const descriptions: Record<string, string> = {
    'Menstruation': 'Days 1-5: The uterine lining sheds. All hormone levels are LOW. The pituitary gland begins releasing FSH to stimulate new follicle growth.',
    'Follicular': 'Days 6-13: FSH stimulates follicle development in the ovary. The growing follicle releases increasing OESTROGEN, which thickens the uterine lining.',
    'Ovulation': 'Day 14: A surge of LH (triggered by peak oestrogen) causes the mature follicle to release an egg. This is the most fertile point of the cycle.',
    'Luteal': 'Days 15-28: The empty follicle becomes the corpus luteum, releasing PROGESTERONE to maintain the uterine lining. If no fertilisation, progesterone drops → menstruation.',
  };

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">🔄 <strong>Menstrual Cycle:</strong> Drag through the 28-day infradian rhythm. Watch how FSH, LH, oestrogen, and progesterone change across phases.</p>
      <div className={`rounded-xl p-4 border bg-slate-950/80 ${theme.accentBorder}`}>
        <div className="flex items-center justify-between mb-2">
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider`} style={{ color: phaseColor }}>{phase}</span>
            <p className={`text-xl font-mono font-bold ${theme.accentText}`}>Day {day}</p>
          </div>
          <div className="w-12 h-12 rounded-full border-2 flex items-center justify-center" style={{ borderColor: phaseColor, background: phaseColor + '15' }}>
            <span className="text-lg">{phase === 'Menstruation' ? '🩸' : phase === 'Follicular' ? '🌱' : phase === 'Ovulation' ? '🥚' : '🌙'}</span>
          </div>
        </div>
        {/* Hormone bars */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          {[
            { label: 'FSH', val: fsh, color: 'bg-blue-500' },
            { label: 'LH', val: lh, color: 'bg-pink-500' },
            { label: 'Oestrogen', val: oestrogen, color: 'bg-amber-500' },
            { label: 'Progesterone', val: progesterone, color: 'bg-purple-500' },
          ].map(h => (
            <div key={h.label} className="text-center">
              <div className="h-20 w-4 mx-auto rounded-full bg-slate-800 overflow-hidden flex flex-col-reverse">
                <div className={`${h.color} rounded-full transition-all duration-300`} style={{ height: `${Math.max(5, h.val * 100)}%` }} />
              </div>
              <span className="text-[9px] text-slate-500 mt-1 block">{h.label}</span>
            </div>
          ))}
        </div>
        {/* Day slider */}
        <input type="range" min="1" max="28" value={day} onChange={e => setDay(Number(e.target.value))} className="w-full h-3 rounded-full appearance-none cursor-pointer" style={{ background: 'linear-gradient(to right, #ef4444 0%, #ef4444 18%, #f59e0b 18%, #f59e0b 46%, #22c55e 46%, #22c55e 54%, #8b5cf6 54%, #8b5cf6 100%)' }} />
        {/* Phase markers */}
        <div className="flex text-[8px] text-slate-600 mt-0.5">
          <span style={{ width: '18%' }}>Menses</span><span style={{ width: '28%' }}>Follicular</span><span style={{ width: '8%' }}>Ov</span><span style={{ width: '46%' }}>Luteal</span>
        </div>
      </div>
      <div className={`rounded-xl p-3 border ${theme.accentBorder} bg-slate-900/60`}>
        <p className="text-sm text-slate-300">{descriptions[phase]}</p>
      </div>
      <div className="rounded-xl p-3 border border-slate-700 bg-slate-900/40 text-xs text-slate-400">
        📚 The menstrual cycle is an <strong>infradian rhythm</strong> (~28 days). It is regulated by hormones from the pituitary gland and ovaries. Stern &amp; McClintock (1998) found evidence of menstrual synchrony — women living together may synchronise cycles via pheromones, though this is debated.
      </div>
    </div>
  );
}

// ═══ L9: Endogenous Pacemakers & Exogenous Zeitgebers ═══
function PacemakerZeitgeberSim({ theme }: { theme: Theme }) {
  const [tab, setTab] = useState<'scn' | 'jetlag'>('scn');
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setTab('scn')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'scn' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>🧠 SCN Pathway</button>
        <button onClick={() => setTab('jetlag')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${tab === 'jetlag' ? `${theme.accentButton} text-white` : 'bg-slate-800 text-slate-400 hover:text-white'}`}>✈️ Jet Lag</button>
      </div>
      {tab === 'scn' ? <SCNPathwaySim theme={theme} /> : <JetLagSim theme={theme} />}
    </div>
  );
}

/* SCN Entrainment Network */
function SCNPathwaySim({ theme }: { theme: Theme }) {
  const [light, setLight] = useState(50); // 0=dark, 100=bright
  const isDark = light < 30;
  const melatonin = Math.max(0, Math.min(1, 1 - light / 100));
  const scnActive = light > 30;

  const nodes = [
    { label: '👁️ Retina', x: 10, y: 50, detail: 'Specialised retinal ganglion cells detect light levels (especially blue light ~480nm). These photoreceptors contain melanopsin and are distinct from rods/cones used for vision.' },
    { label: '🔗 Retinohypothalamic Tract', x: 30, y: 35, detail: 'This dedicated nerve pathway carries light information directly from the retina to the SCN. It bypasses the visual cortex entirely — this is why even some blind people can entrain circadian rhythms.' },
    { label: '🧠 SCN', x: 50, y: 50, detail: 'The Suprachiasmatic Nucleus — a tiny cluster of ~20,000 neurons in the hypothalamus. It is the MASTER CLOCK. Ralph et al. (1990) proved this by transplanting SCN tissue between hamsters, transferring the donor\'s rhythm.' },
    { label: '🟣 Pineal Gland', x: 70, y: 35, detail: 'The pineal gland receives signals from the SCN. In DARKNESS, the SCN signals the pineal to produce melatonin. In LIGHT, melatonin production is suppressed.' },
    { label: '💤 Melatonin', x: 90, y: 50, detail: 'Melatonin is a hormone that induces drowsiness and lowers body temperature. It is the chemical messenger of darkness. Exogenous melatonin supplements are used for jet lag treatment.' },
  ];

  const [selectedNode, setSelectedNode] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">🧠 <strong>SCN Pathway:</strong> Adjust the light level to see how the retina → SCN → pineal → melatonin pathway activates or deactivates.</p>
      <div className={`rounded-xl p-4 border ${isDark ? 'border-indigo-500/40 bg-indigo-950/30' : 'border-amber-500/40 bg-amber-950/10'} transition-all duration-500`}>
        <svg viewBox="0 0 100 70" className="w-full h-36">
          {/* Connection lines */}
          {nodes.slice(0, -1).map((n, i) => {
            const next = nodes[i + 1];
            const active = i < 2 ? scnActive : isDark; // First connections active in light (signal travels), last ones active in dark (melatonin produced)
            return <line key={i} x1={n.x} y1={n.y} x2={next.x} y2={next.y} stroke={active ? (isDark ? '#818cf8' : '#fbbf24') : '#334155'} strokeWidth={active ? 1.2 : 0.5} strokeDasharray={active ? 'none' : '2 2'} />;
          })}
          {/* Nodes */}
          {nodes.map((n, i) => {
            const isActive = i < 3 ? scnActive : isDark;
            return (
              <g key={i} onClick={() => setSelectedNode(selectedNode === i ? null : i)} className="cursor-pointer">
                <circle cx={n.x} cy={n.y} r={selectedNode === i ? 6 : 4.5} fill={isActive ? (isDark ? '#818cf8' : '#fbbf24') : '#475569'} opacity={isActive ? 0.9 : 0.4}>
                  {isActive && <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />}
                </circle>
                <text x={n.x} y={n.y - 7} textAnchor="middle" className={`text-[3px] font-bold ${isActive ? (isDark ? 'fill-indigo-300' : 'fill-amber-300') : 'fill-slate-600'}`}>{n.label}</text>
              </g>
            );
          })}
        </svg>
        {/* Light slider */}
        <div className="flex items-center gap-3 mt-2">
          <Moon className="w-4 h-4 text-indigo-400" />
          <input type="range" min="0" max="100" value={light} onChange={e => setLight(Number(e.target.value))} className="flex-1 h-3 rounded-full appearance-none cursor-pointer" style={{ background: `linear-gradient(to right, #1e1b4b, #fbbf24)` }} />
          <Sun className="w-4 h-4 text-amber-400" />
        </div>
        {/* Melatonin output */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-slate-500">Melatonin Output:</span>
          <div className="flex-1 mx-3 h-3 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full transition-all duration-500" style={{ width: `${melatonin * 100}%` }} />
          </div>
          <span className={`text-xs font-mono font-bold ${isDark ? 'text-indigo-400' : 'text-slate-500'}`}>{(melatonin * 100).toFixed(0)}%</span>
        </div>
      </div>
      {selectedNode !== null && (
        <div className={`rounded-xl p-3 border ${theme.accentBorder} bg-slate-900/60 animate-fadeIn`}>
          <p className={`text-xs font-bold ${theme.accentText} mb-1`}>{nodes[selectedNode].label}</p>
          <p className="text-sm text-slate-300">{nodes[selectedNode].detail}</p>
        </div>
      )}
      <div className="rounded-xl p-3 border border-slate-700 bg-slate-900/40 text-xs text-slate-400">
        📚 <strong>Key pathway:</strong> Retina → Retinohypothalamic tract → SCN → Pineal gland → Melatonin. Light SUPPRESSES melatonin. Darkness PROMOTES it. This is why light is the principal exogenous zeitgeber.
      </div>
    </div>
  );
}

/* Jet Lag Recovery Simulator */
function JetLagSim({ theme }: { theme: Theme }) {
  const [zones, setZones] = useState(8); // time zones crossed
  const [recoveryDay, setRecoveryDay] = useState(0);
  const [useMelatonin, setUseMelatonin] = useState(false);
  const [useBrightLight, setUseBrightLight] = useState(false);
  // Recovery rate: ~1 hr/day naturally, faster with aids
  const rate = 1 + (useMelatonin ? 0.5 : 0) + (useBrightLight ? 0.5 : 0);
  const recovered = Math.min(zones, recoveryDay * rate);
  const misalignment = Math.max(0, zones - recovered);
  const pctRecovered = zones > 0 ? (recovered / zones) * 100 : 100;
  const symptoms = misalignment > 5 ? 'Severe: fatigue, insomnia, cognitive impairment, gastrointestinal distress' : misalignment > 2 ? 'Moderate: daytime drowsiness, difficulty concentrating, mild nausea' : misalignment > 0 ? 'Mild: slight fatigue, sleep onset difficulty' : 'Fully recovered ✓';

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">✈️ <strong>Jet Lag Recovery:</strong> Set time zones crossed, then advance recovery days. Toggle melatonin and bright light therapy to speed re-entrainment.</p>
      <div className={`rounded-xl p-4 border ${theme.accentBorder} bg-slate-900/60`}>
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-[10px] text-slate-500">Time Zones Crossed</p>
            <p className={`text-2xl font-bold ${theme.accentText}`}>{zones}h</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-500">Misalignment</p>
            <p className={`text-2xl font-bold font-mono ${misalignment > 3 ? 'text-red-400' : misalignment > 0 ? 'text-amber-400' : 'text-green-400'}`}>{misalignment.toFixed(1)}h</p>
          </div>
        </div>
        {/* Dual clocks */}
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div className="text-center rounded-lg bg-slate-800/60 p-2">
            <p className="text-[9px] text-slate-500">Body Clock</p>
            <p className="text-lg font-mono font-bold text-slate-300">{String(Math.floor((12 + misalignment) % 24)).padStart(2, '0')}:00</p>
          </div>
          <div className="text-center rounded-lg bg-slate-800/60 p-2">
            <p className="text-[9px] text-slate-500">Local Time</p>
            <p className="text-lg font-mono font-bold text-green-400">12:00</p>
          </div>
        </div>
        {/* Recovery progress */}
        <div className="h-4 rounded-full bg-slate-800 overflow-hidden">
          <div className="h-full bg-green-500 rounded-full transition-all duration-500" style={{ width: `${pctRecovered}%` }} />
        </div>
        <p className="text-[10px] text-slate-500 mt-1">{pctRecovered.toFixed(0)}% re-entrained | Recovery rate: ~{rate.toFixed(1)}h/day</p>
        {/* Controls */}
        <div className="grid grid-cols-2 gap-2 mt-3">
          <div>
            <label className="text-[10px] text-slate-500">Zones crossed</label>
            <input type="range" min="1" max="12" value={zones} onChange={e => { setZones(Number(e.target.value)); setRecoveryDay(0); }} className="w-full h-2 rounded-full appearance-none cursor-pointer" style={{ background: '#475569' }} />
          </div>
          <div>
            <label className="text-[10px] text-slate-500">Recovery Day {recoveryDay}</label>
            <input type="range" min="0" max="20" value={recoveryDay} onChange={e => setRecoveryDay(Number(e.target.value))} className="w-full h-2 rounded-full appearance-none cursor-pointer" style={{ background: '#475569' }} />
          </div>
        </div>
      </div>
      {/* Treatment toggles */}
      <div className="grid grid-cols-2 gap-2">
        <button onClick={() => setUseMelatonin(!useMelatonin)} className={`rounded-xl p-3 border text-left text-xs transition ${useMelatonin ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300' : 'border-slate-700 text-slate-400'}`}>
          <span className="font-semibold">💊 Melatonin</span>
          <span className="block text-[10px] mt-0.5">{useMelatonin ? 'Active (+0.5h/day)' : 'Take at destination bedtime'}</span>
        </button>
        <button onClick={() => setUseBrightLight(!useBrightLight)} className={`rounded-xl p-3 border text-left text-xs transition ${useBrightLight ? 'border-amber-500/40 bg-amber-500/10 text-amber-300' : 'border-slate-700 text-slate-400'}`}>
          <span className="font-semibold">☀️ Bright Light</span>
          <span className="block text-[10px] mt-0.5">{useBrightLight ? 'Active (+0.5h/day)' : 'Morning exposure at destination'}</span>
        </button>
      </div>
      {/* Symptoms */}
      <div className={`rounded-xl p-3 border ${misalignment > 3 ? 'border-red-500/30 bg-red-500/5' : misalignment > 0 ? 'border-amber-500/30 bg-amber-500/5' : 'border-green-500/30 bg-green-500/5'}`}>
        <p className={`text-xs font-bold ${misalignment > 3 ? 'text-red-300' : misalignment > 0 ? 'text-amber-300' : 'text-green-300'}`}>Symptoms: {symptoms}</p>
      </div>
      <div className="rounded-xl p-3 border border-slate-700 bg-slate-900/40 text-xs text-slate-400">
        📚 <strong>Jet lag</strong> occurs because the SCN (endogenous pacemaker) is still set to the departure timezone. Light (principal zeitgeber) gradually re-entrains the clock, but at only ~1h per day. Melatonin supplements and timed bright light exposure accelerate re-entrainment. Eastward travel is harder because it requires ADVANCING the clock (going to bed earlier).
      </div>
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════
   PHASE 4: VISUAL OVERHAUL COMPONENTS
   ═══════════════════════════════════════════════════════════════ */

/* ── Step-by-Step Concept Builder (unique visual per lesson) ── */
function StepByStepReveal({ blocks, theme, isPresentation, lessonId, variant = 1 }: { blocks: string[]; theme: Theme; isPresentation: boolean; lessonId: number; variant?: 1 | 2 }) {
  const [revealed, setRevealed] = useState(0);
  const [activeIndex, setActiveIndex] = useState(-1);
  const v2 = variant === 2;

  const revealNext = () => { const n = Math.min(revealed + 1, blocks.length); setRevealed(n); setActiveIndex(n - 1); };
  const showAll = () => { setRevealed(blocks.length); setActiveIndex(blocks.length - 1); };
  const resetReveal = () => { setRevealed(0); setActiveIndex(-1); };
  const allRevealed = revealed >= blocks.length;
  const pick = (i: number) => { if (i < revealed) setActiveIndex(i); };

  const hexMap: Record<string, string> = {
    'text-cyan-400': '#22d3ee', 'text-amber-400': '#fbbf24', 'text-orange-400': '#fb923c',
    'text-red-400': '#f87171', 'text-yellow-400': '#facc15', 'text-teal-400': '#2dd4bf',
    'text-purple-400': '#c084fc', 'text-slate-300': '#cbd5e1', 'text-emerald-400': '#34d399',
  };
  const hex = hexMap[theme.accentText] || '#22d3ee';

  /* Variant 2 uses rounded-lg (angular) nodes instead of rounded-full (circular) */
  const nodeRadius = v2 ? 'rounded-lg' : 'rounded-full';
  /* Variant 2 uses dashed borders on nodes */
  const borderStyle = v2 ? 'border-dashed' : '';

  /* node button classes */
  const nc = (i: number) =>
    i === activeIndex ? `${theme.accentBorder} ${theme.accentBg} scale-110 cursor-pointer ${borderStyle}`
    : i < revealed ? `border-green-500/40 bg-green-500/10 cursor-pointer hover:scale-105 ${borderStyle}`
    : `border-slate-700 bg-slate-900/80 cursor-not-allowed opacity-40 ${borderStyle}`;
  /* node inline glow style */
  const gs = (i: number): Record<string, string> =>
    i === activeIndex ? { boxShadow: v2 ? `0 0 24px ${hex}35, inset 0 0 12px ${hex}15` : `0 0 30px ${hex}50` } : {};
  /* node text color */
  const tc = (i: number) => i === activeIndex ? theme.accentText : i < revealed ? 'text-green-400' : 'text-slate-600';

  const sz = isPresentation ? 360 : 250;
  const nodeSz = isPresentation ? 64 : 48;
  /* Variant 2 rotates the decorative backdrop 180° */
  const spinDir = v2 ? 'reverse' : 'normal';

  /* ── 9 thematically unique interactive visuals ── */
  const renderVisual = () => {
    switch (lessonId) {

      /* L1: Nervous System — Concentric rounded rectangles (hierarchy) */
      case 1: {
        const labels = v2 ? ['Glands', 'Hormones', 'Feedback', '🎯'] : ['NS', 'PNS', 'ANS', '⚡'];
        const insets = v2 ? ['50%', '34%', '17%', '0%'] : ['0%', '17%', '34%', '50%'];
        const cornerR = v2 ? 'rounded-xl' : 'rounded-2xl';
        return (
          <div className="relative" style={{ width: sz, height: sz }}>
            <div className={`absolute inset-2 ${cornerR} border border-dashed border-slate-800/40`} style={{ animation: `spin 60s linear infinite`, animationDirection: spinDir }} />
            {[0, 1, 2, 3].map(i => (
              <button key={i} onClick={() => pick(i)} className={`absolute ${cornerR} border-2 transition-all duration-500 flex ${v2 ? 'items-start justify-center pt-3' : 'items-end justify-center pb-3'} ${nc(i)}`} style={{ inset: insets[i], zIndex: v2 ? (4 - i) : i, ...gs(i) }}>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${tc(i)}`}>{labels[i]}</span>
              </button>
            ))}
          </div>
        );
      }

      /* L2: Neurons — Horizontal chain / Vertical chain */
      case 2: {
        const icons = v2 ? ['🔓', '📡', '💊', '🔁'] : ['◉', '⟶', '≋', '⚡'];
        if (v2) {
          /* Variant 2: vertical stack */
          return (
            <div className="flex flex-col items-center" style={{ height: sz }}>
              {[0, 1, 2, 3].flatMap(i => {
                const els = [];
                if (i > 0) els.push(<div key={`c${i}`} className="w-0.5 flex-1 rounded-full transition-all duration-700" style={{ background: i < revealed ? hex : '#334155' }} />);
                els.push(
                  <button key={i} onClick={() => pick(i)} className={`shrink-0 ${nodeRadius} border-2 flex items-center justify-center transition-all duration-500 ${nc(i)}`} style={{ width: nodeSz, height: nodeSz, ...gs(i) }}>
                    <span className={`${isPresentation ? 'text-lg' : 'text-sm'} ${tc(i)}`}>{icons[i]}</span>
                  </button>
                );
                return els;
              })}
            </div>
          );
        }
        return (
          <div className="flex items-center" style={{ width: sz }}>
            {[0, 1, 2, 3].flatMap(i => {
              const els = [];
              if (i > 0) els.push(<div key={`c${i}`} className="h-0.5 flex-1 rounded-full transition-all duration-700" style={{ background: i < revealed ? hex : '#334155' }} />);
              els.push(
                <button key={i} onClick={() => pick(i)} className={`shrink-0 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${nc(i)}`} style={{ width: nodeSz, height: nodeSz, ...gs(i) }}>
                  <span className={`${isPresentation ? 'text-xl' : 'text-base'} ${tc(i)}`}>{icons[i]}</span>
                </button>
              );
              return els;
            })}
          </div>
        );
      }

      /* L3: Localisation — Brain quadrants / Horizontal brain strip */
      case 3: {
        if (v2) {
          /* Variant 2: horizontal strip with 4 labelled regions */
          const labels = ['Motor', 'Sensory', "Broca's", "Wernicke's"];
          return (
            <div className="flex items-stretch gap-2" style={{ width: sz, height: sz * 0.45 }}>
              {[0, 1, 2, 3].map(i => (
                <button key={i} onClick={() => pick(i)} className={`flex-1 ${nodeRadius} border-2 flex flex-col items-center justify-center gap-1 transition-all duration-500 ${nc(i)}`} style={gs(i)}>
                  <span className={`${isPresentation ? 'text-2xl' : 'text-xl'} ${tc(i)}`}>{['🏃', '✋', '🗣️', '👂'][i]}</span>
                  <span className={`text-[9px] font-bold uppercase tracking-widest ${tc(i)}`}>{labels[i]}</span>
                </button>
              ))}
            </div>
          );
        }
        const labels = ['Frontal', 'Parietal', 'Occipital', 'Temporal'];
        const corners = ['rounded-tl-full', 'rounded-tr-full', 'rounded-bl-full', 'rounded-br-full'];
        const positions = ['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'];
        const labelPos = ['top-[30%] left-[20%]', 'top-[30%] right-[20%]', 'bottom-[30%] left-[20%]', 'bottom-[30%] right-[20%]'];
        return (
          <div className="relative rounded-full" style={{ width: sz, height: sz }}>
            <div className="absolute inset-0 rounded-full border border-dashed border-slate-800/40 animate-[spin_45s_linear_infinite]" />
            <div className="absolute top-1 bottom-1 left-1/2 w-px bg-slate-700/60 z-10" />
            <div className="absolute left-1 right-1 top-1/2 h-px bg-slate-700/60 z-10" />
            {[0, 1, 2, 3].map(i => (
              <button key={i} onClick={() => pick(i)} className={`absolute w-[calc(50%-2px)] h-[calc(50%-2px)] ${positions[i]} ${corners[i]} border-2 transition-all duration-500 ${nc(i)}`} style={gs(i)}>
                <span className={`absolute ${labelPos[i]} text-[10px] font-bold uppercase tracking-widest ${tc(i)}`}>{labels[i]}</span>
              </button>
            ))}
          </div>
        );
      }

      /* L4: Plasticity — Diamond network / Square network */
      case 4: {
        const coords = v2
          ? [{ cx: 25, cy: 25 }, { cx: 75, cy: 25 }, { cx: 25, cy: 75 }, { cx: 75, cy: 75 }]
          : [{ cx: 50, cy: 10 }, { cx: 10, cy: 50 }, { cx: 90, cy: 50 }, { cx: 50, cy: 90 }];
        return (
          <div className="relative" style={{ width: sz, height: sz }}>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              {[[0,1],[0,2],[1,3],[2,3],[0,3],[1,2]].map(([a,b], k) => (
                <line key={k} x1={coords[a].cx} y1={coords[a].cy} x2={coords[b].cx} y2={coords[b].cy}
                  stroke={Math.min(a,b) < revealed ? hex : '#334155'} strokeWidth="0.8" opacity="0.35"
                  strokeDasharray={v2 ? '4 3' : 'none'} />
              ))}
            </svg>
            <div className={`absolute ${v2 ? 'rounded-lg' : 'rounded-full'} border border-dashed border-slate-800/30`} style={{ inset: '15%', animation: `spin 50s linear infinite`, animationDirection: spinDir }} />
            {coords.map((c, i) => (
              <button key={i} onClick={() => pick(i)} className={`absolute ${nodeRadius} border-2 flex items-center justify-center transition-all duration-500 z-10 ${nc(i)}`}
                style={{ width: nodeSz, height: nodeSz, left: `${c.cx}%`, top: `${c.cy}%`, transform: 'translate(-50%,-50%)', ...gs(i) }}>
                <span className={`text-xs font-bold ${tc(i)}`}>{v2 ? ['🧠', '✂️', '🚕', '🔄'][i] : String(i + 1)}</span>
              </button>
            ))}
          </div>
        );
      }

      /* L5: Split Brain — Circle bisected / Horizontal bisected */
      case 5: {
        if (v2) {
          /* Variant 2: horizontally bisected — top vs bottom */
          const labels = ['Visual', 'Tactile', 'Words', 'Faces'];
          const positions = ['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'];
          return (
            <div className="relative" style={{ width: sz, height: sz }}>
              <div className="absolute inset-0 rounded-2xl border border-slate-700/40" />
              <div className="absolute left-3 right-3 top-1/2 h-[3px] rounded-full z-20" style={{ background: `linear-gradient(to right, transparent, ${hex}60, transparent)` }} />
              <span className="absolute left-3 top-[25%] -translate-y-1/2 text-[9px] font-bold text-slate-500 tracking-widest z-30 -rotate-90">LEFT EYE</span>
              <span className="absolute right-3 top-[75%] -translate-y-1/2 text-[9px] font-bold text-slate-500 tracking-widest z-30 -rotate-90">RIGHT EYE</span>
              {[0, 1, 2, 3].map(i => (
                <button key={i} onClick={() => pick(i)} className={`absolute w-[calc(50%-3px)] h-[calc(50%-3px)] ${positions[i]} rounded-lg border-2 transition-all duration-500 flex flex-col items-center justify-center gap-1 z-10 ${nc(i)}`} style={gs(i)}>
                  <span className={`${isPresentation ? 'text-xl' : 'text-lg'} ${tc(i)}`}>{['👁️', '🤚', '📝', '😶'][i]}</span>
                  <span className={`text-[9px] font-bold uppercase tracking-widest ${tc(i)}`}>{labels[i]}</span>
                </button>
              ))}
            </div>
          );
        }
        const labels = ['L₁', 'R₁', 'L₂', 'R₂'];
        const positions = ['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'];
        const corners = ['rounded-tl-full', 'rounded-tr-full', 'rounded-bl-full', 'rounded-br-full'];
        return (
          <div className="relative" style={{ width: sz, height: sz }}>
            <div className="absolute inset-0 rounded-full border border-slate-700/40" />
            <div className="absolute top-3 bottom-3 left-1/2 w-[3px] rounded-full z-20" style={{ background: `linear-gradient(to bottom, transparent, ${hex}60, transparent)` }} />
            <span className="absolute top-3 left-[25%] -translate-x-1/2 text-[9px] font-bold text-slate-500 tracking-widest z-30">LEFT</span>
            <span className="absolute top-3 left-[75%] -translate-x-1/2 text-[9px] font-bold text-slate-500 tracking-widest z-30">RIGHT</span>
            {[0, 1, 2, 3].map(i => (
              <button key={i} onClick={() => pick(i)} className={`absolute w-[calc(50%-3px)] h-[calc(50%-2px)] ${positions[i]} ${corners[i]} border-2 transition-all duration-500 flex items-center justify-center z-10 ${nc(i)}`} style={gs(i)}>
                <span className={`text-sm font-bold ${tc(i)}`}>{labels[i]}</span>
              </button>
            ))}
          </div>
        );
      }

      /* L6: Brain Investigation — 2×2 grid / Vertical stack */
      case 6: {
        const labels = v2 ? ['Strength 1', 'Strength 2', 'Strength 3', 'Strength 4'] : ['fMRI', 'EEG', 'ERPs', 'Post-M'];
        const icons = v2 ? [Search, Eye, Zap, Scissors] : [Brain, Brain, Brain, Brain];
        if (v2) {
          /* Variant 2: horizontal row of tall tiles */
          return (
            <div className="flex gap-3 items-stretch" style={{ width: sz, height: sz * 0.55 }}>
              {[0, 1, 2, 3].map(i => {
                const Ic = icons[i];
                return (
                  <button key={i} onClick={() => pick(i)} className={`flex-1 ${nodeRadius} border-2 flex flex-col items-center justify-center gap-2 transition-all duration-500 ${nc(i)}`} style={gs(i)}>
                    <Ic className={`${isPresentation ? 'w-7 h-7' : 'w-5 h-5'} ${tc(i)}`} />
                    <span className={`text-[9px] font-bold uppercase tracking-widest text-center leading-tight ${tc(i)}`}>{labels[i]}</span>
                  </button>
                );
              })}
            </div>
          );
        }
        return (
          <div className="grid grid-cols-2 gap-3" style={{ width: sz, height: sz }}>
            {[0, 1, 2, 3].map(i => (
              <button key={i} onClick={() => pick(i)} className={`rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all duration-500 ${nc(i)}`} style={gs(i)}>
                <Brain className={`${isPresentation ? 'w-8 h-8' : 'w-6 h-6'} ${tc(i)}`} />
                <span className={`text-[10px] font-bold uppercase tracking-widest ${tc(i)}`}>{labels[i]}</span>
              </button>
            ))}
          </div>
        );
      }

      /* L7: Circadian Rhythms — Clock face / Timeline strip */
      case 7: {
        if (v2) {
          /* Variant 2: horizontal timeline ribbon */
          const labels = ['🌡️ Temp', '🏭 Shift', '💊 Chrono', '🔬 Eval'];
          return (
            <div className="flex flex-col items-center gap-3 w-full" style={{ maxWidth: sz }}>
              <div className="w-full flex items-center">
                {[0, 1, 2, 3].flatMap(i => {
                  const els = [];
                  if (i > 0) els.push(<div key={`l${i}`} className="h-0.5 flex-1 rounded-full transition-all duration-700" style={{ background: i < revealed ? hex : '#334155' }} />);
                  els.push(
                    <button key={i} onClick={() => pick(i)} className={`shrink-0 ${nodeRadius} border-2 flex items-center justify-center transition-all duration-500 ${nc(i)}`} style={{ width: nodeSz, height: nodeSz, ...gs(i) }}>
                      <span className={`text-xs font-bold ${tc(i)}`}>{i + 1}</span>
                    </button>
                  );
                  return els;
                })}
              </div>
              <div className="flex w-full justify-between px-1">
                {labels.map((l, i) => <span key={i} className={`text-[9px] font-bold uppercase tracking-wider ${tc(i)}`}>{l}</span>)}
              </div>
            </div>
          );
        }
        const clockLabels = ['12', '3', '6', '9'];
        const angles = [0, 90, 180, 270];
        const r = sz / 2 - (isPresentation ? 40 : 30);
        return (
          <div className="relative" style={{ width: sz, height: sz }}>
            <div className="absolute inset-4 rounded-full border border-dashed border-slate-800/40" />
            <div className="absolute inset-[15%] rounded-full border border-slate-800/20" />
            <div className="absolute top-1/2 left-1/2 w-2.5 h-2.5 rounded-full -translate-x-1/2 -translate-y-1/2 z-20" style={{ background: hex }} />
            {angles.map((angle, i) => {
              const rad = ((angle - 90) * Math.PI) / 180;
              return (
                <button key={i} onClick={() => pick(i)} className={`absolute rounded-full border-2 flex items-center justify-center transition-all duration-500 z-10 ${nc(i)}`}
                  style={{ width: nodeSz, height: nodeSz, left: sz / 2 + r * Math.cos(rad) - nodeSz / 2, top: sz / 2 + r * Math.sin(rad) - nodeSz / 2, ...gs(i) }}>
                  <span className={`text-xs font-bold ${tc(i)}`}>{clockLabels[i]}</span>
                </button>
              );
            })}
          </div>
        );
      }

      /* L8: Infradian/Ultradian — Stacked waves / Ring of stages */
      case 8: {
        if (v2) {
          /* Variant 2: circular arrangement for sleep stages */
          const labels = ['NREM 1-2', 'NREM 3-4', 'REM', 'BRAC'];
          const angles = [0, 90, 180, 270];
          const r = sz / 2 - (isPresentation ? 40 : 30);
          return (
            <div className="relative" style={{ width: sz, height: sz }}>
              <div className="absolute inset-[10%] rounded-lg border border-dashed border-slate-800/30" style={{ animation: `spin 55s linear infinite`, animationDirection: spinDir }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <Moon className={`${isPresentation ? 'w-6 h-6' : 'w-5 h-5'} text-slate-600`} />
              </div>
              {angles.map((angle, i) => {
                const rad = ((angle - 90) * Math.PI) / 180;
                return (
                  <button key={i} onClick={() => pick(i)} className={`absolute ${nodeRadius} border-2 flex flex-col items-center justify-center gap-0.5 transition-all duration-500 z-10 ${nc(i)}`}
                    style={{ width: nodeSz + 12, height: nodeSz + 12, left: sz / 2 + r * Math.cos(rad) - (nodeSz + 12) / 2, top: sz / 2 + r * Math.sin(rad) - (nodeSz + 12) / 2, ...gs(i) }}>
                    <span className={`text-[9px] font-bold uppercase tracking-widest ${tc(i)}`}>{labels[i]}</span>
                  </button>
                );
              })}
            </div>
          );
        }
        const waveLabels = ['Infradian', 'Monthly', 'Ultradian', 'Stages'];
        const wavePaths = [
          'M0,10 Q20,0 40,10 T80,10',
          'M0,10 Q10,0 20,10 T40,10 T60,10 T80,10',
          'M0,10 Q5,0 10,10 T20,10 T30,10 T40,10 T50,10 T60,10 T70,10 T80,10',
          'M0,10 Q3,2 6,10 T12,10 T18,10 T24,10 T30,10 T36,10 T42,10 T48,10 T54,10 T60,10 T66,10 T72,10 T78,10',
        ];
        return (
          <div className="flex flex-col gap-3 w-full" style={{ maxWidth: sz }}>
            {[0, 1, 2, 3].map(i => (
              <button key={i} onClick={() => pick(i)} className={`rounded-lg border-2 flex items-center gap-4 transition-all duration-500 ${isPresentation ? 'px-5 py-4' : 'px-4 py-3'} ${nc(i)}`} style={gs(i)}>
                <svg viewBox="0 0 80 20" className={isPresentation ? 'w-20 h-8' : 'w-14 h-6'} style={{ flexShrink: 0 }}>
                  <path d={wavePaths[i]} fill="none" stroke={i === activeIndex ? hex : i < revealed ? '#22c55e' : '#475569'} strokeWidth="2" />
                </svg>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${tc(i)}`}>{waveLabels[i]}</span>
              </button>
            ))}
          </div>
        );
      }

      /* L9: Pacemakers — Hub+satellites / Linear pathway */
      case 9: {
        if (v2) {
          /* Variant 2: vertical pathway (light → SCN → pineal → melatonin) */
          const labels = ['☀️ Light', '🧠 SCN', '🔮 Pineal', '💤 Melatonin'];
          return (
            <div className="flex flex-col items-center" style={{ height: sz }}>
              {[0, 1, 2, 3].flatMap(i => {
                const els = [];
                if (i > 0) els.push(
                  <div key={`c${i}`} className="w-0.5 flex-1 rounded-full transition-all duration-700" style={{ background: i < revealed ? hex : '#334155' }}>
                    <div className="w-full h-full" style={i < revealed ? { background: `linear-gradient(to bottom, ${hex}, ${hex}40)` } : {}} />
                  </div>
                );
                els.push(
                  <button key={i} onClick={() => pick(i)} className={`shrink-0 ${nodeRadius} border-2 flex items-center justify-center gap-2 transition-all duration-500 ${nc(i)}`}
                    style={{ width: nodeSz + 40, height: nodeSz, ...gs(i) }}>
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${tc(i)}`}>{labels[i]}</span>
                  </button>
                );
                return els;
              })}
            </div>
          );
        }
        const satAngles = [45, 135, 225, 315];
        const r = sz / 2 - (isPresentation ? 40 : 30);
        const hubSz = isPresentation ? 72 : 52;
        return (
          <div className="relative" style={{ width: sz, height: sz }}>
            <svg className="absolute inset-0 w-full h-full z-0">
              {satAngles.map((angle, i) => {
                const rad = ((angle - 90) * Math.PI) / 180;
                return <line key={i} x1="50%" y1="50%" x2={sz / 2 + r * Math.cos(rad)} y2={sz / 2 + r * Math.sin(rad)}
                  stroke={i < revealed ? hex : '#334155'} strokeWidth="1" opacity="0.4" strokeDasharray={i < revealed ? 'none' : '4 4'} />;
              })}
            </svg>
            <div className="absolute inset-[20%] rounded-full border border-dashed border-slate-800/30 animate-[spin_40s_linear_infinite]" />
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${theme.accentBorder} flex items-center justify-center z-20`}
              style={{ width: hubSz, height: hubSz, background: `${hex}15` }}>
              <span className={`text-[10px] font-bold ${theme.accentText}`}>SCN</span>
            </div>
            {satAngles.map((angle, i) => {
              const rad = ((angle - 90) * Math.PI) / 180;
              return (
                <button key={i} onClick={() => pick(i)} className={`absolute rounded-full border-2 flex items-center justify-center transition-all duration-500 z-10 ${nc(i)}`}
                  style={{ width: nodeSz, height: nodeSz, left: sz / 2 + r * Math.cos(rad) - nodeSz / 2, top: sz / 2 + r * Math.sin(rad) - nodeSz / 2, ...gs(i) }}>
                  <span className={`text-xs font-bold ${tc(i)}`}>{i + 1}</span>
                </button>
              );
            })}
          </div>
        );
      }

      default: return null;
    }
  };

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-2 h-full ${isPresentation ? 'gap-12' : 'gap-8'}`}>
      {/* ── Visual column ── */}
      <div className={`flex flex-col items-center justify-center gap-4 ${v2 ? 'lg:order-2' : ''}`}>
        {renderVisual()}
        {/* Legend */}
        <div className="flex items-center gap-4 text-[10px] text-slate-500 font-mono tracking-widest">
          <span className="flex items-center gap-1.5"><span className={`w-2 h-2 ${v2 ? 'rounded-sm' : 'rounded-full'}`} style={{ background: hex }} /> ACTIVE</span>
          <span className="flex items-center gap-1.5"><span className={`w-2 h-2 ${v2 ? 'rounded-sm' : 'rounded-full'} bg-green-500/50`} /> DONE</span>
          <span className="flex items-center gap-1.5"><span className={`w-2 h-2 ${v2 ? 'rounded-sm' : 'rounded-full'} bg-slate-700`} /> LOCKED</span>
        </div>
        {/* Part indicator */}
        <span className={`text-[10px] font-mono tracking-widest ${theme.accentText} opacity-60`}>PART {variant === 1 ? 'A' : 'B'}</span>
      </div>

      {/* ── Detail column ── */}
      <div className={`flex flex-col justify-center gap-4 ${v2 ? 'lg:order-1' : ''}`}>
        {activeIndex >= 0 ? (
          <div key={activeIndex} className={`glass-panel ${v2 ? 'rounded-xl' : 'rounded-2xl'} border ${v2 ? 'border-t-2 border-l border-r border-b border-slate-700/40' : ''} ${v2 ? '' : theme.accentBorder} relative overflow-hidden animate-fadeIn ${isPresentation ? 'p-8' : 'p-5'}`}
            style={v2 ? { borderTopColor: hex } : {}}>
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className={`shrink-0 rounded-xl flex items-center justify-center ${theme.accentBg} ${theme.accentText} ${isPresentation ? 'w-12 h-12' : 'w-10 h-10'}`}>
                <span className="font-bold">{activeIndex + 1}</span>
              </div>
              <p className={`text-xs font-bold uppercase tracking-widest ${theme.accentText}`}>Concept {activeIndex + 1} of {blocks.length}</p>
            </div>
            {/* Content */}
            <p className={`text-slate-200 leading-relaxed ${isPresentation ? 'text-lg' : 'text-sm'}`}>{blocks[activeIndex]}</p>
            {/* Progress dots */}
            <div className="flex items-center gap-2 mt-5 pt-3 border-t border-slate-700/30">
              {blocks.map((_, i) => (
                <button key={i} onClick={() => pick(i)} className={`rounded-full transition-all duration-300 ${isPresentation ? 'h-2.5' : 'h-2'} ${
                  i === activeIndex ? `${theme.accentButton.split(' ')[0]} ${isPresentation ? 'w-10' : 'w-8'}`
                  : i < revealed ? `bg-green-500/40 hover:bg-green-500/60 ${isPresentation ? 'w-6' : 'w-5'}`
                  : `bg-slate-700 ${isPresentation ? 'w-6' : 'w-5'}`
                }`} />
              ))}
              <span className={`ml-auto text-xs font-mono ${allRevealed ? 'text-green-400' : 'text-slate-500'}`}>
                {allRevealed ? '✓ Complete' : `${revealed}/${blocks.length}`}
              </span>
            </div>
          </div>
        ) : (
          <div className="glass-panel rounded-2xl border border-slate-700/40 flex flex-col items-center justify-center text-center p-8 min-h-[180px]">
            <div className={`rounded-2xl flex items-center justify-center ${theme.accentBg} ${theme.accentText} mb-4 ${isPresentation ? 'w-16 h-16' : 'w-14 h-14'}`}>
              <Lightbulb className={isPresentation ? 'w-8 h-8' : 'w-6 h-6'} />
            </div>
            <p className={`text-slate-200 font-semibold ${isPresentation ? 'text-xl' : 'text-base'}`}>Ready to Build</p>
            <p className="text-slate-500 text-xs mt-1 max-w-xs">Click &quot;Reveal Next&quot; to uncover key concepts</p>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3">
          {!allRevealed ? (
            <>
              <button onClick={revealNext} className={`${theme.accentButton} text-white font-semibold rounded-xl transition-all shadow-lg ${isPresentation ? 'px-8 py-4 text-lg' : 'px-5 py-2.5 text-sm'}`}>
                Reveal Next ↓
              </button>
              <button onClick={showAll} className={`bg-slate-700 hover:bg-slate-600 text-slate-300 font-medium rounded-xl transition-all ${isPresentation ? 'px-6 py-4 text-lg' : 'px-4 py-2.5 text-sm'}`}>
                Show All
              </button>
            </>
          ) : (
            <button onClick={resetReveal} className="bg-slate-700 hover:bg-slate-600 text-slate-300 font-medium rounded-xl transition-all px-4 py-2.5 text-sm inline-flex items-center gap-2">
              <RefreshCw className="w-4 h-4" /> Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Evidence Gallery (Gallery → Zoom) ────────────────────────── */
function EvidenceGallery({ evidence, theme, isPresentation }: { evidence: { study: string; finding: string; eval: string }[]; theme: Theme; isPresentation: boolean }) {
  const [expanded, setExpanded] = useState<number | null>(null);

  if (expanded !== null) {
    const e = evidence[expanded];
    return (
      <div className="animate-expandIn">
        <button
          onClick={() => setExpanded(null)}
          className={`mb-4 inline-flex items-center gap-2 text-sm font-medium ${theme.accentText} hover:underline`}
        >
          <ChevronLeft className="w-4 h-4" /> Back to gallery
        </button>
        <div className={`rounded-2xl border backdrop-blur-sm ${theme.accentBorder} bg-gradient-to-br ${theme.gradient} via-slate-900/80 to-slate-900/80 ${isPresentation ? 'p-8' : 'p-5'}`}>
          {/* Study header */}
          <div className="flex items-start gap-3 mb-4">
            <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${theme.accentBg} ${theme.accentText}`}>
              <Search className="w-5 h-5" />
            </div>
            <div>
              <p className={`font-bold ${theme.accentText} ${isPresentation ? 'text-2xl' : 'text-lg'}`}>{e.study}</p>
              <p className="text-xs text-slate-500 uppercase tracking-widest mt-0.5">Research Study {expanded + 1} of {evidence.length}</p>
            </div>
          </div>
          {/* Finding section */}
          <div className="rounded-xl bg-slate-800/60 border border-slate-700/50 p-4 mb-3">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Key Finding
            </p>
            <p className={`text-slate-200 leading-relaxed ${isPresentation ? 'text-lg' : 'text-sm'}`}>{e.finding}</p>
          </div>
          {/* Evaluation section */}
          <div className="rounded-xl bg-slate-800/60 border border-slate-700/50 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1.5 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" /> Evaluation
            </p>
            <p className={`text-slate-300 leading-relaxed ${isPresentation ? 'text-lg' : 'text-sm'}`}>{e.eval}</p>
          </div>
        </div>
        {/* Navigation between studies */}
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={() => setExpanded(expanded > 0 ? expanded - 1 : evidence.length - 1)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-slate-300 inline-flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" /> Prev study
          </button>
          <div className="flex gap-2">
            {evidence.map((_, i) => (
              <button key={i} onClick={() => setExpanded(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${i === expanded ? theme.accentButton.split(' ')[0] : 'bg-slate-600 hover:bg-slate-500'}`} />
            ))}
          </div>
          <button
            onClick={() => setExpanded(expanded < evidence.length - 1 ? expanded + 1 : 0)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-slate-300 inline-flex items-center gap-1"
          >
            Next study <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Scrolling data ticker — inspired by StockMarketLedger */}
      <div className="mb-3 bg-black/40 border border-slate-800/50 rounded-lg overflow-hidden h-7 flex items-center relative">
        <div className="animate-ticker flex gap-8 text-xs font-mono whitespace-nowrap px-4">
          {evidence.map((e, i) => (
            <span key={i} className={`${theme.accentText} opacity-70`}>◆ {e.study}</span>
          ))}
          {evidence.map((e, i) => (
            <span key={`dup-${i}`} className={`${theme.accentText} opacity-70`}>◆ {e.study}</span>
          ))}
        </div>
      </div>
      <p className="text-sm text-slate-400 mb-3">Click a study card to explore its findings and evaluation in detail.</p>
      <div className={`grid ${evidence.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-3`}>
        {evidence.map((e, i) => (
          <button
            key={i}
            onClick={() => setExpanded(i)}
            className={`group text-left rounded-xl border ${theme.accentBorder} glass-panel hover:bg-gradient-to-br hover:${theme.gradient} hover:via-slate-900/80 hover:to-slate-900/80 transition-all duration-300 hover:shadow-lg hover:shadow-current/5 hover:scale-[1.02] ${isPresentation ? 'p-6' : 'p-4'}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${theme.accentBg} ${theme.accentText} group-hover:scale-110 transition-transform`}>
              <Search className="w-4 h-4" />
            </div>
            <p className={`font-semibold ${theme.accentText} mb-1.5 ${isPresentation ? 'text-lg' : 'text-sm'}`}>{e.study}</p>
            <p className="text-slate-400 text-xs line-clamp-2">{e.finding.slice(0, 80)}…</p>
            <p className={`mt-3 text-xs font-medium ${theme.accentText} opacity-70 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1`}>
              Explore <ChevronRight className="w-3 h-3" />
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Click-to-Reveal Critique Cards ──────────────────────────── */
function ClickToRevealCritique({ strengths, limits, isPresentation }: { strengths: string[]; limits: string[]; isPresentation: boolean }) {
  const [revealedS, setRevealedS] = useState<Set<number>>(new Set());
  const [revealedL, setRevealedL] = useState<Set<number>>(new Set());

  const toggleS = (i: number) => setRevealedS((prev) => { const n = new Set(prev); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const toggleL = (i: number) => setRevealedL((prev) => { const n = new Set(prev); if (n.has(i)) n.delete(i); else n.add(i); return n; });

  const allSRevealed = revealedS.size === strengths.length;
  const allLRevealed = revealedL.size === limits.length;
  const revealAllS = () => setRevealedS(new Set(strengths.map((_, i) => i)));
  const revealAllL = () => setRevealedL(new Set(limits.map((_, i) => i)));

  return (
    <div className={`grid md:grid-cols-2 gap-4 ${isPresentation ? 'gap-6' : ''}`}>
      {/* Strengths Column */}
      <div className="rounded-2xl border border-green-500/20 bg-gradient-to-br from-green-500/5 to-slate-900/80 p-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-green-500 to-green-500/0 rounded-full" />
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-green-500/15 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
            </div>
            <p className={`font-bold text-green-300 ${isPresentation ? 'text-xl' : 'text-sm'}`}>
              Strengths <span className="text-green-500/60 font-normal text-xs">({revealedS.size}/{strengths.length})</span>
            </p>
          </div>
          {!allSRevealed && (
            <button onClick={revealAllS} className="text-xs text-green-400/70 hover:text-green-300 transition-colors">Reveal all</button>
          )}
        </div>
        <div className="space-y-2">
          {strengths.map((s, i) => (
            <button
              key={i}
              onClick={() => toggleS(i)}
              className={`w-full text-left rounded-xl border transition-all duration-300 ${isPresentation ? 'p-4' : 'p-3'} ${
                revealedS.has(i)
                  ? 'border-green-500/30 bg-green-900/15'
                  : 'border-slate-700/40 bg-slate-800/30 hover:border-green-500/20 hover:bg-green-900/5'
              }`}
            >
              {revealedS.has(i) ? (
                <div className="animate-popIn">
                  <p className={`text-slate-200 leading-relaxed ${isPresentation ? 'text-base' : 'text-sm'}`}>
                    <span className="text-green-400 mr-1.5">✓</span>{s}
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-slate-500 shrink-0" />
                  <p className="text-slate-500 text-sm italic">Click to reveal strength {i + 1}</p>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Limitations Column */}
      <div className="rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-500/5 to-slate-900/80 p-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-red-500 to-red-500/0 rounded-full" />
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-red-500/15 flex items-center justify-center">
              <XCircle className="w-4 h-4 text-red-400" />
            </div>
            <p className={`font-bold text-red-300 ${isPresentation ? 'text-xl' : 'text-sm'}`}>
              Limitations <span className="text-red-500/60 font-normal text-xs">({revealedL.size}/{limits.length})</span>
            </p>
          </div>
          {!allLRevealed && (
            <button onClick={revealAllL} className="text-xs text-red-400/70 hover:text-red-300 transition-colors">Reveal all</button>
          )}
        </div>
        <div className="space-y-2">
          {limits.map((l, i) => (
            <button
              key={i}
              onClick={() => toggleL(i)}
              className={`w-full text-left rounded-xl border transition-all duration-300 ${isPresentation ? 'p-4' : 'p-3'} ${
                revealedL.has(i)
                  ? 'border-red-500/30 bg-red-900/15'
                  : 'border-slate-700/40 bg-slate-800/30 hover:border-red-500/20 hover:bg-red-900/5'
              }`}
            >
              {revealedL.has(i) ? (
                <div className="animate-popIn">
                  <p className={`text-slate-200 leading-relaxed ${isPresentation ? 'text-base' : 'text-sm'}`}>
                    <span className="text-red-400 mr-1.5">✗</span>{l}
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-slate-500 shrink-0" />
                  <p className="text-slate-500 text-sm italic">Click to reveal limitation {i + 1}</p>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function LessonSlide({ lesson, slide, isPresentation }: { lesson: Lesson; slide: number; isPresentation: boolean }) {
  const theme = lesson.theme;

  if (slide === 0) {
    return (
      <Slide isPresentation={isPresentation} theme={theme}>
        <div className="min-h-[62vh] flex flex-col justify-center text-center">
          {/* Glowing animated icon with float */}
          <div className="relative mx-auto mb-6 animate-float">
            <div className={`absolute inset-0 ${theme.accentButton.split(' ')[0]} blur-[80px] opacity-25 rounded-full animate-pulseGlow`} />
            <div className={`relative z-10 w-20 h-20 rounded-2xl border-2 flex items-center justify-center ${theme.accentBg} ${theme.accentBorder} ${theme.accentText} shadow-lg`} style={{ '--neon-color': 'rgba(99,102,241,0.3)' } as React.CSSProperties}>
              {lesson.theme.icon}
            </div>
          </div>
          <h1 className={`${isPresentation ? 'text-7xl' : 'text-5xl'} font-extrabold text-white mb-3 tracking-tight`}>{lesson.title}</h1>
          <div className={`h-1 w-32 mx-auto rounded-full ${theme.accentButton.split(' ')[0]} my-4 opacity-60 animate-shimmer`} />
          <p className={`text-xs tracking-[0.4em] uppercase font-semibold ${theme.accentText} opacity-70`}>Biopsychology — {lesson.short}</p>
          <div className="mt-6 inline-flex items-center gap-2 mx-auto px-4 py-2 rounded-full glass-panel text-xs font-mono text-slate-400 tracking-widest">
            <span className={`w-2 h-2 rounded-full ${theme.accentButton.split(' ')[0]} animate-pulse`} />
            LESSON {String(lesson.id).padStart(2, '0')} OF 09
          </div>
        </div>
      </Slide>
    );
  }

  if (slide === 1) {
    return (
      <Slide isPresentation={isPresentation} theme={theme}>
        <PhaseHeader phase="Do Now" title="Retrieval Practice" isPresentation={isPresentation} theme={theme} />
        <DoNowQuiz questions={lesson.doNow} theme={theme} isPresentation={isPresentation} />
      </Slide>
    );
  }

  if (slide === 2 || slide === 3) {
    const blocks = slide === 2 ? lesson.inputA : lesson.inputB;
    return (
      <Slide isPresentation={isPresentation} theme={theme}>
        <PhaseHeader phase="Teacher Input" title={slide === 2 ? 'Concept Builder 1' : 'Concept Builder 2'} isPresentation={isPresentation} theme={theme} />
        <StepByStepReveal blocks={blocks} theme={theme} isPresentation={isPresentation} lessonId={lesson.id} variant={slide === 2 ? 1 : 2} />
      </Slide>
    );
  }

  if (slide === 4) {
    return (
      <Slide isPresentation={isPresentation} theme={theme}>
        <PhaseHeader phase="Knowledge Check" title="5 Quick Checks" isPresentation={isPresentation} theme={theme} />
        <KnowledgeCheck questions={lesson.check} theme={theme} isPresentation={isPresentation} />
      </Slide>
    );
  }

  if (slide === 5) {
    return (
      <Slide isPresentation={isPresentation} theme={theme}>
        <PhaseHeader phase="Matching" title="Key Term Matcher" isPresentation={isPresentation} theme={theme} />
        <MatchingExercise lessonId={lesson.id} theme={theme} isPresentation={isPresentation} />
      </Slide>
    );
  }

  if (slide === 6) {
    const simulations: Record<number, ReactNode> = {
      1: <FightOrFlightSim theme={theme} />,
      2: <SynapseTransmissionSim theme={theme} />,
      3: <BrainRegionMapper theme={theme} />,
      4: <PlasticityScanner theme={theme} />,
      5: <SplitBrainExperiment theme={theme} />,
      6: <BrainScanComparator theme={theme} />,
      7: <CircadianClockSim theme={theme} />,
      8: <SleepStageExplorer theme={theme} />,
      9: <PacemakerZeitgeberSim theme={theme} />,
    };
    return (
      <Slide isPresentation={isPresentation} theme={theme}>
        <PhaseHeader phase="Simulation" title="Interactive Exploration" isPresentation={isPresentation} theme={theme} />
        {simulations[lesson.id]}
      </Slide>
    );
  }

  if (slide === 7) {
    return (
      <Slide isPresentation={isPresentation} theme={theme}>
        <PhaseHeader phase="Scenario" title="Apply Your Knowledge" isPresentation={isPresentation} theme={theme} />
        <ScenarioActivity lessonId={lesson.id} theme={theme} isPresentation={isPresentation} />
      </Slide>
    );
  }

  if (slide === 8) {
    return (
      <Slide isPresentation={isPresentation} theme={theme}>
        <PhaseHeader phase="Application" title="Application Task with Rubric" isPresentation={isPresentation} theme={theme} />
        <ApplicationTaskWithRubric lesson={lesson} theme={theme} isPresentation={isPresentation} />
      </Slide>
    );
  }

  if (slide === 9) {
    return (
      <Slide isPresentation={isPresentation} theme={theme}>
        <PhaseHeader phase="Evidence" title="Research Evidence Grid" isPresentation={isPresentation} theme={theme} />
        <EvidenceGallery evidence={lesson.evidence} theme={theme} isPresentation={isPresentation} />
      </Slide>
    );
  }

  if (slide === 10) {
    return (
      <Slide isPresentation={isPresentation} theme={theme}>
        <PhaseHeader phase="Critique" title="Strengths vs Limitations" isPresentation={isPresentation} theme={theme} />
        <ClickToRevealCritique strengths={lesson.strengths} limits={lesson.limits} isPresentation={isPresentation} />
      </Slide>
    );
  }

  return (
    <Slide isPresentation={isPresentation} theme={theme}>
      <PhaseHeader phase="Exam Practice" title="Extended Writing" isPresentation={isPresentation} theme={theme} />
      <ExamQuestionsWithRubric lesson={lesson} theme={theme} isPresentation={isPresentation} />
    </Slide>
  );
}

export default function App() {
  const [lessonId, setLessonId] = useState(1);
  const [slide, setSlide] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isPresentation, setIsPresentation] = useState(false);

  const lesson = lessons.find((l) => l.id === lessonId) ?? lessons[0];
  const totalSlides = 12;

  useEffect(() => {
    if (!isPresentation) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setSlide((s) => Math.min(totalSlides - 1, s + 1));
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlide((s) => Math.max(0, s - 1));
      }
      if (e.key === 'Escape') setIsPresentation(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isPresentation]);

  const changeLesson = (id: number) => {
    setLessonId(id);
    setSlide(0);
  };

  return (
    <div className="h-screen flex bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-white">
      {/* Sidebar — hidden in presentation mode */}
      {!isPresentation && (
        <aside className={`${sidebarOpen ? 'w-72' : 'w-0'} transition-all duration-300 overflow-hidden border-r border-slate-800 bg-slate-950/80 shadow-2xl`}>
          <div className="w-72 flex flex-col h-full">
            <div className="p-5 border-b border-slate-800 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20"><Brain className="w-5 h-5" /></div>
              <div>
                <p className="font-black text-sm tracking-tight">BIOPSYCHOLOGY</p>
                <p className="text-xs text-slate-500">Lesson Modules</p>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto py-3">
              {lessons.map((l) => {
                const isActive = lessonId === l.id;
                return (
                  <button
                    key={l.id}
                    onClick={() => changeLesson(l.id)}
                    className={`w-full text-left px-5 py-3 border-l-4 transition-all ${isActive ? `border-current ${l.theme.accentText} bg-gradient-to-r from-current/5 to-transparent` : 'border-transparent text-slate-500 hover:bg-slate-900 hover:text-slate-300'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-slate-500 font-mono">{l.short}</p>
                        <p className="text-sm font-bold tracking-tight truncate">{l.title}</p>
                      </div>
                      {isActive && <div className={`w-2 h-2 rounded-full ${l.theme.accentButton.split(' ')[0]} animate-pulseNeon`} style={{ '--neon-color': 'currentColor' } as React.CSSProperties} />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      )}

      <div className="flex-1 min-w-0 flex flex-col relative">
        {/* Top bar — hidden in presentation mode */}
        {!isPresentation && (
          <header className="border-b border-slate-800 bg-slate-900/40 backdrop-blur-sm">
            {/* Thin gradient progress bar */}
            <div className="h-1 bg-slate-900 w-full">
              <div className={`h-full bg-gradient-to-r ${lesson.theme.gradient} transition-all duration-500`} style={{ width: `${((slide + 1) / totalSlides) * 100}%` }} />
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <button onClick={() => setSidebarOpen((x) => !x)} className="text-slate-400 hover:text-white"><Menu className="w-5 h-5" /></button>
                <span className={`${lesson.theme.accentText}`}>{lesson.theme.icon}</span>
                <span className="text-sm font-semibold truncate">{lesson.title}</span>
                <span className="text-xs text-slate-500 font-mono tracking-widest">{slide + 1}/{totalSlides}</span>
              </div>
              <button
                onClick={() => setIsPresentation(true)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs inline-flex items-center gap-2 border border-slate-700/50"
                title="Start Presentation Mode (Esc to exit)"
              >
                <Maximize className="w-4 h-4" /> Present
              </button>
            </div>
          </header>
        )}

        {/* Presentation mode exit button */}
        {isPresentation && (
          <button
            onClick={() => setIsPresentation(false)}
            className="absolute top-4 right-4 z-50 p-3 bg-red-600 hover:bg-red-500 rounded-full transition-all shadow-lg shadow-red-500/30 border border-red-400/30"
            title="Exit Presentation (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="flex-1 overflow-y-auto">
          <LessonSlide lesson={lesson} slide={slide} isPresentation={isPresentation} />
        </div>

        {/* Slide navigation — hidden in presentation mode */}
        {!isPresentation && (
          <footer className="h-14 border-t border-slate-800 bg-black/50 backdrop-blur-sm flex items-center justify-between px-6">
            <button
              onClick={() => setSlide((s) => Math.max(0, s - 1))}
              disabled={slide === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-xs tracking-wider transition-all ${slide === 0 ? 'text-slate-700 cursor-not-allowed' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <ChevronLeft className="w-4 h-4" /> PREV
            </button>
            <span className="text-slate-600 font-mono text-xs tracking-widest">{slide + 1} / {totalSlides}</span>
            <button
              onClick={() => setSlide((s) => Math.min(totalSlides - 1, s + 1))}
              disabled={slide === totalSlides - 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-xs tracking-wider transition-all ${slide === totalSlides - 1 ? 'text-slate-700 cursor-not-allowed' : `${lesson.theme.accentButton} text-white shadow-lg`}`}
            >
              NEXT <ChevronRight className="w-4 h-4" />
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
