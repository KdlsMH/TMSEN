/**
 * Shared Task Type registry. The requester chooses one type directly and each
 * type uses the fixed strategy order from the supplied analysis figure.
 */
(function attachTaskTypeConfig(root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.TaskTypeConfig = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function createTaskTypeConfig() {
  const STRATEGY_LABELS = {
    autonomy: "Autonomy",
    competence: "Competence",
    appreciation: "Relatedness"
  };

  // Keep the terminology reported by the survey separate from the labels used
  // by the message-design system. The evidence table preserves the source data.
  const SURVEY_STRATEGY_LABELS = {
    autonomy: "Autonomy",
    competence: "Competence",
    appreciation: "Appreciation"
  };

  const SURVEY_SAMPLE_SIZE = 120;
  const MESSAGE_LENGTH_EVIDENCE = {
    operationalizedLength: "4–5 sentences",
    preferredCategory: "Medium",
    sampleSize: SURVEY_SAMPLE_SIZE,
    responses: {
      short: { count: 17, percentage: 14.2 },
      medium: { count: 80, percentage: 66.7 },
      long: { count: 23, percentage: 19.2 }
    }
  };

  const FRAME_PHASE_KEYWORDS = {
    Autonomy: {
      before: "comfortable pace and choice",
      after: "self-directed effort"
    },
    Competence: {
      before: "careful judgment and accuracy",
      after: "accuracy and careful judgment"
    },
    Relatedness: {
      before: "connection and contribution",
      after: "contribution and shared purpose"
    }
  };

  const TASK_TYPES = {
    annotation_classification: {
      key: "annotation_classification",
      label: "Annotation & Classification",
      shortLabel: "Annotation & Classification",
      description: "A task that marks items in images, text, audio, or video or classifies them into predefined categories",
      exampleSummary: "Labeling · Object detection · Categorization",
      examples: ["Image or text labeling", "Object detection", "Information categorization"],
      characteristics: [
        { key: "consistent_criteria", label: "Consistent criteria" },
        { key: "repeated_judgment", label: "Repeated judgment" },
        { key: "worker_discretion", label: "Worker discretion" }
      ],
      strategyOrder: ["autonomy", "competence", "appreciation"],
      strategyEvidence: { autonomy: 58.3, competence: 54.2, appreciation: 41.7 },
      psychologicalType: "Annotation and classification task",
      burden: "Focus demands that can arise from repeated judgments and ambiguous boundaries",
      purpose: "Center respect for the worker’s judgment process and pace, supported by confidence in their ability to classify accurately",
      mappingReason: "For Annotation & Classification, Autonomy is applied as the core strategy and Competence as the supporting strategy.",
      reviewReasons: {
        autonomy: "Makes clear that the worker can regulate their judgment process and pace within the provided criteria.",
        competence: "Expresses confidence in the worker’s ability to apply consistent criteria when classifying.",
        relatedness: "Specifically recognizes the worker’s time and contribution without assigning excessive meaning."
      }
    },
    data_collection_creation: {
      key: "data_collection_creation",
      label: "Data Collection / Creation",
      shortLabel: "Data Collection / Creation",
      description: "A task that records or enters data, transcribes or translates material, or writes and edits content",
      exampleSummary: "Recording · Data entry · Writing & editing",
      examples: ["Audio or video recording", "Transcription or translation", "Writing or AI-assisted editing"],
      characteristics: [
        { key: "production_choices", label: "Production choices" },
        { key: "creative_judgment", label: "Creative judgment" },
        { key: "time_and_effort", label: "Time and effort" }
      ],
      strategyOrder: ["autonomy", "appreciation", "competence"],
      strategyEvidence: { autonomy: 57.9, appreciation: 45.6, competence: 38.6 },
      psychologicalType: "Data collection and creation task",
      burden: "Demands that can arise from choosing how to create the work and completing the output",
      purpose: "Center the worker’s ability to perform in their own way while recognizing their time and effort",
      mappingReason: "For Data Collection / Creation, Autonomy is applied as the core strategy and Relatedness as the supporting strategy.",
      reviewReasons: {
        autonomy: "Explains that the worker can create the output using a comfortable method and order within the required scope.",
        competence: "Calmly expresses confidence in the worker’s ability to create and refine the required material.",
        relatedness: "Specifically recognizes the time and effort spent creating the output."
      }
    },
    search_verification: {
      key: "search_verification",
      label: "Search / Verification",
      shortLabel: "Search / Verification",
      description: "A task that finds information, verifies facts and details, or resolves duplicates and formatting",
      exampleSummary: "Search · Fact-checking · Data clean-up",
      examples: ["Information search", "Fact-checking", "Duplicate removal or formatting"],
      characteristics: [
        { key: "source_checking", label: "Source checking" },
        { key: "accuracy", label: "Accuracy" },
        { key: "detail_review", label: "Detail review" }
      ],
      strategyOrder: ["competence", "appreciation", "autonomy"],
      strategyEvidence: { competence: 70.3, appreciation: 48.6, autonomy: 37.8 },
      psychologicalType: "Search and verification task",
      burden: "Accuracy demands that can arise when comparing multiple sources and details",
      purpose: "Center the worker’s ability to assess evidence while recognizing careful effort and contribution",
      mappingReason: "For Search / Verification, Competence is applied as the core strategy and Relatedness as the supporting strategy.",
      reviewReasons: {
        autonomy: "Allows the worker to regulate the order and method of judgment within the available evidence.",
        competence: "Expresses confidence in the worker’s ability to compare sources and verify details.",
        relatedness: "Recognizes the time and careful effort spent improving accuracy."
      }
    },
    evaluation_comparison: {
      key: "evaluation_comparison",
      label: "Evaluation / Comparison",
      shortLabel: "Evaluation / Comparison",
      description: "A task that evaluates and compares AI responses, search results, products, or services using the same criteria",
      exampleSummary: "AI response rating · Result comparison",
      examples: ["AI response evaluation", "Search result rating", "Product or service comparison"],
      characteristics: [
        { key: "comparative_judgment", label: "Comparative judgment" },
        { key: "criteria_application", label: "Criteria application" },
        { key: "reasoned_choice", label: "Reasoned choice" }
      ],
      strategyOrder: ["competence", "autonomy", "appreciation"],
      strategyEvidence: { competence: 54.0, autonomy: 46.0, appreciation: 41.4 },
      psychologicalType: "Evaluation and comparison task",
      burden: "The demand of comparing and judging similar alternatives using the same criteria",
      purpose: "Center comparative judgment ability while respecting the worker’s independent choice",
      mappingReason: "For Evaluation / Comparison, Competence is applied as the core strategy and Autonomy as the supporting strategy.",
      reviewReasons: {
        autonomy: "Respects the worker’s independent judgment within the provided criteria rather than forcing a correct answer.",
        competence: "Expresses confidence in the worker’s ability to identify differences and evaluate according to the criteria.",
        relatedness: "Specifically recognizes the time and contribution involved in the evaluation."
      }
    },
    content_moderation: {
      key: "content_moderation",
      label: "Content Moderation",
      shortLabel: "Content Moderation",
      description: "A task that reviews and classifies content that may be harmful, offensive, or inappropriate",
      exampleSummary: "Harmful content · Safety review",
      examples: ["Harmful content review", "Offensive content classification", "Safety policy review"],
      characteristics: [
        { key: "sensitive_content", label: "Sensitive content" },
        { key: "emotional_effort", label: "Emotional effort" },
        { key: "policy_judgment", label: "Policy judgment" }
      ],
      strategyOrder: ["appreciation", "autonomy", "competence"],
      strategyEvidence: { appreciation: 59.1, autonomy: 45.5, competence: 36.4 },
      psychologicalType: "Content moderation task",
      burden: "Emotional demands arising from exposure to potentially uncomfortable content and applying policy criteria",
      purpose: "Recognize the time and effort spent on a demanding task while supporting a sense of control over pace and judgment",
      mappingReason: "For Content Moderation, Relatedness is applied as the core strategy and Autonomy as the supporting strategy.",
      reviewReasons: {
        autonomy: "Explains that the worker may pause when uncomfortable or make judgments at their own pace within the provided criteria.",
        competence: "Expresses confidence, without exaggeration, in the worker’s ability to apply policy criteria.",
        relatedness: "Clearly recognizes the time and effort spent reviewing demanding content."
      }
    },
    surveys_experiments: {
      key: "surveys_experiments",
      label: "Surveys / Experiments",
      shortLabel: "Surveys / Experiments",
      description: "A task that involves participating in a survey or online experiment for academic, market, behavioral, or usability research",
      exampleSummary: "Surveys · Behavioral studies · Usability",
      examples: ["Academic survey", "Market research", "Behavioral or usability study"],
      characteristics: [
        { key: "participant_input", label: "Participant input" },
        { key: "subjective_response", label: "Subjective response" },
        { key: "research_contribution", label: "Research contribution" }
      ],
      strategyOrder: ["appreciation", "autonomy", "competence"],
      strategyEvidence: { appreciation: 53.8, autonomy: 48.1, competence: 29.2 },
      psychologicalType: "Survey or online experiment",
      burden: "Participants provide personal opinions and time, while the context in which the results will be used may not be immediately visible",
      purpose: "Recognize the value of participants’ time and responses while supporting their ability to respond according to their own judgment",
      mappingReason: "For Surveys / Experiments, Relatedness is applied as the core strategy and Autonomy as the supporting strategy.",
      reviewReasons: {
        autonomy: "Allows the worker to respond according to their own judgment and experience without leading them toward a correct answer.",
        competence: "Clearly explains that the worker can read the questions and respond based on their own experience.",
        relatedness: "Specifically recognizes the value of the time and responses provided to the research."
      }
    }
  };

  const DEFAULT_TASK_TYPE = "annotation_classification";

  const normalizeTaskTypeKey = (value) => {
    const raw = String(value || "").trim();
    if (!raw) return "";
    if (TASK_TYPES[raw]) return raw;
    return Object.keys(TASK_TYPES).find(key => TASK_TYPES[key].label === raw || TASK_TYPES[key].shortLabel === raw) || "";
  };

  const getTaskType = (value) => TASK_TYPES[normalizeTaskTypeKey(value)] || null;
  const getStrategyLabel = (value) => STRATEGY_LABELS[String(value || "").toLowerCase()] || "";
  const getFramePhaseKeyword = (frame, phase = "before") => {
    const normalizedFrame = getStrategyLabel(frame) || String(frame || "");
    const normalizedPhase = phase === "after" ? "after" : "before";
    return FRAME_PHASE_KEYWORDS[normalizedFrame]?.[normalizedPhase] || "";
  };

  const getStrategySelection = (taskTypeValue) => {
    const type = getTaskType(taskTypeValue) || TASK_TYPES[DEFAULT_TASK_TYPE];
    const [core, supporting, third] = type.strategyOrder;
    return {
      taskType: type.key,
      taskTypeLabel: type.label,
      coreStrategy: getStrategyLabel(core),
      supportingStrategy: getStrategyLabel(supporting),
      thirdStrategy: getStrategyLabel(third),
      corePercentage: type.strategyEvidence[core],
      supportingPercentage: type.strategyEvidence[supporting],
      thirdPercentage: type.strategyEvidence[third],
      selectedFrames: [getStrategyLabel(core), getStrategyLabel(supporting)]
    };
  };

  const analyzeSDTNeeds = (input = {}) => {
    const type = getTaskType(input.taskType) || TASK_TYPES[DEFAULT_TASK_TYPE];
    const selection = getStrategySelection(type.key);
    return {
      needs: type.strategyOrder.slice(0, 2).map(strategy => strategy === "appreciation" ? "relatedness" : strategy),
      frames: selection.selectedFrames,
      strategyOrder: type.strategyOrder.map(getStrategyLabel),
      coreStrategy: selection.coreStrategy,
      supportingStrategy: selection.supportingStrategy,
      thirdStrategy: selection.thirdStrategy,
      taskType: type.key,
      taskTypeLabel: type.label
    };
  };

  return {
    TASK_TYPES,
    DEFAULT_TASK_TYPE,
    STRATEGY_LABELS,
    SURVEY_STRATEGY_LABELS,
    FRAME_PHASE_KEYWORDS,
    SURVEY_SAMPLE_SIZE,
    MESSAGE_LENGTH_EVIDENCE,
    normalizeTaskTypeKey,
    getTaskType,
    getStrategyLabel,
    getFramePhaseKeyword,
    getStrategySelection,
    analyzeSDTNeeds
  };
});
