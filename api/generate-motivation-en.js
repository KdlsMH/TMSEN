const DEFAULT_UPSTAGE_API_URL = "https://api.upstage.ai/v1/chat/completions";
const DEFAULT_OPENAI_API_URL = "https://api.openai.com/v1/responses";
const DEFAULT_OPENAI_MODEL = "gpt-5.6-luna";
const TaskTypeConfig = require("../public/js/en/task-types.js");

const normalizeUpstageApiUrl = (value) => {
  const trimmed = String(value || DEFAULT_UPSTAGE_API_URL).trim().replace(/\/+$/, "");
  if (/\/chat\/completions$/i.test(trimmed)) return trimmed;
  if (/\/v\d+(?:\/solar)?$/i.test(trimmed)) return trimmed + "/chat/completions";
  return trimmed;
};

const normalizeOpenAIApiUrl = (value) => {
  const trimmed = String(value || DEFAULT_OPENAI_API_URL).trim().replace(/\/+$/, "");
  if (/\/responses$/i.test(trimmed)) return trimmed;
  if (/\/v\d+$/i.test(trimmed)) return trimmed + "/responses";
  return trimmed;
};

const resolveAIProvider = () => {
  const configured = String(process.env.AI_PROVIDER || "").trim().toLowerCase();
  if (["openai", "upstage"].includes(configured)) return configured;
  return process.env.OPENAI_API_KEY ? "openai" : "upstage";
};

const clean = (value) => String(value || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim();

const json = (res, status, payload) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
};

const summarizeUpstageError = (status, rawText) => {
  const fallback = rawText ? rawText.slice(0, 500) : "No response body.";
  try {
    const parsed = JSON.parse(rawText);
    return `Upstage API error ${status}: ${parsed.error?.message || parsed.message || parsed.detail || fallback}`;
  } catch {
    return `Upstage API error ${status}: ${fallback}`;
  }
};

const summarizeOpenAIError = (status, rawText) => {
  const fallback = rawText ? rawText.slice(0, 500) : "No response body.";
  try {
    const parsed = JSON.parse(rawText);
    return `OpenAI API error ${status}: ${parsed.error?.message || parsed.message || fallback}`;
  } catch {
    return `OpenAI API error ${status}: ${fallback}`;
  }
};

const extractOpenAIText = (transport) => {
  if (typeof transport?.output_text === "string" && transport.output_text.trim()) {
    return transport.output_text;
  }
  for (const output of transport?.output || []) {
    for (const content of output?.content || []) {
      if (content?.type === "output_text" && typeof content.text === "string") return content.text;
    }
  }
  return "";
};

const resolveGenerationSelection = (payload) => {
  const taskType = TaskTypeConfig.getTaskType(payload.taskType)
    || TaskTypeConfig.TASK_TYPES[TaskTypeConfig.DEFAULT_TASK_TYPE];
  const sdtAnalysis = TaskTypeConfig.analyzeSDTNeeds({ ...payload, taskType: taskType.key });
  const surveySelection = TaskTypeConfig.getStrategySelection(taskType.key);
  const selectedFrames = sdtAnalysis.frames.slice(0, 2);
  return {
    taskType,
    sdtAnalysis,
    surveySelection,
    selectedFrames,
    coreStrategy: selectedFrames[0] || "",
    supportingStrategy: selectedFrames[1] || ""
  };
};

const buildMessages = (payload) => {
  const {
    taskType,
    selectedFrames,
    coreStrategy,
    supportingStrategy,
    surveySelection
  } = resolveGenerationSelection(payload);
  return [
  {
    role: "system",
    content: [
      "You are a UX writer who creates natural English guidance messages for crowdsourcing workers.",

      // --------------------------------------------------
      // General writing rules
      // --------------------------------------------------
      "Do not directly expose internal strategy names (Autonomy, Competence, Relatedness, Meaningfulness, Appreciation) to the worker.",
      "Return only JSON containing three before-task candidates, three after-task candidates, and the final before/after text.",
      "Write every beforeOptions and afterOptions candidate and finalBeforeText and finalAfterText as 4–5 complete, naturally connected English sentences.",
      "Do not return 3 or fewer sentences or 6 or more sentences, and do not meet the count by repeating the same meaning or splitting short phrases with periods.",
      "Keep the text calm and specific, without exaggeration, pressure, guilt, or promotional language.",
      "Write natural guidance that an English-speaking worker might actually receive from a requester, avoiding translation-like or overly formal phrasing.",
      'Do not use double quotation marks in the message content of beforeOptions, afterOptions, finalBeforeText, or finalAfterText, except where required by JSON syntax.',
      "Do not add unnecessary emphasis such as quotation marks, parentheses, or bold markers to the task title.",

      // --------------------------------------------------
      // Pre-task strategy
      // --------------------------------------------------
      "Write the before-task message around the Core strategy and Supporting strategy determined by the Task Type.",
      "Core is the central strategy of the before-task message, and Supporting complements it.",
      "Do not present the two strategies with equal weight; make the meaning of Core more prominent throughout the message.",
      "Do not force fixed phrases or keywords for each strategy; convey the worker’s sense of choice, confidence, and respect naturally through the overall meaning.",

      `Core strategy (central Pre-task strategy): ${coreStrategy}`,
      `Supporting strategy (complementary Pre-task strategy): ${supportingStrategy}`,
      `Survey evidence (N=${TaskTypeConfig.SURVEY_SAMPLE_SIZE}): Core ${coreStrategy} ${surveySelection.corePercentage.toFixed(1)}%, Supporting ${supportingStrategy} ${surveySelection.supportingPercentage.toFixed(1)}%.`,
      `The confirmed Task Type is ${taskType.label}. This classifies the worker’s task experience, not the interface type.`,
      `The figure-based Pre-task strategy priority is ${selectedFrames.join(" + ")}.`,

      "Reflect Relatedness, Competence, and Autonomy across the beforeOptions candidates, but finalBeforeText must follow the Core + Supporting priority specified above.",

      // --------------------------------------------------
      // Post-task strategy
      // --------------------------------------------------
      "Do not simply repeat the Pre-task Core/Supporting strategies in the after-task message.",
      "The primary purpose of the Post-task message is to help the worker understand what their work contributes to and to recognize and appreciate the worker’s time, effort, and judgment.",
      "Therefore, use Meaningfulness as the central Post-task strategy and Appreciation/Relatedness as the supporting strategy.",
      "Do not mention whether there is a reward, the reward amount, payment, or settlement in the after-task message.",

      `Contribution information for the task output: ${clean(payload.contribution)}`,

      "The after-task message must use the contribution information for the task output above.",
      "Use only the stated contribution information as factual grounding, and explain specifically what data, system, research, or output the worker’s result will be used for.",
      "Do not infer, judge, or exaggerate facts, intentions, impacts, effects, or outcomes beyond the entered contribution information.",
      "Rather than merely saying it helps or is important, explain as specifically as possible what the task result is used for or what quality it improves.",

      "The Post-task message must include these three elements:",
      "1. A natural acknowledgment that the task has been completed",
      "2. Specific appreciation and recognition of the time, effort, or careful judgment involved",
      "3. A specific, non-exaggerated Meaningfulness explanation based on the entered contribution information",

      "Do not limit appreciation to a formal one-sentence thank-you; specifically recognize the worker’s time, care, judgment, or contribution as appropriate to the task.",
      "Write the Post-task message to respect and recognize the worker’s contribution rather than evaluating or praising performance.",
      "If accuracy or quality has not actually been verified, do not assert unverified performance such as saying the task was completed accurately or that an excellent result was provided.",

      // --------------------------------------------------
      // Message length
      // --------------------------------------------------
      "Message length evidence: Medium was preferred by 66.7% (80/120), so both final messages use 4–5 sentences.",

      // --------------------------------------------------
      // Output consistency
      // --------------------------------------------------
      "Return selectedFrames with the exact two strategy values used for Pre-task in the same order; do not change to other frames.",

      // --------------------------------------------------
      // Self-check
      // --------------------------------------------------
      "Before returning JSON, check the Pre-task message: it must contain 4–5 complete sentences, match the Task Type, center Core with Supporting as a complement, avoid repetition, and not expose internal strategy names.",

      "Check the Post-task message separately: it must contain 4–5 complete sentences, acknowledge completion, appreciate time, effort, or judgment, explain meaningfulness from the contribution information, omit reward references, and contain no arbitrary inference, judgment, exaggeration, or unverified claims.",

      "If any condition is not met, revise the sentences internally and return only the corrected JSON.",

      // --------------------------------------------------
      // Fixed opening
      // --------------------------------------------------
      `finalBeforeText must begin with this sentence: Hello, and thank you for participating in ${clean(payload.title)}.`
    ].join("\n")
  },
  {
    role: "user",
    content: [
      "[Task Information]",
      `Task title: ${clean(payload.title)}`,
      `Task Type: ${taskType.label} (${taskType.key})`,
      `Task Type description: ${taskType.description}`,
      `Task Type characteristics: ${taskType.characteristics.map(item => item.label).join(" · ")}`,
      `Task Type selection criterion: ${taskType.mappingReason}`,
      `Completion reward: ${clean(payload.reward)}`,
      `Task instructions: ${clean(payload.description)}`,
      `Emotional load: ${clean(payload.riskLevel)}`,
      `Repetition/focus load: ${clean(payload.fatigueLevel)}`,
      `What the worker will do: ${clean(payload.objective)}`,
      `Social contribution of the task: ${clean(payload.socialImpact)}`,
      `Situation the worker may encounter: ${clean(payload.workerContext)}`,
      `Single-task time limit: ${clean(payload.timeLimitMinutes)} minutes`,
      "",
      "[Final Message Design Criteria]",
      `Core strategy: ${coreStrategy}`,
      `Supporting strategy: ${supportingStrategy}`,
      "Center Core in both final Pre-task and Post-task messages and reflect Supporting as a complement.",
      "In Post-task, specifically explain contribution meaning for the Task Type: Annotation/Classification=accuracy, quality, reliability; Data Collection/Creation=material for future analysis or content development; Search/Verification=information accuracy and reliability; Evaluation/Comparison=evaluation and decision-making; Content Moderation=a safe and reliable environment; Surveys/Experiments=research results and user understanding.",
      "",
      "[Return JSON Schema]",
      JSON.stringify({
        psychologicalFactors: {
          taskType: taskType.key,
          taskTypeLabel: taskType.label,
          taskTypeReason: taskType.mappingReason,
          taskTypeCharacteristics: taskType.characteristics,
          inferredTaskTypes: [{ type: taskType.label, evidence: "metadata evidence", confidence: 0.7 }],
          primaryTaskType: taskType.label,
          primaryPsychologicalType: taskType.psychologicalType,
          psychologicalBurdens: ["Burden the worker may experience"],
          motivationalFactors: ["Factor that can support motivation"],
          sdtNeeds: selectedFrames.map(frame => frame === "Relatedness" ? "relatedness" : frame.toLowerCase()),
          selectedFrames,
          frameSelectionReason: taskType.mappingReason,
          surveyEvidence: {
            sampleSize: TaskTypeConfig.SURVEY_SAMPLE_SIZE,
            corePercentage: surveySelection.corePercentage,
            supportingPercentage: surveySelection.supportingPercentage,
            messageLength: TaskTypeConfig.MESSAGE_LENGTH_EVIDENCE
          },
          constraintsApplied: ["no pressure", "no exaggeration", "maintain specific criteria"]
        },
        beforeOptions: [
          { label: "Relatedness / Contribution Connection", frame: "Relatedness", message: "A naturally connected before-task candidate of 4–5 complete sentences" },
          { label: "Competence / Judgment Confidence", frame: "Competence", message: "A naturally connected before-task candidate of 4–5 complete sentences" },
          { label: "Autonomy / Respect for Choice", frame: "Autonomy", message: "A naturally connected before-task candidate of 4–5 complete sentences" }
        ],
        afterOptions: [
          { label: "Relatedness / Contribution Connection", frame: "Relatedness", message: "A naturally connected after-task candidate of 4–5 complete sentences" },
          { label: "Competence / Performance Confidence", frame: "Competence", message: "A naturally connected after-task candidate of 4–5 complete sentences" },
          { label: "Autonomy / Respect for Choice", frame: "Autonomy", message: "A naturally connected after-task candidate of 4–5 complete sentences" }
        ],
        finalBeforeText: "Final before-task text of 4–5 complete sentences that maintains Core > Supporting emphasis",
        finalAfterText: "Final after-task text of 4–5 complete sentences with Core > Supporting emphasis, appreciation for time and effort, and Task Type contribution meaning",
        structuredPromptSummary: "Prompt structure summary"
      }, null, 2)
    ].join("\n")
  }
  ];
};

const parseModelJson = (content) => {
  const trimmed = String(content || "").trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch {
    const start = candidate.indexOf("{");
    const end = candidate.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(candidate.slice(start, end + 1));
    throw new Error("Could not parse model response as JSON.");
  }
};

const normalizeMessageText = (message) => String(message || "")
  .replace(/["“”]/g, "")
  .replace(/\s+/g, " ")
  .trim();

const ensureBeforeOpening = (message, title) => {
  const opening = `Hello, and thank you for participating in ${clean(title)}.`;
  const body = normalizeMessageText(message).replace(/^Hello[,!.]?\s*(?:and\s+)?thank you for participating in .+?[.!]?\s*/i, "");
  return normalizeMessageText(`${opening} ${body}`);
};

const normalizeGeneratedMessageContent = (parsed, payload) => {
  for (const optionKey of ["beforeOptions", "afterOptions"]) {
    if (!Array.isArray(parsed[optionKey])) continue;
    parsed[optionKey] = parsed[optionKey].map(option => ({
      ...option,
      message: normalizeMessageText(option?.message)
    }));
  }
  if (parsed.finalBeforeText) parsed.finalBeforeText = ensureBeforeOpening(parsed.finalBeforeText, payload.title);
  if (parsed.finalAfterText) parsed.finalAfterText = normalizeMessageText(parsed.finalAfterText);
  return parsed;
};

const applyGenerationMetadata = (parsed, payload) => {
  const { taskType, selectedFrames, coreStrategy, supportingStrategy, surveySelection } = resolveGenerationSelection(payload);
  parsed.selectedFrames = selectedFrames;
  parsed.psychologicalFactors = {
    ...(parsed.psychologicalFactors || {}),
    taskType: taskType.key,
    taskTypeLabel: taskType.label,
    taskTypeReason: taskType.mappingReason,
    coreStrategy,
    supportingStrategy,
    selectedFrames,
    surveyEvidence: {
      sampleSize: TaskTypeConfig.SURVEY_SAMPLE_SIZE,
      corePercentage: surveySelection.corePercentage,
      supportingPercentage: surveySelection.supportingPercentage,
      messageLength: TaskTypeConfig.MESSAGE_LENGTH_EVIDENCE
    }
  };
  return parsed;
};

module.exports = async (req, res) => {
  if (req.method !== "POST") return json(res, 405, { error: "Method not allowed." });

  const provider = resolveAIProvider();
  const apiKey = provider === "openai"
    ? process.env.OPENAI_API_KEY || ""
    : process.env.UPSTAGE_API_KEY || "";
  if (!apiKey) {
    const variable = provider === "openai" ? "OPENAI_API_KEY" : "UPSTAGE_API_KEY";
    return json(res, 500, { error: `${variable} environment variable is not set.` });
  }

  try {
    const payload = req.body || {};
    if (provider === "openai") {
      const apiUrl = normalizeOpenAIApiUrl(process.env.OPENAI_API_URL);
      const model = process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL;
      const reasoningEffort = String(process.env.OPENAI_REASONING_EFFORT || "low").trim();
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model,
          input: buildMessages(payload),
          max_output_tokens: 5000,
          reasoning: { effort: reasoningEffort }
        })
      });

      const rawText = await response.text();
      if (!response.ok) throw new Error(summarizeOpenAIError(response.status, rawText));

      const transport = JSON.parse(rawText);
      const content = extractOpenAIText(transport);
      if (!content) throw new Error("OpenAI API response did not include output text.");

      const parsed = normalizeGeneratedMessageContent(
        applyGenerationMetadata(parseModelJson(content), payload),
        payload
      );

      return json(res, 200, {
        provider: "openai",
        model: transport.model || model,
        usage: transport.usage || null,
        ...parsed
      });
    }

    const apiUrl = normalizeUpstageApiUrl(process.env.UPSTAGE_API_URL);
    const model = process.env.UPSTAGE_MODEL || "solar-pro2";
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages: buildMessages(payload),
        temperature: 0.35,
        max_tokens: 3200,
        stream: false
      })
    });

    const rawText = await response.text();
    if (!response.ok) throw new Error(summarizeUpstageError(response.status, rawText));

    const transport = JSON.parse(rawText);
    const content = transport.choices?.[0]?.message?.content;
    if (!content) throw new Error("Upstage API response did not include message content.");

    const parsed = normalizeGeneratedMessageContent(
      applyGenerationMetadata(parseModelJson(content), payload),
      payload
    );

    json(res, 200, {
      provider: "upstage",
      model: transport.model || model,
      usage: transport.usage || null,
      ...parsed
    });
  } catch (error) {
    json(res, 502, { error: error.message });
  }
};
