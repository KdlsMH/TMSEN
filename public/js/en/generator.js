/**
 * Agentic Motivation Generator Engine (English Version)
 * Grounded in Self-Determination Theory (SDT) and HCI Korea 2025 Research
 * Synthesizes intrinsic motivational interventions based on crowdsourcing task details in English.
 * Features an integrated Task Description Copilot for Requesters.
 */

const TaskTypeRegistry = globalThis.TaskTypeConfig
  || (typeof require === "function" ? require("./task-types.js") : null);

class AgenticMotivationGenerator {
  constructor() {
    // 한국어 테마 매핑 및 이론 기반 보강 단어군
    this.categoryMappings = {
      medical: {
        themeName: "Medical Research & Diagnostics",
        socialImpact: "Support careful review of medical data used in research and diagnostic-model development",
        competenceHighlight: "당신의 정밀한 시각 검증은 고도로 숙련된 전문가처럼 표준 알고리즘이 놓치기 쉬운 미세한 조직 음영을 교정하는 최후의 진단 도구입니다.",
        keywords: ["암", "세포", "의료", "스캔", "mri", "종양", "건강", "의사", "병원", "환자", "임상", "질병", "cancer", "cell", "medical", "scan", "mri", "tumor", "health"]
      },
      moderation: {
        themeName: "Online Space Protection & Content Moderation",
        socialImpact: "Support review of harmful content to help maintain a safer online community",
        competenceHighlight: "기계적 필터링 봇은 인간의 미묘한 감정선과 언어적 정서를 완전히 판단할 수 없습니다. 오직 당신의 세심한 가치관과 공감이 유일한 방어선입니다.",
        keywords: ["악플", "모더레이션", "필터", "커뮤니티", "안전", "보호", "신고", "비하", "부적절", "toxic", "moderation", "filter", "distressing", "safety", "protect", "report", "abuse"]
      },
      autonomous: {
        themeName: "Autonomous Road Safety",
        socialImpact: "Support the quality of road-scene recognition data used to review autonomous-driving systems",
        competenceHighlight: "당신이 보여주는 고도의 경계심과 지형 판단은 주행 오작동이나 미인식 오류를 방어하여 탑승자의 안전을 결정하는 가장 중요한 조타수입니다.",
        keywords: ["자동차", "도로", "보행자", "교통", "자율주행", "사고", "차선", "car", "road", "vehicle", "pedestrian", "traffic", "driving", "sensor", "collision"]
      },
      translation: {
        themeName: "Translation & Localization",
        socialImpact: "Support multilingual content that reduces communication barriers between communities",
        competenceHighlight: "단어의 직역에 불과한 번역 알고리즘은 표현의 정수를 살리지 못합니다. 오직 문장을 살아 숨 쉬게 하는 것은 당신의 정밀한 문화적 통찰력입니다.",
        keywords: ["번역", "언어", "문화", "영어", "한국어", "text", "speech", "translate", "language", "localization"]
      },
      general: {
        themeName: "Advanced AI Development",
        socialImpact: "Support the preparation of reliable data used to develop human-centered AI systems",
        competenceHighlight: "아무리 훌륭한 초거대 AI라도 그 시작은 오직 인간이 정제한 참값(Ground-Truth) 데이터입니다. 당신의 꼼꼼한 어노테이션이 모델의 등급을 규정합니다.",
        keywords: ["인공지능", "머신러닝", "데이터", "레이블", "어노테이션", "학습", "ai", "machine learning", "dataset", "train", "label", "annotation"]
      }
    };
  }

  /**
   * Requester 템플릿 초안 생성 (한국어)
   */
  generateTaskDraft(rawKeywords, category) {
    const keywords = rawKeywords.trim() || "Data Classification";
    
    // 키워드 이름 포맷
    const titleTitle = keywords;
    const categoryInfo = this.categoryMappings[category] || this.categoryMappings.general;
    
    let draftTitle = titleTitle;
    let draftDescription = "";

    if (category === "medical") {
      draftDescription = `### Task Overview
We are building training data related to "${titleTitle}." The goal is to carefully review the provided images or materials for abnormal features or suspected lesions related to "${titleTitle}" and classify them accurately.

### ?? Detailed Guidelines & Classification Rules
1. Review the provided visual material as carefully as possible. Observe subtle differences in texture, changes in shading, and specific regions.
2. Assess the internal form of the target and select the most appropriate and precise classification option.
3. If the information is heavily distorted or cannot be identified with confidence, do not force a judgment; submit Cannot Determine or skip the item.

### ??? Carefulness Pledge
Your judgment in contributing to this project is an important indicator for the performance of the AI model. We appreciate the care reflected in each label you provide.`;
    } else if (category === "autonomous") {
      draftDescription = `### Task Overview
We are refining a training dataset for a smart AI model that recognizes "${titleTitle}." The goal is to assess hazards or driving conditions involving "${titleTitle}" in the visual feed and identify them accurately.

### ?? Detailed Guidelines & Classification Rules
1. Carefully observe the highlighted area or the target at the center of the canvas.
2. Determine the attributes within the target area, such as surrounding hazards, obstacles, or vehicle orientation.
3. If the target area is empty or shows a normal road environment, select No Obstacle.

### ??? Carefulness Pledge
Thank you for your diligent and calm annotation work. During the task, maintain a comfortable pace without rushing and make each judgment carefully. Your attention supports the preparation of safer road-scene data.`;
    } else if (category === "moderation") {
      draftDescription = `### Task Overview
We are conducting a "${titleTitle}" moderation-review project to help maintain a safe and appropriate space. The goal is to accurately identify harmful severity or violations related to "${titleTitle}" in the provided text and posts.

### ?? Detailed Guidelines & Classification Rules
1. Calmly assess the emotional intensity of the user text and related feedback and whether it violates the rules.
2. Decide whether the material is a violation under the "${titleTitle}" criteria, such as abusive language, disparagement, or repeated advertising, or whether it is acceptable content.
3. Differences in tone or lighthearted expressions alone are not violations, so focus on the defined level of harmful intent.

### ??? Carefulness Pledge
Subtle emotional cues and potential harm that automated filters may miss depend on the worker’s careful attention and judgment. Thank you for contributing to a healthier community environment.`;
    } else {
      draftDescription = `### Task Overview
We are conducting an important project to improve the quality of the data used to train the "${titleTitle}" model. The goal is to closely examine the canvas element and classify the "${titleTitle}" attribute.

### ?? Detailed Guidelines & Classification Rules
1. Carefully review the target shape and its position at the center of the screen.
2. Consider the target’s geometric form, symmetry, and rotation angle together, then select the most appropriate option.
3. Before confirming the final submission, comfortably review once more whether the selected indicator is correct.

### ??? Carefulness Pledge
The quality of AI systems depends on the high-quality data workers help refine. Thank you for the care and diligence you bring to this work.`;
    }

    return {
      title: draftTitle,
      description: draftDescription,
      reward: category === "medical" ? "2.50" : (category === "autonomous" ? "1.80" : "1.20")
    };
  }

  /**
   * Requester 가이드라인 구조 고도화 (한국어)
   */
  optimizeDescription(description) {
    if (!description || description.trim().length < 5) {
      return "First enter a short draft in the text field so the copilot can optimize it.";
    }

    let rawText = description;
    rawText = rawText.replace(/###\s+/g, "").split("?").join("");

    return `### Task Overview
${rawText.trim()}

### Detailed Guidelines & Task Precautions
1. Before making your final decision, calmly and carefully review the provided target image and its state once more.
2. If you feel fatigued during the task, you may take a comfortable breath and make the judgment without feeling compelled to rush.
3. If the criteria are ambiguous and an item is very difficult to assess, select the most conservative available option rather than forcing a guess.

### ??? Crowd Worker Code of Conduct
We value your individual judgment and attention. The data you carefully refine supports the development of safer and more capable AI technology beyond the immediate annotation task. Thank you for contributing at a self-directed pace.`;
  }

  /**
   * 작업 맥락을 특허 문서에 설명 가능한 "심리 프레임"으로 변환한다.
   * 이 단계가 단순 LLM 호출과 구분되는 핵심 로직이다.
   */
  buildPsychologicalProfile(title, category, description, riskLevel, fatigueLevel, objective, socialImpact, workerContext, singleTaskLimitMinutes = 15, taskType = "") {
    const activeProfile = this.categoryMappings[category] || this.categoryMappings.general;

    const safeObjective = this.cleanInput(objective) || this.inferObjective(title, description, activeProfile);
    const safeImpact = this.cleanInput(socialImpact) || activeProfile.socialImpact;
    const safeContext = this.cleanInput(workerContext) || "An online microtask environment that requires consecutive judgments across several items in a short period";
    const confirmedTaskTypeKey = TaskTypeRegistry.normalizeTaskTypeKey(taskType) || TaskTypeRegistry.DEFAULT_TASK_TYPE;
    const confirmedTaskType = TaskTypeRegistry.getTaskType(confirmedTaskTypeKey);
    const strategySelection = TaskTypeRegistry.getStrategySelection(confirmedTaskTypeKey);
    const inferredTaskTypes = [{
      type: confirmedTaskType.label,
      evidence: "Task Type selected directly by the requester",
      confidence: 1
    }];
    const primaryTaskType = confirmedTaskType.label;
    const primaryFrameRule = this.getFrameRule(primaryTaskType);
    const burdens = [];
    burdens.push(primaryFrameRule.burden);
    if (riskLevel === "high") burdens.push("Emotional burden or a high level of responsibility");
    if (riskLevel === "medium") burdens.push("A moderate attention demand");
    if (fatigueLevel === "high") burdens.push("High repetitive fatigue and visual-focus demand");
    if (fatigueLevel === "medium") burdens.push("Moderate fatigue from repeated performance");
    if (safeContext) burdens.push(`Task characteristic: ${safeContext}`);

    const opportunities = [];
    opportunities.push(`Give meaning to the concrete task goal: ${safeObjective}`);
    opportunities.push(`Connect to social value: ${safeImpact}`);
    opportunities.push(`Purpose of frame application: ${primaryFrameRule.purpose}`);
    if (fatigueLevel !== "low") opportunities.push("Provide an expectation that the task can be completed within a short period");
    if (riskLevel !== "low") opportunities.push("Recognize the worker’s judgment ability without exaggeration");
    opportunities.push("Use language that respects the worker’s judgment and pace within the provided criteria");

    const selectedFrames = [...strategySelection.selectedFrames];
    const taskTypeReason = confirmedTaskType.mappingReason;

    return {
      title: this.cleanInput(title),
      category,
      theme: activeProfile.themeName,
      riskLevel,
      fatigueLevel,
      objective: safeObjective,
      socialImpact: safeImpact,
      workerContext: safeContext,
      singleTaskLimitMinutes: Number(singleTaskLimitMinutes || 15),
      inferredTaskTypes,
      primaryTaskType,
      taskType: confirmedTaskTypeKey,
      taskTypeLabel: confirmedTaskType.label,
      taskTypeReason,
      taskTypeCharacteristics: confirmedTaskType.characteristics,
      coreStrategy: strategySelection.coreStrategy,
      supportingStrategy: strategySelection.supportingStrategy,
      surveyEvidence: {
        sampleSize: TaskTypeRegistry.SURVEY_SAMPLE_SIZE,
        corePercentage: strategySelection.corePercentage,
        supportingPercentage: strategySelection.supportingPercentage,
        thirdStrategy: strategySelection.thirdStrategy,
        thirdPercentage: strategySelection.thirdPercentage,
        messageLength: TaskTypeRegistry.MESSAGE_LENGTH_EVIDENCE
      },
      psychologicalBurden: burdens,
      motivationalOpportunity: opportunities,
      selectedFrames,
      frameSelectionReason: this.explainFrameSelection(selectedFrames, primaryTaskType),
      constraintsApplied: [
        "Each final before- and after-task message contains 4–5 English sentences",
        "No guilt-inducing language",
        "No productivity pressure or forced performance",
        "Include the task goal at least once",
        "Center the core strategy in the fixed Task Type mapping",
        "Naturally reflect the supporting strategy in the fixed Task Type mapping with less emphasis",
        "Do not mechanically add the unselected third-ranked strategy to the final message"
      ]
    };
  }

  selectPrimaryTaskType(inferredTaskTypes = []) {
    const types = inferredTaskTypes.map(item => item.type);
    const configuredLabels = Object.values(TaskTypeRegistry.TASK_TYPES).map(type => type.label);
    return configuredLabels.find(type => types.includes(type)) || TaskTypeRegistry.TASK_TYPES[TaskTypeRegistry.DEFAULT_TASK_TYPE].label;
  }

  getFrameRule(taskType) {
    const type = TaskTypeRegistry.getTaskType(taskType) || TaskTypeRegistry.TASK_TYPES[TaskTypeRegistry.DEFAULT_TASK_TYPE];
    const selection = TaskTypeRegistry.getStrategySelection(type.key);
    return {
      psychologicalType: type.psychologicalType,
      burden: type.burden,
      frames: [...selection.selectedFrames],
      frameLabel: selection.selectedFrames.join(" + "),
      purpose: type.purpose,
      taskType: type.key,
      taskTypeLabel: type.label,
      reviewReasons: type.reviewReasons
    };
  }

  toFrameLabel(frame = "") {
    if (/Autonomy/.test(frame)) return "Autonomy";
    if (/Competence/.test(frame)) return "Competence";
    if (/Relatedness/.test(frame)) return "Relatedness";
    return frame;
  }

  explainFrameSelection(selectedFrames, primaryTaskType = "") {
    const rule = this.getFrameRule(primaryTaskType);
    const evidence = TaskTypeRegistry.getStrategySelection(rule.taskType);
    return `Based on the survey of 120 crowdworkers, ${selectedFrames[0]} (${evidence.corePercentage.toFixed(1)}%) is applied as the core strategy and ${selectedFrames[1]} (${evidence.supportingPercentage.toFixed(1)}%) as the supporting strategy.`;
  }

  getFrameNeed(frame = "") {
    if (/Autonomy/.test(frame)) return "autonomy";
    if (/Competence/.test(frame)) return "competence";
    return "relatedness";
  }

  buildReviewCriteria(profile = {}) {
    const primaryTaskType = profile.primaryTaskType || TaskTypeRegistry.TASK_TYPES[TaskTypeRegistry.DEFAULT_TASK_TYPE].label;
    const selectedFrames = Array.isArray(profile.selectedFrames) ? profile.selectedFrames : [];
    const visibleFrames = selectedFrames.slice(0, 2);

    const checks = {
      autonomy: "Check that the message does not rush judgment and explains that ambiguous items do not need to be forced into a definite answer.",
      competence: "Check that the message expresses confidence in the worker’s judgment and specific contribution without exaggerating correctness or performance.",
      relatedness: "Check that the message specifically recognizes the worker’s time, effort, and contribution without exaggeration or creating obligation."
    };
    const labels = {
      autonomy: "Autonomy",
      competence: "Competence",
      relatedness: "Relatedness"
    };
    const icons = { autonomy: "lucide-sliders-horizontal", competence: "lucide-badge-check", relatedness: "lucide-heart-handshake" };
    const reasons = this.getFrameRule(primaryTaskType).reviewReasons;

    return visibleFrames.map((frame, index) => {
      const need = this.getFrameNeed(frame);
      return {
        need,
        frame,
        label: labels[need],
        icon: icons[need],
        priority: index === 0 ? "core" : "support",
        priorityLabel: index === 0 ? "Core" : "Supporting",
        whyNeeded: reasons[need],
        messageCheck: checks[need],
        selected: selectedFrames.some(selected => this.getFrameNeed(selected) === need)
      };
    });
  }

  cleanInput(value) {
    return String(value || "")
      .replace(/[<>]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  inferObjective(title, description, activeProfile) {
    const source = `${title || ""} ${description || ""}`.trim();
    if (!source) return "Carefully review the provided item and select the most appropriate label";
    return `${source.slice(0, 60)}${source.length > 60 ? "..." : ""} and carefully classify the related items`;
  }

  /**
   * LLM에 전달할 구조화 프롬프트를 생성한다.
   * 실제 배포 시 이 문자열을 서버 API로 보내고, 브라우저에는 API key를 두지 않는다.
   */
  buildStructuredPrompt(profile, phase = "both") {
    return `You are a psychological message generation agent for microtask crowdsourcing.

Your goal is to generate a short motivational message that reduces worker dropout during a 10?15 minute task.
Do not generate generic encouragement. First, infer the task's psychological burden and motivational opportunity from the structured input.

Input:
- Task title: ${profile.title}
- Task goal: ${profile.objective}
- Confirmed Task Type: ${profile.taskTypeLabel} (${profile.taskType})
- Task Type selection reason: ${profile.taskTypeReason}
- Task Type characteristics: ${(profile.taskTypeCharacteristics || []).map(item => item.label).join(", ")}
- Task Type role: worker-experience classification, not an interface or HIT type
- Risk level: ${profile.riskLevel}
- Expected fatigue: ${profile.fatigueLevel}
- Social impact: ${profile.socialImpact}
- Worker context: ${profile.workerContext}
- Single task time limit: ${profile.singleTaskLimitMinutes || 15} minutes
- Additional task-experience signals: ${profile.inferredTaskTypes.map(item => item.type).join(", ")}
- Primary psychological task type: ${this.getFrameRule(profile.primaryTaskType).psychologicalType}
- Core strategy (message's central strategy): ${profile.selectedFrames[0] || "None"}
- Supporting strategy (meaningfully complements Core): ${profile.selectedFrames[1] || "None"}
- Strategy evidence: survey of ${profile.surveyEvidence?.sampleSize || 120} crowdworkers; Core ${profile.surveyEvidence?.corePercentage || "-"}%, Supporting ${profile.surveyEvidence?.supportingPercentage || "-"}%
- Message length evidence: Medium was preferred by 66.7% (80/120); operationalized as 4–5 sentences
- Generation phase: ${phase}

Step 1. Preserve the fixed Task Type strategy priority.
- Generate three candidates in this exact order: Relatedness, Competence, and Autonomy.
	- Each candidate and each final message must contain 4 or 5 complete, naturally connected sentences.
	- Never return 3 or fewer sentences or 6 or more sentences.
	- Both finalBeforeText and finalAfterText must naturally reflect Core and Supporting.
	- Core must remain the central message strategy; Supporting must complement it with less emphasis.
- Apply each strategy's meaning to the whole message, not by inserting stock keywords.
- finalBeforeText and finalAfterText must blend only the candidates matching the selected frames.
- Do not mechanically add an unselected SDT frame to finalBeforeText.

Step 2. Generate a before-task message under these constraints:
- English
	- Exactly 4 or 5 complete sentences for each candidate and finalBeforeText
- Warm and human, as if a real requester wrote it directly
- Avoid stiff institutional phrasing
- Use natural, polite English phrasing
- Use natural connectors where helpful
- Avoid certificate-like or inflated phrases
- Do not invent label-specific rules that are not in the task guidelines
	- The final before-task message must start with: Hello, and thank you for participating in ${profile.title}.
- No guilt-inducing language
- No productivity pressure
- Mention the concrete task goal once
- When Relatedness is selected, connect the worker's contribution to the shared task purpose without exaggerating impact
- Acknowledge fatigue or emotional burden only when it matches the selected frames
- Write as one coherent short paragraph, not as disconnected constraint-satisfying sentences
- Do not mention SDT, frame names, category rules, or internal system rules in worker-facing messages
- Make each sentence follow naturally from the previous sentence
- An exclamation mark or one light emoji is allowed, but use at most one per message

Step 3. Generate an after-task message candidate:
- English
	- Exactly 4 or 5 complete, naturally connected sentences for each candidate and finalAfterText
- Begin with a natural acknowledgment that the task is complete
- Thank the worker for the time or effort they spent on the task
- Explain what the worker's contribution means for the selected Task Type
- Use this structure: Core + Supporting + common post-task thanks and contribution
- Keep the common thanks restrained so it never replaces or outweighs Core and Supporting
- Avoid excessive praise
- Make the thanks, contribution, and reward feel connected in context
- Close the current task only; do not invite the worker to the next task
- Describe social impact modestly as data quality improvement, not as a direct life-saving result
- Sound like a sincere note from a requester, not a formal certificate

Return JSON only:
{
  "selected_frames": [],
  "before_message": "...",
  "after_message": "..."
}`;
  }

  /**
   * 브라우저 데모용 로컬 생성기.
   * API key 없이도 작동하도록 하되, 문장 생성은 구조화 프롬프트의 제약조건을 따르게 설계했다.
   * 서버에 LLM API를 연결할 경우 이 함수를 callLLMStructuredPrompt()로 대체하면 된다.
   */
  synthesizeLocalMessage(profile, strategy, phase, reward = "1.50") {
    const objective = profile.objective;
    const taskTypeContribution = this.getTaskTypeContributionStatement(profile.taskType);
    const fatiguePhrase = profile.fatigueLevel === "high"
      ? "This task may require considerable focus"
      : profile.fatigueLevel === "medium"
        ? "Repeated judgments may cause some fatigue"
        : "This task follows a short and clear flow";

    const taskLengthPhrase = `the task time limit is ${profile.singleTaskLimitMinutes || 15} minutes`;
    const autonomyPhrase = "You can proceed according to your own judgment and pace within the provided criteria";

    if (phase === "before") {
      if (strategy === "relatedness") {
        return `The specific goal of this task is “${objective}.” We value the time you have set aside for the task. The results you provide will be carefully referenced when organizing and reviewing the full set of materials. ${fatiguePhrase}, and ${taskLengthPhrase}. The effort you spend reviewing each item is also recognized as part of the process.`;
      }
      if (strategy === "competence") {
        return `For this task, careful distinction matters more than selecting quickly. Human contextual judgment influences data quality while carrying out the stated goal, “${objective}.” The submitted results will be used to review the quality and consistency of the overall data. ${taskLengthPhrase}, so proceed at a comfortable pace within the available criteria. For an ambiguous item, review the guidance again and select the option you consider most appropriate.`;
      }
      if (strategy === "autonomy") {
        return `Here is a brief note before you begin. While working toward the goal, “${objective},” you may encounter ambiguous items, and you do not need to force a guess. ${autonomyPhrase}. ${fatiguePhrase}; proceed at a comfortable pace and take a short pause if needed. The judgments collected this way are used to review the quality of the overall results.`;
      }
      return `Thank you for participating. The stated goal of this task is “${objective}.” ${fatiguePhrase}, and ${taskLengthPhrase}. Without placing too much pressure on yourself, use the criteria to review one item at a time. If an item is difficult to assess, you may choose within the provided range without forcing a definite conclusion.`;
    }

    if (strategy === "competence") {
      return `Your careful time and effort in completing the task are appreciated. Your careful application of the provided criteria allows the submitted results to be reviewed consistently. ${taskTypeContribution} Your judgment will be carefully referenced for the use described by the requester. The approved reward of $${reward} has been recorded.`;
    }
    if (strategy === "relatedness") {
      return `We appreciate the time and effort you provided in completing the task. We recognize the process of reviewing all of the items through to the end. ${taskTypeContribution} The results you provided will be used carefully within the scope described by the requester. The approved reward of $${reward} has been recorded.`;
    }
    if (strategy === "autonomy") {
      return `The time and effort you used to carry the task through to completion are appreciated. You applied your own judgment within the provided criteria without forcing guesses on ambiguous items. ${taskTypeContribution} The judgments you provided will be referenced carefully within the scope described by the requester. The approved reward of $${reward} has been recorded.`;
    }
    return `Thank you for the time and effort you spent completing the task. You calmly reviewed the items through to the end according to the stated goal. ${taskTypeContribution} The results you provided will be used carefully within the scope described by the requester. The approved reward of $${reward} has been recorded.`;
  }

  getTaskTypeContributionStatement(taskType = "") {
    const statements = {
      annotation_classification: "The classification results you submitted are used to review the accuracy and consistency of the data.",
      data_collection_creation: "The output you created helps prepare material for future analysis or content development.",
      search_verification: "The information you verified is used to review information accuracy and reliability.",
      evaluation_comparison: "The evaluation you provided is referenced when comparing results and developing better decision criteria.",
      content_moderation: "The results you reviewed are used in checks that help maintain a safer and more reliable environment.",
      surveys_experiments: "Your responses are referenced when interpreting research results and understanding user experience."
    };
    return statements[TaskTypeRegistry.normalizeTaskTypeKey(taskType)]
      || "The results you submitted are referenced when organizing and reviewing the materials for this task.";
  }

  /**
   * 선택형 메시지 세트를 만든다. 각 옵션은 같은 템플릿을 반복하는 것이 아니라
   * 서로 다른 심리 프레임을 명시적으로 반영한다.
   */
  generateInterventions(title, category, description, riskLevel, fatigueLevel, objective, socialImpact, workerContext, reward = "1.50", singleTaskLimitMinutes = 15, taskType = "") {
    const profile = this.buildPsychologicalProfile(
      title,
      category,
      description,
      riskLevel,
      fatigueLevel,
      objective,
      socialImpact,
      workerContext,
      singleTaskLimitMinutes,
      taskType
    );

    const beforeStrategies = ["relatedness", "competence", "autonomy"];
    const afterStrategies = ["relatedness", "competence", "autonomy"];

    const beforeOptions = beforeStrategies.map(strategy =>
      this.synthesizeLocalMessage(profile, strategy, "before", reward)
    );
    const afterOptions = afterStrategies.map(strategy =>
      this.synthesizeLocalMessage(profile, strategy, "after", reward)
    );
    const finalMessages = this.synthesizeFinalMessages(profile, beforeOptions, afterOptions, reward);

    return {
      beforeOptions,
      afterOptions,
      beforeLabels: ["Relatedness / Contribution Connection", "Competence / Performance Confidence", "Autonomy / Respect for Choice"],
      afterLabels: ["Relatedness / Contribution Connection", "Competence / Performance Confidence", "Autonomy / Respect for Choice"],
      psychologicalFactors: {
        inferredTaskTypes: profile.inferredTaskTypes,
        primaryTaskType: profile.primaryTaskType,
        primaryPsychologicalType: this.getFrameRule(profile.primaryTaskType).psychologicalType,
        taskType: profile.taskType,
        taskTypeLabel: profile.taskTypeLabel,
        taskTypeReason: profile.taskTypeReason,
        taskTypeCharacteristics: profile.taskTypeCharacteristics,
        taskContext: profile.theme,
        psychologicalBurdens: profile.psychologicalBurden,
        motivationalFactors: profile.motivationalOpportunity,
        sdtNeeds: this.framesToSdtNeeds(profile.selectedFrames),
        selectedFrames: profile.selectedFrames,
        surveyEvidence: profile.surveyEvidence,
        reviewCriteria: this.buildReviewCriteria(profile),
        frameSelectionReason: profile.frameSelectionReason,
        constraintsApplied: profile.constraintsApplied
      },
      selectedFrames: profile.selectedFrames,
      taskType: profile.taskType,
      taskTypeLabel: profile.taskTypeLabel,
      taskTypeReason: profile.taskTypeReason,
      reviewCriteria: this.buildReviewCriteria(profile),
      beforeCandidateFrames: ["Relatedness", "Competence", "Autonomy"],
      afterCandidateFrames: ["Relatedness", "Competence", "Autonomy"],
      primaryTaskType: profile.primaryTaskType,
      psychologicalBurden: profile.psychologicalBurden,
      motivationalOpportunity: profile.motivationalOpportunity,
      structuredPrompt: this.buildStructuredPrompt(profile, "both"),
      theme: profile.theme,
      finalBeforeText: finalMessages.finalBeforeText,
      finalAfterText: finalMessages.finalAfterText,
      generationValidation: finalMessages.generationValidation
    };
  }

  framesToSdtNeeds(frames = []) {
    const needs = [];
    frames.forEach(frame => {
      if (/Relatedness/.test(frame)) needs.push("relatedness");
      if (/Competence/.test(frame)) needs.push("competence");
      if (/Autonomy/.test(frame)) needs.push("autonomy");
    });
    return [...new Set(needs)];
  }

  getCandidateIndexForFrame(frame = "") {
    if (/Competence/.test(frame)) return 1;
    if (/Autonomy/.test(frame)) return 2;
    return 0;
  }

  getSelectedBeforeCandidateIndexes(selectedFrames = []) {
    const indexes = selectedFrames.map(frame => this.getCandidateIndexForFrame(frame));
    return [...new Set(indexes)].slice(0, 3);
  }

  stripBeforeOpening(message = "", title = "") {
    const safeTitle = this.cleanInput(title);
    const opening = `Hello, and thank you for participating in ${safeTitle}.`;
    return String(message || "")
      .replace(opening, "")
      .replace(`우선 저희 "${safeTitle}" 작업에 참여해주셔서 진심으로 감사합니다.`, "")
      .replace(/^참여해\s*주셔서\s*(?:진심으로\s*)?감사합니다[.!]?\s*/i, "")
      .replace(/^감사합니다[.!]?\s*/i, "")
      .replace(/^시작하기\s*전에\s*짧게\s*안내드릴게요[.!]?\s*/i, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  splitSentences(text = "") {
    return String(text || "")
      .replace(/\s+/g, " ")
      .split(/(?<=[.!?。！？])\s+/)
      .map(sentence => sentence.trim())
      .filter(Boolean);
  }

  normalizeSentenceKey(sentence = "") {
    return String(sentence || "")
      .toLowerCase()
      .replace(/^(그리고|그래서|다만|혹시|이렇게|또한|이때)\s+/, "")
      .replace(/[^0-9a-z가-힣]+/g, "")
      .trim();
  }

  areSentencesSimilar(first = "", second = "") {
    const a = this.normalizeSentenceKey(first);
    const b = this.normalizeSentenceKey(second);
    if (!a || !b) return false;
    if (a === b) return true;
    if (Math.min(a.length, b.length) >= 14 && (a.includes(b) || b.includes(a))) return true;
    const firstTokens = new Set(String(first).replace(/[^0-9a-z가-힣\s]/gi, " ").split(/\s+/).filter(token => token.length > 1));
    const secondTokens = new Set(String(second).replace(/[^0-9a-z가-힣\s]/gi, " ").split(/\s+/).filter(token => token.length > 1));
    if (!firstTokens.size || !secondTokens.size) return false;
    const overlap = [...firstTokens].filter(token => secondTokens.has(token)).length;
    return overlap / Math.min(firstTokens.size, secondTokens.size) >= 0.8;
  }

  dedupeSentences(sentences = []) {
    return sentences.filter((sentence, index, list) => sentence
      && !list.slice(0, index).some(previous => this.areSentencesSimilar(previous, sentence)));
  }

  normalizeRequesterTone(sentence = "") {
    return String(sentence || "").replace(/\s+/g, " ").trim();
  }

  isBoilerplateFinalSentence(sentence = "") {
    return /^(Please use the provided criteria|Before you begin)/i.test(sentence.trim());
  }

  withConnector(sentence = "", connector = "") {
    const trimmed = sentence.trim();
    if (!trimmed) return "";
    if (/^(And|So|However|If|Also|In addition)\s/i.test(trimmed)) return trimmed;
    if (!connector) return trimmed;
    return `${connector}${trimmed.charAt(0).toLowerCase()}${trimmed.slice(1)}`;
  }

  composeFinalBeforeFromCandidates(title, selectedFrames = [], beforeOptions = [], fallbackText = "") {
    const safeTitle = this.cleanInput(title);
    const opening = `Hello, and thank you for participating in ${safeTitle}.`;
    const selectedIndexes = this.getSelectedBeforeCandidateIndexes(selectedFrames).slice(0, 2);
    const groups = selectedIndexes.map(index => this.getStrategyCandidateSentences(beforeOptions[index], "before", safeTitle));
    const primary = this.dedupeSentences(groups[0] || []);
    const supporting = this.dedupeSentences(groups[1] || [])
      .filter(sentence => !primary.some(coreSentence => this.areSentencesSimilar(coreSentence, sentence)));
    if (primary.length < 2 || supporting.length < 1) return fallbackText || opening;

    const finalSentences = [opening, primary[0], primary[1], this.withConnector(supporting[0], "Also, ")];
    const extraCore = primary.slice(2).find(sentence => !finalSentences.some(existing => this.areSentencesSimilar(existing, sentence)));
    if (extraCore) finalSentences.push(this.withConnector(extraCore, "In addition, "));
    return this.dedupeSentences(finalSentences).slice(0, 5).join(" ").replace(/\s+/g, " ").trim();
  }

  composeFinalAfterFromCandidates(selectedFrames = [], afterOptions = [], fallbackText = "") {
    const selectedIndexes = this.getSelectedBeforeCandidateIndexes(selectedFrames).slice(0, 2);
    const selectedGroups = selectedIndexes
      .map(index => this.splitSentences(afterOptions[index] || "")
        .map(sentence => this.normalizeRequesterTone(sentence))
        .filter(Boolean))
      .filter(group => group.length > 0);

    const primary = this.dedupeSentences(selectedGroups[0] || []);
    const supporting = this.dedupeSentences(selectedGroups[1] || [])
      .filter(sentence => !primary.some(coreSentence => this.areSentencesSimilar(coreSentence, sentence)));
    if (primary.length < 3 || supporting.length < 1) return this.polishAfterMessage(fallbackText);

    const coreSentences = [primary[0], primary[1], primary[2]];
    const coreIncludesThanks = coreSentences.some(sentence => /thank/i.test(sentence));
    const supportingSentence = supporting.find(sentence => !(coreIncludesThanks && /thank/i.test(sentence))) || supporting[0];
    const finalSentences = [...coreSentences, this.withConnector(supportingSentence, "Also, ")];
    const extraCore = primary.slice(3).find(sentence => /reward|recorded/i.test(sentence)
      && !finalSentences.some(existing => this.areSentencesSimilar(existing, sentence)));
    if (extraCore) finalSentences.push(extraCore);
    return this.polishAfterMessage(this.dedupeSentences(finalSentences).slice(0, 5).join(" ") || fallbackText);
  }

  polishAfterMessage(message = "") {
    const polished = String(message || "").replace(/\s+([.!?])/g, "$1").replace(/\s+/g, " ").trim();
    return polished || "Thank you for carrying the task through to completion. The judgments you submitted will be referenced when organizing the results.";
  }

  getStrategyCandidateSentences(candidate = "", phase = "after", title = "") {
    const source = phase === "before" ? this.stripBeforeOpening(candidate, title) : candidate;
    return this.splitSentences(source)
      .map(sentence => this.normalizeRequesterTone(sentence))
      .filter(sentence => sentence && !this.isBoilerplateFinalSentence(sentence));
  }

  includesStrategyContribution(message = "", candidate = "", phase = "after", title = "") {
    const normalizedMessage = this.normalizeRequesterTone(message).toLowerCase();
    return this.getStrategyCandidateSentences(candidate, phase, title).some(sentence => {
      const fragment = sentence.replace(/^(And|So|However|If|Also|In addition)[, ]+\s*/i, "").toLowerCase().slice(0, 18);
      return fragment.length >= 8 && normalizedMessage.includes(fragment);
    });
  }

  countStrategyContributions(message = "", candidate = "", phase = "after", title = "") {
    const normalizedMessage = this.normalizeRequesterTone(message).toLowerCase();
    return this.getStrategyCandidateSentences(candidate, phase, title).filter(sentence => {
      const fragment = sentence.replace(/^(And|So|However|If|Also|In addition)[, ]+\s*/i, "").toLowerCase().slice(0, 18);
      return fragment.length >= 8 && normalizedMessage.includes(fragment);
    }).length;
  }

  hasValidSentenceCount(message = "") {
    const sentences = this.splitSentences(message);
    return sentences.length >= 4
      && sentences.length <= 5
      && sentences.every(sentence => /[.!?。！？]$/.test(sentence));
  }

  hasRepeatedSentences(message = "") {
    const sentences = this.splitSentences(message);
    return sentences.some((sentence, index) => sentences
      .slice(0, index)
      .some(previous => this.areSentencesSimilar(previous, sentence)));
  }

  isPhaseAppropriate(message = "", phase = "after") {
    if (phase === "before") {
      return !/(?:completed the task|task is complete|you submitted|results you submitted|through to completion)/i.test(message);
    }
    const hasCompletionContext = /(?:complet(?:e|ed|ing|ion)|submitted|through to the end)/i.test(message);
    const hasFutureInstruction = /(?:please proceed|please select|please review|take a short pause|before you begin)/i.test(message);
    return hasCompletionContext && !hasFutureInstruction;
  }

  hasPostCompletionAcknowledgment(message = "") {
    return /(?:complet(?:e|ed|ing|ion)(?: the task)?|through to completion|submitted|your responses|you reviewed)/i.test(message);
  }

  hasPostEffortThanks(message = "") {
    return /(?:(?:thank|appreciat).{0,70}(?:time|effort)|(?:time|effort).{0,70}(?:thank|appreciat))/i.test(message);
  }

  hasTaskTypeContribution(message = "", taskType = "") {
    const checks = {
      annotation_classification: value => /(?:classif|annotat|label)/i.test(value) && /(?:accur|quality|consisten|reliab)/i.test(value),
      data_collection_creation: value => /(?:created|create|collect|output|result)/i.test(value) && /(?:analysis|content|material|data)/i.test(value),
      search_verification: value => /(?:information|content|source)/i.test(value) && /(?:accur|reliab|verify|review)/i.test(value),
      evaluation_comparison: value => /(?:evaluat|compar)/i.test(value) && /(?:judgment|decision|criteria|result)/i.test(value),
      content_moderation: value => /(?:safe|reliab)/i.test(value) && /(?:environment|check|content)/i.test(value),
      surveys_experiments: value => /(?:research|user|response)/i.test(value) && /(?:result|understand|interpret)/i.test(value)
    };
    const normalizedTaskType = TaskTypeRegistry.normalizeTaskTypeKey(taskType) || TaskTypeRegistry.DEFAULT_TASK_TYPE;
    return Boolean(checks[normalizedTaskType]?.(String(message || "")));
  }

  hasPostContributionMeaning(message = "") {
    return /(?:used|referenced|helps|review|prepare|interpret|understand)/i.test(message);
  }

  hasModestContributionClaim(message = "") {
    return !/(?:save lives|change the world|revolutionary|indispensable|decisive impact|entirely|guaranteed to improve|directly saves)/i.test(message);
  }

  ensureStrategyCoverage(message = "", selectedFrames = [], options = [], phase = "after", title = "") {
    if (phase === "before") {
      return this.composeFinalBeforeFromCandidates(title, selectedFrames, options, message);
    }
    return this.composeFinalAfterFromCandidates(selectedFrames, options, message);
  }

  validateFinalMessages(profile, beforeOptions, afterOptions, finalBeforeText, finalAfterText) {
    const expected = TaskTypeRegistry.getStrategySelection(profile.taskType).selectedFrames;
    const selectedFrames = profile.selectedFrames || [];
    const selectedIndexes = this.getSelectedBeforeCandidateIndexes(selectedFrames).slice(0, 2);
    const beforeCoverage = selectedIndexes.map(index => this.includesStrategyContribution(finalBeforeText, beforeOptions[index], "before", profile.title));
    const afterCoverage = selectedIndexes.map(index => this.includesStrategyContribution(finalAfterText, afterOptions[index], "after", profile.title));
    const beforeContributionCounts = selectedIndexes.map(index => this.countStrategyContributions(finalBeforeText, beforeOptions[index], "before", profile.title));
    const afterContributionCounts = selectedIndexes.map(index => this.countStrategyContributions(finalAfterText, afterOptions[index], "after", profile.title));
    const leakedStrategyTerms = /\b(?:Autonomy|Competence|Relatedness|SDT|Core(?:\s+Strategy)?|Supporting(?:\s+Strategy)?)\b/i.test(`${finalBeforeText} ${finalAfterText}`);
    const beforeSentences = this.splitSentences(finalBeforeText);
    const afterSentences = this.splitSentences(finalAfterText);
    const crossPhaseOverlap = afterSentences.filter(afterSentence => beforeSentences
      .some(beforeSentence => this.areSentencesSimilar(beforeSentence, afterSentence))).length;
    const postThanksSentenceCount = afterSentences.filter(sentence => /thank|appreciat/i.test(sentence)).length;
    return {
      taskTypeMatches: Boolean(TaskTypeRegistry.getTaskType(profile.taskType)),
      mappingMatches: expected.length === 2 && expected.every((frame, index) => frame === selectedFrames[index]),
      beforeSentenceCountValid: this.hasValidSentenceCount(finalBeforeText),
      afterSentenceCountValid: this.hasValidSentenceCount(finalAfterText),
      coreReflected: Boolean(beforeCoverage[0] && afterCoverage[0]),
      supportingReflected: Boolean(beforeCoverage[1] && afterCoverage[1]),
      coreMoreProminent: beforeContributionCounts[0] > beforeContributionCounts[1]
        && afterContributionCounts[0] > afterContributionCounts[1],
      distinctRoles: selectedFrames.length >= 2 && selectedFrames[0] !== selectedFrames[1],
      noRepeatedSentences: !this.hasRepeatedSentences(finalBeforeText) && !this.hasRepeatedSentences(finalAfterText),
      strategyNamesHidden: !leakedStrategyTerms,
      phaseAppropriate: this.isPhaseAppropriate(finalBeforeText, "before") && this.isPhaseAppropriate(finalAfterText, "after"),
      postCompletionAcknowledged: this.hasPostCompletionAcknowledgment(finalAfterText),
      postEffortThanksIncluded: this.hasPostEffortThanks(finalAfterText),
      postContributionExplained: this.hasPostContributionMeaning(finalAfterText),
      postContributionMatchesTaskType: this.hasTaskTypeContribution(finalAfterText, profile.taskType),
      postThanksBalanced: postThanksSentenceCount >= 1
        && postThanksSentenceCount <= 2
        && afterContributionCounts[0] > afterContributionCounts[1],
      postContributionClaimModest: this.hasModestContributionClaim(finalAfterText),
      phaseMessagesDistinct: crossPhaseOverlap < Math.ceil(Math.min(beforeSentences.length, afterSentences.length) / 2),
      conciseAndNatural: [...beforeSentences, ...afterSentences].every(sentence => sentence.length <= 240)
    };
  }

  synthesizeFinalMessages(profile, beforeOptions = [], afterOptions = [], reward = "1.50") {
    const objective = profile.objective;
    const impact = profile.socialImpact;
    const fallbackBeforeText = `This task involves ${objective} according to the provided criteria. We respect the worker’s judgment and working method, and the results and time you provide will be used carefully for the stated purpose: ${impact}.`;
    const composedBefore = this.composeFinalBeforeFromCandidates(
      profile.title,
      profile.selectedFrames,
      beforeOptions,
      `Hello, and thank you for participating in ${profile.title}. ${fallbackBeforeText}`
    );
    const composedAfter = this.composeFinalAfterFromCandidates(
      profile.selectedFrames,
      afterOptions,
      `Thank you for carrying the task through to completion. The judgments you submitted will be referenced carefully when organizing data related to ${objective}. The approved reward of $${reward} has been recorded.`
    );
    const finalBeforeText = this.ensureStrategyCoverage(composedBefore, profile.selectedFrames, beforeOptions, "before", profile.title);
    const finalAfterText = this.ensureStrategyCoverage(composedAfter, profile.selectedFrames, afterOptions, "after", profile.title);
    return {
      finalBeforeText,
      finalAfterText,
      generationValidation: this.validateFinalMessages(profile, beforeOptions, afterOptions, finalBeforeText, finalAfterText)
    };
  }

  /**
   * 에이전트 심리 프레임 분석 로그.
   * 사용자에게는 내부 chain-of-thought가 아니라, 특허 문서에 설명 가능한 처리 단계만 보여준다.
   */
  async generateThoughtsLog(title, category, description, riskLevel, fatigueLevel, objective, socialImpact, workerContext, singleTaskLimitMinutes = 15, callback, taskType = "") {
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    const profile = this.buildPsychologicalProfile(title, category, description, riskLevel, fatigueLevel, objective, socialImpact, workerContext, singleTaskLimitMinutes, taskType);

    callback(`[System] Starting the context-based message-generation process for reducing microtask dropout.`, "system");
    await sleep(250);

    callback(`[Step 1: Extract Task Context] Structured the task name, goal, risk level, fatigue level, social value, and performance characteristics.`, "process");
    callback(`  - Confirmed Task Type: ${profile.taskTypeLabel}`, "process");
    callback(`  - Selection reason: ${profile.taskTypeReason}`, "process");
    callback(`  - Task goal: ${profile.objective}`, "process");
    callback(`  - Social value: ${profile.socialImpact}`, "process");
    callback(`  - Task performance characteristics: ${profile.workerContext}`, "process");
    await sleep(300);

    callback(`[Step 2: Estimate Psychological Burden] Detected the following burden factors.`, "process");
    profile.psychologicalBurden.forEach(item => callback(`  - ${item}`, "process"));
    await sleep(300);

    callback(`[Step 3: Extract Motivational Opportunities] Identified motivational factors that can help reduce task dropout.`, "process");
    profile.motivationalOpportunity.forEach(item => callback(`  - ${item}`, "process"));
    await sleep(300);

    callback(`[Step 4: Map Strategies] Applying ${profile.selectedFrames[0]} as Core and ${profile.selectedFrames[1]} as Supporting.`, "process");
    await sleep(300);

    callback(`[Step 5: Apply Generation Constraints] Applying 4–5 sentences for each Pre/Post message, Core > Supporting, no repetition, and no exposure of internal strategy names.`, "process");
    await sleep(300);

    callback(`[Complete] Generated before/after candidate messages and the structured prompt for LLM integration.`, "success");
  }
}
