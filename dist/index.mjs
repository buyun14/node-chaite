import { s as __toESM } from "./rolldown-runtime-DVriDoez.mjs";
import { t as __dirname } from "./__dirname-BYuaqN8u.mjs";
import "./chunks/lop/index.mjs-BWbOMJZv.mjs";
import "./chunks/bluebird/index.mjs-D4zFjek8.mjs";
import { t as require_lib } from "./chunks/mammoth/index.mjs-CtnqrgnR.mjs";
import { n as GoogleGenAI, t as FunctionCallingConfigMode } from "./chunks/@google/genai/index.mjs-BXMauvMs.mjs";
import "./chunks/jszip/index.mjs-CyKRfqc7.mjs";
import "./chunks/isarray/index.mjs-DaT02uUW.mjs";
import "./chunks/core-util-is/index.mjs-C0h_2dGX.mjs";
import "./chunks/body-parser/index.mjs-qn3IVhh7.mjs";
import "./chunks/immediate/index.mjs-CkWjI_b-.mjs";
import "./chunks/@xmldom/xmldom/index.mjs-BARr5-gb.mjs";
import "./chunks/dingbat-to-unicode/index.mjs-DjR5pQCM.mjs";
import { t as axios_default } from "./chunks/axios/index.mjs-CKSNer-A.mjs";
import "./chunks/accepts/index.mjs-CtXuJELB.mjs";
import "./chunks/asynckit/index.mjs-DShOwGhP.mjs";
import { t as require_jsonwebtoken } from "./chunks/jsonwebtoken/index.mjs-DzCVvvVJ.mjs";
import { t as src_default } from "./chunks/@karinjs/node-schedule/index.mjs-BKIIPVo0.mjs";
import { t as esm_default } from "./chunks/chokidar/index.mjs-DEpIE9FH.mjs";
import { t as McpToolExecutor } from "./mcp-HD5W25r3.mjs";
import { t as OpenAI } from "./chunks/openai/index.mjs-W7QRlod7.mjs";
import { C as Anthropic } from "./chunks/@anthropic-ai/sdk/index.mjs-h4hMp2nN.mjs";
import { t as require_express } from "./chunks/express/index.mjs-sgJLB67o.mjs";
import "./chunks/encodeurl/index.mjs-CdpBCXfO.mjs";
import "./chunks/escape-html/index.mjs-BJIekcUy.mjs";
import "./chunks/array-flatten/index.mjs-BMqwbYFB.mjs";
import "./chunks/content-disposition/index.mjs-Duy0Zz8W.mjs";
import "./chunks/etag/index.mjs-CkpYdPuM.mjs";
import "./chunks/cookie-signature/index.mjs-CbpUR0b7.mjs";
import "./chunks/cookie/index.mjs-yBTz3DNj.mjs";
import { t as require_lib$1 } from "./chunks/cors/index.mjs-FHvdtwib.mjs";
import * as path$2 from "node:path";
import path from "node:path";
import { AsyncLocalStorage } from "async_hooks";
import fs from "fs/promises";
import path$1 from "path";
import * as fs$2 from "node:fs";
import fs$1 from "node:fs";
import { promises as promises$1 } from "fs";
import EventEmitter from "node:events";
import * as crypto$1 from "node:crypto";
import crypto, { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";

//#region src/types/cloud.ts
var AbstractShareable = class {
	constructor(params) {
		if (params) {
			if (params.id) this.id = params.id;
			if (params.name) this.name = params.name;
			if (params.embedded) this.embedded = params.embedded;
			if (params.uploader) this.uploader = params.uploader;
			if (params.createdAt) this.createdAt = params.createdAt;
			if (params.updatedAt) this.updatedAt = params.updatedAt;
			if (params.cloudId) this.cloudId = params.cloudId;
			if (params.description) this.description = params.description;
			if (params.modelType) this.modelType = params.modelType;
			if (params.code) this.code = params.code;
			if (params.md5) this.md5 = params.md5;
		}
	}
	modelType;
	code;
	createdAt;
	description;
	embedded;
	id;
	cloudId;
	name;
	uploader;
	updatedAt;
	fromString(str) {
		return JSON.parse(str);
	}
	toString() {
		return JSON.stringify(this);
	}
	toFormatedString(verbose) {
		return JSON.stringify(this, null, 2);
	}
	md5;
};

//#endregion
//#region src/types/common.ts
const MultipleKeyStrategyChoice = {
	RANDOM: "random",
	ROUND_ROBIN: "round-robin",
	CONVERSATION_HASH: "conversation-hash"
};
var BaseClientOptions = class BaseClientOptions {
	features;
	tools;
	baseUrl;
	apiKey;
	multipleKeyStrategy;
	proxy;
	historyManager;
	logger;
	postProcessorIds;
	postProcessors;
	preProcessorIds;
	preProcessors;
	/**
	* Optional ToolExecutor for remote-first / sandbox tool execution.
	* If provided, AbstractClient will use it instead of calling tool.run() directly.
	*/
	toolExecutor;
	/** Per-tool call timeout in ms (used by ToolExecutor if supported) */
	toolTimeoutMs;
	constructor(options) {
		if (options) {
			this.features = options.features || [];
			this.tools = options.tools || [];
			this.baseUrl = options.baseUrl || "";
			this.apiKey = options.apiKey || "";
			this.multipleKeyStrategy = options.multipleKeyStrategy;
			this.proxy = options.proxy;
			this.preProcessorIds = options.preProcessorIds;
			this.postProcessorIds = options.postProcessorIds;
			if (options.historyManager) this.historyManager = options.historyManager;
			this.logger = options.logger;
			this.toolExecutor = options.toolExecutor;
			this.toolTimeoutMs = options.toolTimeoutMs;
			this.init();
		}
	}
	static create(options) {
		return options instanceof BaseClientOptions ? options : new BaseClientOptions(options);
	}
	initPromise;
	async ready() {
		return this.initPromise;
	}
	setHistoryManager(historyManager) {
		this.historyManager = historyManager;
	}
	setLogger(logger) {
		this.logger = logger;
	}
	getPostProcessors() {
		return this.postProcessors || [];
	}
	getPreProcessors() {
		return this.preProcessors || [];
	}
	async init() {
		this.initPromise = (async () => {})();
	}
	toString() {
		const json = {
			features: this.features,
			tools: this.tools,
			baseUrl: this.baseUrl,
			apiKey: this.apiKey,
			multipleKeyStrategy: this.multipleKeyStrategy,
			proxy: this.proxy,
			postProcessors: this.postProcessors?.map((p) => p.id),
			preProcessors: this.preProcessors?.map((p) => p.id)
		};
		return JSON.stringify(json);
	}
	fromString(str) {
		return new BaseClientOptions(JSON.parse(str));
	}
};
const DefaultLogger = new class DefaultLogger$1 {
	name;
	enableColors;
	static COLORS = {
		reset: "\x1B[0m",
		debug: "\x1B[36m",
		info: "\x1B[32m",
		warn: "\x1B[33m",
		error: "\x1B[31m"
	};
	constructor(name = "Chaite", enableColors = true) {
		this.name = name;
		this.enableColors = enableColors;
	}
	formatDate() {
		const now = /* @__PURE__ */ new Date();
		return `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}.${now.getMilliseconds().toString().padStart(3, "0")}`;
	}
	formatMessage(level, msg, args) {
		const prefix = `[${this.name}][${this.formatDate()}][${level}]`;
		const formattedMsg = typeof msg === "string" ? msg : JSON.stringify(msg, null, 2);
		if (this.enableColors) return `${DefaultLogger$1.COLORS[level.toLowerCase()] || ""}${prefix}${DefaultLogger$1.COLORS.reset} ${formattedMsg}`;
		return `${prefix} ${formattedMsg}`;
	}
	debug(msg, ...args) {
		console.log(this.formatMessage("DEBUG", msg, args), ...args);
	}
	error(msg, ...args) {
		console.log(this.formatMessage("ERROR", msg, args), ...args);
	}
	info(msg, ...args) {
		console.log(this.formatMessage("INFO", msg, args), ...args);
	}
	warn(msg, ...args) {
		console.log(this.formatMessage("WARN", msg, args), ...args);
	}
}();
var ChaiteContext = class {
	constructor(logger) {
		this.logger = logger;
	}
	logger;
	chaite;
	options;
	historyMessages;
	event;
	data;
	client;
	/** Set when this context is running inside a background job */
	jobId;
	/** Set when this context is executing a plan */
	planId;
	/** Active skill name for this request */
	skillName;
	/** Active workflow id for this request */
	workflowId;
	/** Resource identity used by usage logging. */
	channelId;
	channelName;
	presetId;
	presetName;
	setHistoryMessages(histories) {
		this.historyMessages = histories;
	}
	getHistoryMessages() {
		return this.historyMessages;
	}
	setOptions(options) {
		this.options = options;
	}
	getOptions() {
		return this.options;
	}
	setEvent(event) {
		this.event = event;
	}
	setChaite(chaite) {
		this.chaite = chaite;
	}
	getEvent() {
		return this.event;
	}
	setData(data) {
		this.data = data;
	}
	getData() {
		return this.data;
	}
	setClient(client) {
		this.client = client;
	}
	getClient() {
		return this.client;
	}
	getChaite() {
		return this.chaite;
	}
};

//#endregion
//#region src/types/tools.ts
var ToolDTO = class ToolDTO extends AbstractShareable {
	constructor(params) {
		super(params);
		this.modelType = "executable";
		this.permission = params.permission || "private";
		this.status = params.status || "enabled";
	}
	status;
	permission;
	toFormatedString(_verbose) {
		let base = `ID: ${this.id}\n工具名称：${this.name}`;
		if (this.description) base += `\n工具描述：${this.description}`;
		if (this.permission) base += `\n权限：${this.permission}`;
		if (this.createdAt) base += `\n创建时间：${this.createdAt}`;
		if (this.updatedAt) base += `\n最后更新时间：${this.updatedAt}`;
		if (this.uploader?.username) base += `\n上传者：@${this.uploader.username}`;
		return base.trimEnd();
	}
	fromString(str) {
		return new ToolDTO(JSON.parse(str));
	}
};
var ToolsGroupDTO = class extends AbstractShareable {
	constructor(params) {
		super(params);
		this.modelType = "settings";
		this.toolIds = params.toolIds || [];
		this.isDefault = params.isDefault;
	}
	toolIds;
	isDefault;
	toFormatedString(_verbose) {
		let base = `工具组名称：${this.name}`;
		if (this.description) base += `\n工具组描述：${this.description}`;
		if (this.createdAt) base += `\n创建时间：${this.createdAt}`;
		if (this.updatedAt) base += `\n最后更新时间：${this.updatedAt}`;
		if (this.uploader?.username) base += `\n上传者：@${this.uploader.username}`;
		return base.trimEnd();
	}
};
/**
* js写的工具可以继承这个抽象类
*/
var CustomTool = class {
	constructor() {
		if (!this.name) this.name = this.function.name;
	}
	type = "function";
	function = {
		name: "",
		description: "",
		parameters: {
			type: "object",
			properties: {},
			required: []
		}
	};
	async run(_args, _context = new ChaiteContext()) {
		throw new Error("Not implemented");
	}
	name;
};

//#endregion
//#region src/types/document.ts
var DocumentPathParser = class {
	isCompatibleType(value) {
		return typeof value === "string";
	}
	supportedExtensions;
	type;
	parse(document) {
		throw new Error("abstract class");
	}
};
var DocumentFileParser = class {
	isCompatibleType(value) {
		return Buffer.isBuffer(value);
	}
	supportedExtensions;
	type;
	parse(document) {
		throw new Error("abstract class");
	}
};

//#endregion
//#region src/types/channel.ts
var ChannelStatistics = class {
	callTimes;
	useToken;
	perModel;
	fromString(str) {
		const channel = JSON.parse(str);
		this.callTimes = channel.callTimes;
		this.useToken = channel.useToken;
		this.perModel = channel.perModel;
		return this;
	}
	toString() {
		return JSON.stringify(this);
	}
};

//#endregion
//#region src/types/adapter.ts
var SendMessageOption = class SendMessageOption {
	constructor(option) {
		this.model = option.model;
		this.temperature = option.temperature;
		this.maxToken = option.maxToken;
		this.systemOverride = option.systemOverride;
		this.disableHistoryRead = option.disableHistoryRead;
		this.disableHistorySave = option.disableHistorySave;
		this.conversationId = option.conversationId;
		this.parentMessageId = option.parentMessageId;
		this.stream = option.stream;
		this.isThinkingModel = option.isThinkingModel;
		this.enableReasoning = option.enableReasoning;
		this.reasoningEffort = option.reasoningEffort;
		this.reasoningBudgetTokens = option.reasoningBudgetTokens;
		this.claudeThinkingMode = option.claudeThinkingMode;
		this.claudeEffort = option.claudeEffort;
		this.openaiReasoningEffort = option.openaiReasoningEffort;
		this.openaiThinkingBudgetTokens = option.openaiThinkingBudgetTokens;
		this.openaiMaxTokenField = option.openaiMaxTokenField;
		this.geminiThinkingLevel = option.geminiThinkingLevel;
		this.toolChoice = option.toolChoice;
		this.preProcessorIds = option.preProcessorIds;
		this.postProcessorIds = option.postProcessorIds;
		this.toolGroupId = option.toolGroupId;
		this.safetySettings = option.safetySettings;
		this.responseModalities = option.responseModalities;
		this.onChunk = option.onChunk;
		this.onMessageWithToolCall = option.onMessageWithToolCall;
		this.toolCallLimit = option.toolCallLimit;
		this._consecutiveToolCallCount = option._consecutiveToolCallCount;
		this._consecutiveIdenticalToolCallCount = option._consecutiveIdenticalToolCallCount;
		this._lastToolCallSignature = option._lastToolCallSignature;
		this.toolTimeoutMs = option.toolTimeoutMs;
		this.jobId = option.jobId;
		this.planId = option.planId;
		this.skillName = option.skillName;
		this.builtinToolCategories = option.builtinToolCategories;
		this.geminiBuiltinTools = option.geminiBuiltinTools;
	}
	static create(options) {
		return options instanceof SendMessageOption ? options : new SendMessageOption(options || {});
	}
	model;
	temperature;
	maxToken;
	/**
	* 将系统提示词覆盖
	*/
	systemOverride;
	/**
	* 本轮对话禁用历史
	*/
	disableHistoryRead;
	/**
	* 禁用本轮对话存储到历史
	*/
	disableHistorySave;
	/**
	* 对话ID。如果不传则默认为第一次对话
	*/
	conversationId;
	/**
	* 上一条消息的ID，如果不传则默认为第一次对话
	*/
	parentMessageId;
	/**
	* 流模式
	*/
	stream;
	/**
	* 是否是思考模型
	*/
	isThinkingModel;
	enableReasoning;
	reasoningEffort;
	reasoningBudgetTokens;
	/** Override auto-detection for renamed Claude models on API gateways. */
	claudeThinkingMode;
	claudeEffort;
	openaiReasoningEffort;
	/** Nonstandard compatible-server extension; never sent to api.openai.com. */
	openaiThinkingBudgetTokens;
	openaiMaxTokenField;
	geminiThinkingLevel;
	toolChoice;
	postProcessorIds;
	preProcessorIds;
	toolGroupId;
	responseModalities;
	safetySettings;
	toolCallLimit;
	_consecutiveToolCallCount;
	_consecutiveIdenticalToolCallCount;
	_lastToolCallSignature;
	/**
	* Per-tool call timeout in ms. Overrides channel-level toolTimeoutMs.
	*/
	toolTimeoutMs;
	/**
	* Agent context fields propagated through the call chain.
	* Set automatically by Chaite when running under a background job or plan.
	*/
	jobId;
	planId;
	skillName;
	/** Preset-selected categories of built-in tools. Undefined keeps compatibility by enabling all. */
	builtinToolCategories;
	/** Gemini Generate Content built-in tools enabled by the preset. */
	geminiBuiltinTools;
	fromString(str) {
		return JSON.parse(str);
	}
	toString() {
		const json = {
			model: this.model,
			temperature: this.temperature,
			maxToken: this.maxToken,
			systemOverride: this.systemOverride,
			disableHistoryRead: this.disableHistoryRead,
			disableHistorySave: this.disableHistorySave,
			conversationId: this.conversationId,
			parentMessageId: this.parentMessageId,
			stream: this.stream,
			isThinkingModel: this.isThinkingModel,
			enableReasoning: this.enableReasoning,
			reasoningEffort: this.reasoningEffort,
			reasoningBudgetTokens: this.reasoningBudgetTokens,
			claudeThinkingMode: this.claudeThinkingMode,
			claudeEffort: this.claudeEffort,
			openaiReasoningEffort: this.openaiReasoningEffort,
			openaiThinkingBudgetTokens: this.openaiThinkingBudgetTokens,
			openaiMaxTokenField: this.openaiMaxTokenField,
			geminiThinkingLevel: this.geminiThinkingLevel,
			toolChoice: this.toolChoice,
			preProcessorIds: this.preProcessorIds,
			postProcessorIds: this.postProcessorIds,
			toolGroupId: this.toolGroupId,
			responseModalities: this.responseModalities,
			safetySettings: this.safetySettings,
			toolCallLimit: this.toolCallLimit,
			builtinToolCategories: this.builtinToolCategories,
			geminiBuiltinTools: this.geminiBuiltinTools
		};
		return JSON.stringify(json);
	}
};
var AbstractHistoryManager = class {
	name;
};

//#endregion
//#region src/const/cloud_api.ts
const API_V1_PREFIX = "/api/v2";
const CloudAPI = {
	USER: API_V1_PREFIX + "/user",
	LIST: {
		tool: API_V1_PREFIX + "/tools",
		processor: API_V1_PREFIX + "/processors",
		channel: API_V1_PREFIX + "/channels",
		"chat-preset": API_V1_PREFIX + "/presets",
		"tool-group": API_V1_PREFIX + "/toolGroups",
		"trigger": API_V1_PREFIX + "/triggers"
	},
	ADD: {
		tool: API_V1_PREFIX + "/tool",
		processor: API_V1_PREFIX + "/processor",
		channel: API_V1_PREFIX + "/channel",
		"chat-preset": API_V1_PREFIX + "/preset",
		"tool-group": API_V1_PREFIX + "/toolGroups",
		"trigger": API_V1_PREFIX + "/trigger"
	},
	GET: {
		tool: API_V1_PREFIX + "/tool/",
		processor: API_V1_PREFIX + "/processor/",
		channel: API_V1_PREFIX + "/channel/",
		"chat-preset": API_V1_PREFIX + "/preset/",
		"tool-group": API_V1_PREFIX + "/toolGroups/",
		"trigger": API_V1_PREFIX + "/trigger/"
	},
	TEMP_SHARE: {
		tool: API_V1_PREFIX + "/tool",
		processor: API_V1_PREFIX + "/processor",
		channel: API_V1_PREFIX + "/channel",
		"chat-preset": API_V1_PREFIX + "/preset",
		"tool-group": API_V1_PREFIX + "/toolGroups",
		"trigger": API_V1_PREFIX + "/trigger"
	},
	DELETE: {
		tool: API_V1_PREFIX + "/tool",
		processor: API_V1_PREFIX + "/processor",
		channel: API_V1_PREFIX + "/channel",
		"chat-preset": API_V1_PREFIX + "/preset",
		"tool-group": API_V1_PREFIX + "/toolGroups",
		"trigger": API_V1_PREFIX + "/trigger"
	}
};

//#endregion
//#region src/const/map.ts
const CHANNEL_STATUS_MAP = {
	enabled: "启用",
	disabled: "禁用"
};
const PROCESSOR_TYPE_MAP = {
	pre: "前置处理器",
	post: "后置处理器"
};

//#endregion
//#region src/types/processors.ts
var ProcessorDTO = class ProcessorDTO extends AbstractShareable {
	constructor(params) {
		super(params);
		this.modelType = "executable";
		if (params.type) this.type = params.type;
	}
	type;
	fromString(str) {
		return new ProcessorDTO(JSON.parse(str));
	}
	toFormatedString(_verbose) {
		let base = `处理器ID：${this.id}`;
		if (this.name) base += `\n处理器名称：${this.name}`;
		if (this.type) base += `\n类型：${PROCESSOR_TYPE_MAP[this.type]}`;
		if (this.description) base += `\n描述：${this.description}`;
		if (this.createdAt) base += `\n创建时间：${this.createdAt}`;
		if (this.updatedAt) base += `\n最后更新时间：${this.updatedAt}`;
		if (this.uploader?.username) base += `\n上传者：@${this.uploader.username}`;
		return base.trimEnd();
	}
};
/**
* 继承这个来实现一个前处理器
*/
var PreProcessor = class {
	type;
	name;
	id;
};
/**
* 继承这个来实现一个后处理器
*/
var PostProcessor = class {
	type;
	name;
	id;
};

//#endregion
//#region src/types/storage.ts
var ChaiteStorage = class {
	getName() {
		return "unknown";
	}
};

//#endregion
//#region src/types/server.ts
var ChaiteResponse = class ChaiteResponse {
	constructor(code, data, message) {
		this.code = code;
		this.data = data;
		this.message = message;
	}
	static ok(data) {
		return new ChaiteResponse(0, data, "ok");
	}
	static okm(data, msg) {
		return new ChaiteResponse(0, data, msg);
	}
	static fail(data, msg) {
		return new ChaiteResponse(-1, data, msg);
	}
	static failc(data, msg, code) {
		return new ChaiteResponse(code, data, msg);
	}
};

//#endregion
//#region src/types/external.ts
var AbstractUserModeSelector = class {};

//#endregion
//#region src/utils/helpers.ts
async function getKey(apiKeys, strategy) {
	const logger = asyncLocalStorage.getStore()?.logger;
	const candidateApiKeys = Array.isArray(apiKeys) ? apiKeys : [apiKeys];
	const keyNum = candidateApiKeys.length;
	if (keyNum === 0) {
		logger.error(`No key ${keyNum} found.`);
		throw new Error("No key provided");
	}
	let apiKey;
	switch (strategy) {
		case MultipleKeyStrategyChoice.RANDOM:
			apiKey = candidateApiKeys[Math.floor(Math.random() * keyNum)];
			break;
		case MultipleKeyStrategyChoice.ROUND_ROBIN:
			logger.warn("ROUND_ROBIN is not supported yet");
			throw new Error("ROUND_ROBIN is not supported yet");
		case MultipleKeyStrategyChoice.CONVERSATION_HASH:
			logger.warn("CONVERSATION_HASH is not supported yet");
			throw new Error("CONVERSATION_HASH is not supported yet");
		default: throw new Error("unknown MultipleKeyStrategy");
	}
	return apiKey;
}
const asyncLocalStorage = new AsyncLocalStorage();
async function useEvent() {
	return asyncLocalStorage.getStore()?.getEvent();
}
/**
* 将JS代码保存到指定目录并导入其默认导出
*
* @param {string} jsContent - JS代码内容
* @param {string} modulesDir - 保存模块的目录
* @param {string} fileName - 文件名（不含路径）
* @param {Function} AbstractClass - 抽象类，用于检查实例是否继承自它
* @returns {Promise<T | null>} 如果默认导出继承自AbstractClass则返回该实例，否则返回null
*/
async function saveAndLoadModule(jsContent, modulesDir, fileName, AbstractClass) {
	await fs.mkdir(modulesDir, { recursive: true });
	const filePath = path$1.join(modulesDir, fileName);
	await fs.writeFile(filePath, jsContent, "utf8");
	try {
		const module = await import(`${`file://${path$1.resolve(filePath)}`}?update=${Date.now()}`);
		if (!("default" in module)) return null;
		const instance = module.default;
		if (instance instanceof AbstractClass) return instance;
		return null;
	} catch (error) {
		console.error(`导入模块 ${fileName} 时出错:`, error);
		return null;
	}
}
/**
* 解析 JavaScript 代码中的 class 变量 name 的值
* @param {string} code - 输入的 JavaScript 代码
* @returns {string|null} - 解析出的 class 的 name 值，或者 null 如果没有找到
*/
function extractClassName(code) {
	const match = /class\s+\w+\s+extends\s+\w+\s+{[\s\S]*?name\s*=\s*['"]([^'"]+)['"]/.exec(code);
	return match ? match[1] : null;
}

//#endregion
//#region src/utils/kv_history.ts
var KVHistoryManager = class {
	constructor(kvStore, name) {
		this.kvStore = kvStore;
		this.name = name;
	}
	getConversationKey(conversationId) {
		return `conversation:${conversationId}`;
	}
	getMessageKey(conversationId, messageId) {
		return `${this.getConversationKey(conversationId)}:message:${messageId}`;
	}
	async saveHistory(message, conversationId) {
		const messageKey = this.getMessageKey(conversationId, message.id);
		await this.kvStore.set(messageKey, JSON.stringify(message));
		const conversationKey = this.getConversationKey(conversationId);
		const messageList = JSON.parse(await this.kvStore.get(conversationKey) || "[]");
		messageList.push(message.id);
		await this.kvStore.set(conversationKey, JSON.stringify(messageList));
	}
	async getHistory(messageId, conversationId) {
		if (!conversationId) return [];
		if (!messageId) throw new Error("unspecified message id is not implemented yet");
		let parentId = messageId;
		const histories = [];
		while (parentId) {
			const history = await this.getOneHistory(parentId, conversationId);
			if (history) {
				histories.push(history);
				parentId = history.parentId;
			} else parentId = null;
		}
		return histories.reverse();
	}
	async deleteConversation(conversationId) {
		const conversationKey = this.getConversationKey(conversationId);
		const messageList = JSON.parse(await this.kvStore.get(conversationKey) || "[]");
		for (const messageId of messageList) await this.kvStore.delete(this.getMessageKey(conversationId, messageId));
		await this.kvStore.delete(conversationKey);
	}
	async removeHistory(messageId, conversationId) {
		const target = await this.getOneHistory(messageId, conversationId);
		if (!target) return;
		const conversationKey = this.getConversationKey(conversationId);
		const messageList = JSON.parse(await this.kvStore.get(conversationKey) || "[]");
		for (const id of messageList) {
			const message = await this.getOneHistory(id, conversationId);
			if (message?.parentId === messageId) {
				message.parentId = target.parentId;
				await this.kvStore.set(this.getMessageKey(conversationId, id), JSON.stringify(message));
			}
		}
		await this.kvStore.delete(this.getMessageKey(conversationId, messageId));
		await this.kvStore.set(conversationKey, JSON.stringify(messageList.filter((id) => id !== messageId)));
	}
	async getOneHistory(messageId, conversationId) {
		const messageKey = this.getMessageKey(conversationId, messageId);
		const messageData = await this.kvStore.get(messageKey);
		return messageData ? JSON.parse(messageData) : void 0;
	}
};

//#endregion
//#region src/utils/history.ts
var InMemoryHistoryManager = class extends AbstractHistoryManager {
	cache;
	constructor() {
		super();
		this.name = "InMemoryHistoryManager";
		this.cache = /* @__PURE__ */ new Map();
	}
	async saveHistory(message, conversationId) {
		if (!this.cache.has(conversationId)) this.cache.set(conversationId, /* @__PURE__ */ new Map());
		this.cache.get(conversationId)?.set(message.id, message);
	}
	async getHistory(messageId, conversationId) {
		if (!conversationId) return [];
		if (!messageId) throw new Error("unspecified message id is not implemented yet");
		let parentId = messageId;
		const histories = [];
		while (parentId) {
			const history = await this.getOneHistory(parentId, conversationId);
			if (history) {
				histories.push(history);
				parentId = history.parentId;
			} else parentId = null;
		}
		return histories.reverse();
	}
	async deleteConversation(conversationId) {
		this.cache.delete(conversationId);
	}
	async removeHistory(messageId, conversationId) {
		const messages = this.cache.get(conversationId);
		const target = messages?.get(messageId);
		if (!messages || !target) return;
		for (const message of messages.values()) if (message.parentId === messageId) message.parentId = target.parentId;
		messages.delete(messageId);
	}
	async getOneHistory(messageId, conversationId) {
		return this.cache.get(conversationId)?.get(messageId);
	}
	name;
};
var history_default = new InMemoryHistoryManager();

//#endregion
//#region src/rag/text.ts
var TextProcessor = class {
	static punctuationRegex = /[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~，。！？；：（）、]/g;
	static stopWords = new Set([
		"a",
		"an",
		"and",
		"are",
		"as",
		"at",
		"be",
		"by",
		"for",
		"from",
		"has",
		"he",
		"in",
		"is",
		"it",
		"its",
		"of",
		"on",
		"that",
		"the",
		"to",
		"was",
		"were",
		"will",
		"with",
		"的",
		"了",
		"和",
		"是",
		"就",
		"都",
		"而",
		"及",
		"与",
		"着",
		"或",
		"一个",
		"没有",
		"我们",
		"你们",
		"他们",
		"很",
		"但是",
		"然而",
		"不过",
		"因为",
		"所以",
		"如果",
		"虽然",
		"尽管"
	]);
	/**
	* 将文本分割成小段落
	* @param text 输入的长文本
	* @param maxLength 每个段落的最大长度
	* @returns 分割后的段落数组
	*/
	static splitIntoChunks(text, maxLength) {
		const chunks = [];
		let currentChunk = "";
		const sentences = text.split(/[.。!！?？]+/);
		for (const sentence of sentences) if ((currentChunk + sentence).length <= maxLength) currentChunk += (currentChunk ? " " : "") + sentence.trim();
		else {
			if (currentChunk) chunks.push(currentChunk);
			currentChunk = sentence.trim();
		}
		if (currentChunk) chunks.push(currentChunk);
		return chunks;
	}
	/**
	* 清理和标准化文本
	* @param text 输入文本
	* @returns 清理后的文本
	*/
	static cleanText(text) {
		return text.replace(this.punctuationRegex, "").replace(/\s+/g, " ").trim();
	}
	/**
	* 简单的分词（按空格分割英文，按字符分割中文）
	* @param text 输入文本
	* @returns 分词后的数组
	*/
	static tokenize(text) {
		const words = [];
		let currentWord = "";
		for (const char of text) if (/[\u4e00-\u9fa5]/.test(char)) {
			if (currentWord) {
				words.push(currentWord);
				currentWord = "";
			}
			words.push(char);
		} else if (/\s/.test(char)) {
			if (currentWord) {
				words.push(currentWord);
				currentWord = "";
			}
		} else currentWord += char;
		if (currentWord) words.push(currentWord);
		return words;
	}
	/**
	* 从文本中移除停用词
	* @param text 输入文本
	* @returns 移除停用词后的文本
	*/
	static removeStopWords(text) {
		return this.tokenize(text).filter((word) => !this.stopWords.has(word.toLowerCase())).join(" ");
	}
	/**
	* 提取文本中的关键词（基于简单频率）
	* @param text 输入文本
	* @param topN 返回的关键词数量
	* @returns 关键词数组
	*/
	static extractKeywords(text, topN = 5) {
		const words = this.tokenize(this.removeStopWords(this.cleanText(text)));
		const wordFrequency = {};
		for (const word of words) wordFrequency[word] = (wordFrequency[word] || 0) + 1;
		return Object.entries(wordFrequency).sort((a, b) => b[1] - a[1]).slice(0, topN).map((entry) => entry[0]);
	}
	/**
	* 计算两个文本之间的简单相似度
	* @param text1 第一个文本
	* @param text2 第二个文本
	* @returns 相似度分数（0-1之间）
	*/
	static simpleSimilarity(text1, text2) {
		const set1 = new Set(this.tokenize(this.removeStopWords(this.cleanText(text1))));
		const set2 = new Set(this.tokenize(this.removeStopWords(this.cleanText(text2))));
		const intersection = new Set([...set1].filter((x) => set2.has(x)));
		const union = new Set([...set1, ...set2]);
		return intersection.size / union.size;
	}
};

//#endregion
//#region src/rag/result.ts
var RAGAggregator = class {
	/**
	* 聚合多个RAG结果
	* @param results RAG结果数组
	* @param maxLength 聚合结果的最大长度
	* @returns 聚合后的文本
	*/
	static aggregate(results, maxLength = 1e3) {
		const sortedResults = results.sort((a, b) => b.score - a.score);
		let aggregatedContent = "";
		for (const result of sortedResults) if (aggregatedContent.length + result.content.length <= maxLength) aggregatedContent += (aggregatedContent ? " " : "") + result.content;
		else break;
		return aggregatedContent.trim();
	}
	/**
	* 过滤结果集
	* @param results RAG结果数组
	* @param minScore 最小分数阈值
	* @returns 过滤后的结果数组
	*/
	static filterResults(results, minScore) {
		return results.filter((result) => result.score >= minScore);
	}
};

//#endregion
//#region src/rag/manager.ts
var RAGManager = class {
	constructor(vectorDb, vectorizer) {
		this.vectorDb = vectorDb;
		this.vectorizer = vectorizer;
	}
	/**
	* 添加文档到 RAG 系统
	* @param document 文档文本
	* @param maxNum 最大分割数
	*/
	async addDocument(document, maxNum = 100) {
		const chunks = TextProcessor.splitIntoChunks(document, maxNum);
		const vectors = await this.vectorizer.batchTextToVector(chunks);
		await this.vectorDb.addVectors(vectors, chunks);
	}
	/**
	* 执行 RAG 查询
	* @param query 查询文本
	* @param k 返回结果数量
	* @returns 查询结果
	*/
	async query(query, k) {
		const queryVector = await this.vectorizer.textToVector(query);
		return (await this.vectorDb.search(queryVector, k)).map((r) => ({
			content: r.text,
			score: r.score
		}));
	}
	/**
	* 聚合检索出来的结果
	* @param results 文本形式
	* @param filterScore 过滤的最低分数
	*/
	getAggregatedResults(results, filterScore) {
		if (filterScore) results = RAGAggregator.filterResults(results, filterScore);
		return RAGAggregator.aggregate(results);
	}
};

//#endregion
//#region src/rag/vector.ts
var AbstractVectorDatabase = class {};

//#endregion
//#region src/rag/impl/VectorizerImpl.ts
var VectorizerImpl = class {
	constructor(client, model, dimensions) {
		this.client = client;
		this.model = model;
		this.dimensions = dimensions;
	}
	async textToVector(text) {
		return (await this.client.getEmbedding(text, {
			model: this.model,
			dimensions: this.dimensions
		})).embeddings[0];
	}
	async batchTextToVector(texts) {
		return (await this.client.getEmbedding(texts, {
			model: this.model,
			dimensions: this.dimensions
		})).embeddings;
	}
};

//#endregion
//#region src/rag/impl/PdfParser.ts
var PdfFileParser = class extends DocumentPathParser {
	constructor() {
		super();
		this.type = "pdf";
		this.supportedExtensions = [".pdf"];
		this.initPromise = this.initializePdfParse();
	}
	initPromise;
	valid;
	type;
	supportedExtensions;
	async initializePdfParse() {
		this.valid = await import("pdf-parse").then(() => true).catch(() => false);
	}
	async ready() {
		await this.initPromise;
	}
	async parse(documentPath) {
		if (this.valid) {
			const buffer = fs$2.readFileSync(documentPath);
			const { PDFParse } = await import("pdf-parse");
			const parser = new PDFParse({ data: buffer });
			const result = await parser.getText();
			await parser.destroy();
			return result.text;
		}
		throw new Error("PDF parsing is not available. To enable this feature, please install pdf-parse: npm install pdf-parse");
	}
};
var PdfBufferParser = class extends DocumentFileParser {
	constructor() {
		super();
		this.type = "pdf";
		this.supportedExtensions = [".pdf"];
		this.initPromise = this.initializePdfParse();
	}
	initPromise;
	async initializePdfParse() {
		try {
			await import("pdf-parse");
			this.valid = true;
		} catch {
			this.valid = false;
		}
	}
	valid;
	type;
	supportedExtensions;
	async ready() {
		await this.initPromise;
	}
	async parse(buffer) {
		if (this.valid) {
			const { PDFParse } = await import("pdf-parse");
			const parser = new PDFParse({ data: buffer });
			const result = await parser.getText();
			await parser.destroy();
			return result.text;
		}
		throw new Error("PDF parsing is not available. To enable this feature, please install pdf-parse: npm install pdf-parse");
	}
};

//#endregion
//#region src/rag/impl/DocxParser.ts
var import_lib$1 = /* @__PURE__ */ __toESM(require_lib(), 1);
var DocxFileParser = class extends DocumentPathParser {
	constructor() {
		super();
		this.type = "docx";
		this.supportedExtensions = ["docx"];
	}
	type;
	supportedExtensions;
	async parse(documentPath) {
		return (await import_lib$1.extractRawText({ path: documentPath })).value;
	}
};
var DocxBufferParser = class extends DocumentFileParser {
	constructor() {
		super();
		this.type = "docx";
		this.supportedExtensions = ["docx"];
	}
	type;
	supportedExtensions;
	async parse(buffer) {
		return (await import_lib$1.extractRawText({ buffer })).value;
	}
};

//#endregion
//#region src/rag/impl/PureTextParser.ts
const pureTextExtensions = [
	".txt",
	".text",
	".md",
	".markdown",
	".html",
	".htm",
	".xml",
	".yaml",
	".yml",
	".json",
	"",
	".jsx",
	".ts",
	".tsx",
	".py",
	".java",
	".c",
	".cpp",
	".h",
	".hpp",
	".cs",
	".go",
	".rb",
	".php",
	".swift",
	".kt",
	".kts",
	".scala",
	".rs",
	".sh",
	".bash",
	".pl",
	".lua",
	".ini",
	".cfg",
	".conf",
	".properties",
	".env",
	".css",
	".scss",
	".sass",
	".less",
	".sql",
	".r",
	".vbs",
	".ps1",
	".log",
	".csv",
	".tsv",
	".gitignore",
	".gitattributes",
	".npmrc",
	".babelrc",
	".eslintrc",
	".tex"
];
var PureTextFileParser = class extends DocumentPathParser {
	constructor() {
		super();
		this.type = "txt";
		this.supportedExtensions = pureTextExtensions;
	}
	type;
	supportedExtensions;
	async parse(documentPath) {
		return fs$2.readFileSync(path$2.resolve(documentPath)).toString("utf8");
	}
};
var PureTextBufferParser = class extends DocumentFileParser {
	constructor() {
		super();
		this.type = "txt";
		this.supportedExtensions = pureTextExtensions;
	}
	type;
	supportedExtensions;
	async parse(buffer) {
		return buffer.toString("utf8");
	}
};

//#endregion
//#region src/utils/document.ts
/**
* 文档解析器管理
*/
var DocumentParserManager = class {
	parsers = /* @__PURE__ */ new Map();
	constructor() {
		this.parsers = /* @__PURE__ */ new Map();
	}
	route(ext, target) {
		const parsers = this.parsers.get(ext);
		if (!parsers) return void 0;
		return parsers.find((parser) => parser.isCompatibleType(target));
	}
	register(parser) {
		if (!parser) return this;
		parser.supportedExtensions.forEach((ext) => {
			if (!this.parsers.has(ext)) this.parsers.set(ext, []);
			this.parsers.get(ext).push(parser);
		});
		return this;
	}
};
const documentParserManager = new DocumentParserManager();
documentParserManager.register(new DocxBufferParser()).register(new DocxFileParser()).register(new PureTextBufferParser()).register(new PureTextFileParser());
(async () => {
	const pdfFileParser = new PdfFileParser();
	await pdfFileParser.ready();
	if (pdfFileParser.valid) documentParserManager.register(pdfFileParser);
	const pdfBufferParser = new PdfBufferParser();
	await pdfBufferParser.ready();
	if (pdfBufferParser.valid) documentParserManager.register(pdfBufferParser);
})();

//#endregion
//#region src/utils/axios.ts
/**
* 创建HTTP客户端
*/
var HttpClient = class {
	instance;
	options;
	/**
	* 构造HTTP客户端
	* @param options 配置选项
	*/
	constructor(options = {}) {
		this.options = {
			baseURL: "",
			timeout: 1e4,
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json"
			},
			authorizationPrefix: "Bearer",
			...options
		};
		this.instance = this.createAxiosInstance();
		this.setupInterceptors();
	}
	/**
	* 创建Axios实例
	*/
	createAxiosInstance() {
		return axios_default.create({
			baseURL: this.options.baseURL,
			timeout: this.options.timeout,
			headers: this.options.headers
		});
	}
	/**
	* 设置拦截器
	*/
	setupInterceptors() {
		this.instance.interceptors.request.use(async (config) => {
			if (this.options.onRequest) config = this.options.onRequest(config);
			if (this.options.getToken && config.headers) {
				const token = await this.options.getToken();
				if (token) config.headers.Authorization = `${this.options.authorizationPrefix} ${token}`;
			}
			return config;
		}, (error) => {
			return Promise.reject(error);
		});
		this.instance.interceptors.response.use((response) => {
			if (this.options.onResponse) return this.options.onResponse(response.data);
			return response.data;
		}, (error) => {
			const apiError = this.normalizeError(error);
			if (this.options.onError) return Promise.reject(this.options.onError(apiError));
			return Promise.reject(apiError);
		});
	}
	/**
	* 标准化错误对象
	*/
	normalizeError(error) {
		if (axios_default.isAxiosError(error)) {
			if (error.response) return {
				status: error.response.status,
				data: error.response.data,
				message: `Request failed with status code ${error.response.status}`,
				originalError: error
			};
			else if (error.request) return {
				request: error.request,
				message: "No response received from server",
				originalError: error
			};
		}
		if (error instanceof Error) return {
			message: error.message,
			originalError: error
		};
		return {
			message: "Unknown error occurred",
			originalError: error instanceof Error ? error : new Error(String(error))
		};
	}
	/**
	* 更新配置
	* @param options 新配置
	*/
	updateOptions(options) {
		this.options = {
			...this.options,
			...options
		};
		this.instance = this.createAxiosInstance();
		this.setupInterceptors();
	}
	/**
	* 获取底层 Axios 实例
	*/
	getAxiosInstance() {
		return this.instance;
	}
	/**
	* HTTP GET 请求
	*/
	async get(url, config) {
		return this.instance.get(url, config);
	}
	/**
	* HTTP POST 请求
	*/
	async post(url, data, config) {
		return this.instance.post(url, data, config);
	}
	/**
	* HTTP PUT 请求
	*/
	async put(url, data, config) {
		return this.instance.put(url, data, config);
	}
	/**
	* HTTP DELETE 请求
	*/
	async delete(url, config) {
		return this.instance.delete(url, config);
	}
	/**
	* HTTP PATCH 请求
	*/
	async patch(url, data, config) {
		return this.instance.patch(url, data, config);
	}
};
/**
* 创建默认的HTTP客户端
*/
const createHttpClient = (options) => {
	return new HttpClient(options);
};

//#endregion
//#region src/utils/config.ts
const DEFAULT_HOST = "127.0.0.1";
const DEFAULT_PORT = 48370;
var GlobalConfig = class extends EventEmitter {
	/**
	* jwt密钥
	*/
	authKey;
	/**
	* 监听地址
	*/
	host;
	/**
	* 监听端口
	*/
	port;
	/**
	* 是否开启调试模式
	*/
	debug;
	/**
	* 登录有效期，单位秒
	*/
	loginValidTime;
	setAuthKey(key) {
		if (key === this.authKey) return;
		this.emit("change", {
			key: "authKey",
			newVal: key,
			oldVal: this.authKey
		});
		this.authKey = key;
	}
	setHost(host) {
		if (host === this.host) return;
		this.emit("change", {
			key: "host",
			newVal: host,
			oldVal: this.host
		});
		this.host = host;
	}
	setPort(port) {
		if (port === this.port) return;
		this.emit("change", {
			key: "port",
			newVal: port,
			oldVal: this.port
		});
		this.port = port;
	}
	setDebug(debug) {
		if (debug === this.debug) return;
		this.emit("change", {
			key: "debug",
			newVal: debug,
			oldVal: this.debug
		});
		this.debug = debug;
	}
	setLoginValidTime(time) {
		if (time === this.loginValidTime) return;
		this.emit("change", {
			key: "loginValidTime",
			newVal: time,
			oldVal: this.loginValidTime
		});
		this.loginValidTime = time;
	}
	getAuthKey() {
		return this.authKey;
	}
	getHost() {
		return this.host || DEFAULT_HOST;
	}
	getPort() {
		return this.port || DEFAULT_PORT;
	}
	getDebug() {
		return this.debug;
	}
	getLoginValidTime() {
		return this.loginValidTime || 1440 * 60;
	}
};

//#endregion
//#region src/utils/auth.ts
var import_jsonwebtoken = /* @__PURE__ */ __toESM(require_jsonwebtoken(), 1);
var FrontEndAuthHandler = class {
	token;
	constructor() {}
	generateToken(timeout = 300, onetime = false) {
		const token = `${Math.floor(Date.now() / 1e3)}-${Math.random().toString(36).substring(2, 15)}`;
		if (!onetime) {
			this.token = token;
			setTimeout(() => {
				this.token = null;
			}, timeout * 1e3);
		}
		return token;
	}
	validateToken(token) {
		if (token === this.token) {
			this.token = null;
			return true;
		}
		return false;
	}
	static generateJWT(key) {
		return import_jsonwebtoken.default.sign({ key }, key, { expiresIn: "30d" });
	}
	static validateJWT(key, token) {
		try {
			import_jsonwebtoken.default.verify(token, key);
			return true;
		} catch (error) {
			return false;
		}
	}
};

//#endregion
//#region src/utils/logger.ts
function getLogger() {
	return (asyncLocalStorage.getStore()?.chaite)?.getLogger() || DefaultLogger;
}

//#endregion
//#region src/utils/hash.ts
function getMd5(str) {
	return crypto$1.createHash("md5").update(str).digest("hex");
}

//#endregion
//#region src/share/shareable.ts
/**
* T是DTO
* C是T对应的可执行的实例类型
* @interface ExecutableShareableManager
*/
var ExecutableShareableManager = class {
	watcher = null;
	/**
	* 存储示例名称和文件名的映射
	* @private
	*/
	instanceMap = /* @__PURE__ */ new Map();
	/**
	* codeDirectory是存放实际代码的目录
	* @private
	*/
	codeDirectory;
	cloudService;
	constructor(type, codeDirectory, storage) {
		this.type = type;
		this.storage = storage;
		this.codeDirectory = codeDirectory;
	}
	setCloudService(cloudService) {
		this.cloudService = cloudService;
	}
	/**
	* 只有可执行类型的实例才需要，如工具、处理器等。设置类不需要
	* @private
	*/
	async initialize() {
		await this.scanInstances();
		await this.setupFileWatcher();
	}
	async setupFileWatcher() {
		if (this.watcher) await this.watcher.close();
		this.watcher = esm_default.watch(this.codeDirectory, {
			persistent: true,
			ignoreInitial: true,
			ignorePermissionErrors: true,
			depth: 1
		}).on("all", async (event, filepath) => {
			if (![
				"add",
				"change",
				"unlink"
			].includes(event)) return;
			if (path$1.extname(filepath) !== ".js") return;
			await this.scanInstances();
			getLogger().debug(`File ${filepath} ${event}, rescanned instances`);
		});
		getLogger().debug(`File watcher set up for directory: ${this.codeDirectory}`);
	}
	async scanInstances() {
		try {
			const files = await promises$1.readdir(this.codeDirectory);
			const newInstanceMap = /* @__PURE__ */ new Map();
			for (const file of files) if (path$1.extname(file) === ".js") try {
				const filePath = path$1.join(this.codeDirectory, file);
				const module = await import(`file://${path$1.resolve(filePath).replace(/\\/g, "/")}?t=${Date.now()}`);
				const instance = this.resolveModuleInstance(module);
				if (instance && typeof instance === "object" && typeof instance.name === "string") {
					const instanceName = instance.name;
					getLogger().debug(`Loaded ${this.type} '${instanceName}' from file '${file}'`);
					newInstanceMap.set(instanceName, file);
				}
			} catch (error) {
				getLogger().error(`Error loading ${this.type} from file '${file}':`, error);
			}
			this.instanceMap = newInstanceMap;
			getLogger().info(`Scanned ${this.instanceMap.size} ${this.type}: [${[...this.instanceMap.keys()].join(", ")}]`);
		} catch (error) {
			getLogger().error(`Error scanning ${this.type} directory:`, error);
		}
	}
	/**
	* 返回实例名字们
	* @returns 实例名字列表
	*/
	async listInstanceNames() {
		return Array.from(this.instanceMap.keys());
	}
	async listInstances() {
		return this.storage.listItems();
	}
	async getInstanceT(id) {
		return this.storage.getItem(id);
	}
	/**
	* 获取实例对象而非Shareable DTO
	* @param name
	*/
	async getInstance(name) {
		const filename = this.instanceMap.get(name);
		if (!filename) return void 0;
		const filePath = path$1.join(this.codeDirectory, filename);
		const fileURL = `file://${path$1.resolve(filePath).replace(/\\/g, "/")}`;
		try {
			const module = await import(fileURL + `?t=${Date.now()}`);
			return this.resolveModuleInstance(module);
		} catch (error) {
			getLogger().error(`Error loading tool '${name}':`, error);
			return;
		}
	}
	/**
	* Plugins historically used both `export default new Tool()` and
	* `export class MyProcessor ...`. Resolve both shapes from the same loader.
	*/
	resolveModuleInstance(module) {
		const candidates = [module.default, ...Object.entries(module).filter(([key]) => key !== "default").map(([, value]) => value)];
		for (const candidate of candidates) {
			if (candidate && typeof candidate === "object" && typeof candidate.name === "string") return candidate;
			if (typeof candidate === "function") try {
				const instance = new candidate();
				if (instance && typeof instance === "object" && typeof instance.name === "string") return instance;
			} catch {}
		}
	}
	/**
	* 新增或更新
	* 有id就是更新，靠storage实现去控制，这里不管
	* @param instance
	* @return id
	*/
	async addInstance(instance) {
		const cleanObj = JSON.parse(JSON.stringify(instance));
		cleanObj.md5 = "";
		instance.md5 = getMd5(JSON.stringify(cleanObj));
		const id = await this.storage.setItem(instance.id, instance);
		await this.addInstanceCode(instance.name, instance.code);
		return id;
	}
	async addInstanceCode(name, code) {
		const filename = `${name.replace(/[^a-zA-Z0-9_]/g, "_")}.js`;
		const filePath = path$1.join(this.codeDirectory, filename);
		await promises$1.writeFile(filePath, code);
	}
	async upsertInstanceT(t) {
		const { name, code } = t;
		if (!name || !code) throw new Error("name and code are required");
		const existInstance = await this.storage.getItem(t.id);
		if (existInstance) {
			const existName = existInstance.name;
			if (existName !== name) {
				const oldFilename = this.instanceMap.get(existName);
				if (oldFilename) {
					getLogger().debug(`Removing old file for instance '${existName}'`);
					await promises$1.unlink(path$1.join(this.codeDirectory, oldFilename));
				}
			}
		}
		return this.addInstance(t);
	}
	async getInstanceTByCloudId(cloudId) {
		return this.storage.listItemsByEqFilter({ cloudId });
	}
	async renameFile(id, oldName, newName) {
		const filename = `${oldName.replace(/[^a-zA-Z0-9_]/g, "_")}.js`;
		if (filename) {
			const filePath = path$1.join(this.codeDirectory, filename);
			const newFilename = `${newName.replace(/[^a-zA-Z0-9_]/g, "_")}.js`;
			const newFilePath = path$1.join(this.codeDirectory, newFilename);
			await promises$1.rename(filePath, newFilePath);
		}
	}
	async deleteInstance(id) {
		const t = await this.storage.getItem(id);
		if (!t) return;
		const filename = this.instanceMap.get(t.name);
		if (filename) {
			const filePath = path$1.join(this.codeDirectory, filename);
			await promises$1.unlink(filePath);
		}
		await this.storage.removeItem(id);
	}
	checkCloudService() {
		if (!this.cloudService) throw new Error("Cloud service is not initialized");
		return this.cloudService;
	}
	async shareToCloud(id) {
		const service = this.checkCloudService();
		const t = await this.getInstanceT(id);
		if (!t) throw new Error(`${this.type} not found`);
		const instance = await service.upload(t);
		if (instance) {
			instance.cloudId = instance.id;
			instance.id = t.id;
			await this.storage.setItem(id, instance);
		}
		return instance?.id;
	}
	async listFromCloud(filter, query, searchOption) {
		const result = await this.checkCloudService().list(filter, query, searchOption);
		const downloaded = await this.storage.listItemsByInQuery([{
			field: "cloudId",
			values: result.items.map((item) => item.id)
		}]);
		result.items.forEach((item) => {
			const local = downloaded.find((d) => d.cloudId === item.id);
			if (local) item.downloaded = local.id;
		});
		return result;
	}
	async getFromCloud(shareId) {
		return await this.checkCloudService().download(shareId);
	}
	async shareP2P(name) {
		const service = this.checkCloudService();
		const serialized = await this.serializeInstance(name);
		if (!serialized) throw new Error(`${this.type} not found`);
		return service.initializeTransfer(serialized);
	}
	async dispose() {
		if (this.watcher) {
			await this.watcher.close();
			this.watcher = null;
		}
	}
};
var NonExecutableShareableManager = class {
	cloudService;
	constructor(type, storage) {
		this.type = type;
		this.storage = storage;
	}
	setCloudService(cloudService) {
		this.cloudService = cloudService;
	}
	async addInstance(instance) {
		return await this.storage.setItem(instance.id, instance);
	}
	async deleteInstance(key) {
		await this.storage.removeItem(key);
	}
	async listInstances() {
		return await this.storage.listItems();
	}
	async getInstance(key) {
		return await this.storage.getItem(key);
	}
	async upsertInstance(t) {
		const { name } = t;
		if (!name) throw new Error("name is required");
		return this.addInstance(t);
	}
	async getInstanceByCloudId(cloudId) {
		return this.storage.listItemsByEqFilter({ cloudId });
	}
	checkCloudService() {
		if (!this.cloudService) throw new Error("Cloud service is not initialized");
		return this.cloudService;
	}
	async shareToCloud(key) {
		const service = this.checkCloudService();
		const item = await this.storage.getItem(key);
		if (!item) throw new Error(`${this.type} not found`);
		return (await service.upload(item))?.id;
	}
	async shareP2P(key) {
		const service = this.checkCloudService();
		const item = await this.storage.getItem(key);
		if (!item) throw new Error(`${this.type} not found`);
		return service.initializeTransfer(item);
	}
	async getFromCloud(shareId) {
		return await this.checkCloudService().download(shareId);
	}
	async listFromCloud(filter, query, searchOption) {
		return await this.checkCloudService().list(filter, query, searchOption);
	}
	async deleteFromCloud(key) {
		await this.checkCloudService().delete(key);
	}
};

//#endregion
//#region src/share/tool.ts
var ToolManager = class ToolManager extends ExecutableShareableManager {
	static instance;
	constructor(toolsDirectory, storage) {
		super("tool", toolsDirectory, storage);
	}
	setCloudService(cloudService) {
		this.cloudService = cloudService;
	}
	static async init(toolsDirectory, storage) {
		if (ToolManager.instance) return ToolManager.instance;
		ToolManager.instance = new ToolManager(toolsDirectory, storage);
		await ToolManager.instance.initialize();
		return ToolManager.instance;
	}
	static async getInstance() {
		if (!ToolManager.instance) return null;
		return ToolManager.instance;
	}
	async serializeInstance(name) {
		const filename = this.instanceMap.get(name);
		if (!filename) return null;
		const filePath = path$1.join(this.codeDirectory, filename);
		try {
			return new ToolDTO({
				name,
				code: await promises$1.readFile(filePath, "utf-8")
			});
		} catch (error) {
			console.error(`Error serializing tool '${name}':`, error);
			return null;
		}
	}
};

//#endregion
//#region src/channels/channels.ts
var DefaultChannelLoadBalancer = class {
	constructor() {}
	async getChannel(name, channels) {
		const priorityGroups = this.groupByPriority(channels);
		for (const group of priorityGroups) {
			const availableChannels = group.filter((c) => c.status === "enabled");
			if (availableChannels.length > 0) return this.selectByWeight(availableChannels);
		}
		throw new Error("No available channels");
	}
	groupByPriority(channels) {
		const priorityMap = /* @__PURE__ */ new Map();
		channels.forEach((channel) => {
			const group = priorityMap.get(channel.priority) || [];
			group.push(channel);
			priorityMap.set(channel.priority, group);
		});
		return Array.from(priorityMap.keys()).sort((a, b) => b - a).map((priority) => priorityMap.get(priority));
	}
	selectByWeight(channels) {
		const totalWeight = channels.reduce((sum, c) => sum + c.weight, 0);
		let random = Math.random() * totalWeight;
		for (const channel of channels) {
			random -= channel.weight;
			if (random <= 0) return channel;
		}
		return channels[0];
	}
	/**
	* 获取渠道列表及其分配的数量
	* generated by qwen-2.5-max
	*
	* @param modelName 模型名称
	* @param channels 渠道列表
	* @param totalQuantity 总数量
	* @returns 返回一个包含渠道及其分配数量的数组
	*/
	async getChannels(modelName, channels, totalQuantity) {
		const supportedChannels = channels.filter((channel) => channel.models.some((m) => m.name === modelName));
		if (supportedChannels.length === 0) throw new Error("No channels support the specified model");
		const highestPriorityGroup = this.groupByPriority(supportedChannels)[0];
		if (!highestPriorityGroup || highestPriorityGroup.length === 0) throw new Error("No available channels with the highest priority");
		const totalWeight = highestPriorityGroup.reduce((sum, c) => sum + c.weight, 0);
		const result = [];
		let remainingQuantity = totalQuantity;
		for (const channel of highestPriorityGroup) {
			const allocatedQuantity = Math.floor(channel.weight / totalWeight * totalQuantity);
			result.push({
				channel,
				quantity: allocatedQuantity
			});
			remainingQuantity -= allocatedQuantity;
		}
		if (remainingQuantity > 0 && result.length > 0) result[0].quantity += remainingQuantity;
		return result;
	}
};
/**
* 渠道
* 每个渠道对应一个adapter，并记录客户端的options
*/
var Channel = class Channel extends AbstractShareable {
	constructor(params) {
		super(params);
		this.modelType = "settings";
		this.models = (params.models || []).map((m) => typeof m === "string" ? {
			name: m,
			features: ["chat", "tool"]
		} : m);
		if (params.adapterType) this.adapterType = params.adapterType;
		if (params.options) this.options = new BaseClientOptions().fromString(JSON.stringify(params.options));
		this.weight = params.weight || 1;
		this.priority = params.priority || 1;
		this.status = params.status || "enabled";
		this.disabledReason = params.disabledReason;
		this.statistics = params.statistics || new ChannelStatistics();
		this.init();
	}
	async init() {
		if (this.options) return this.options.ready();
	}
	async ready() {
		await this.init();
	}
	getOptionsForModel(modelName) {
		const modelConfig = this.models.find((model) => model.name === modelName);
		return BaseClientOptions.create({
			...this.options,
			features: modelConfig?.features || this.options.features || []
		});
	}
	adapterType;
	options;
	models;
	type;
	weight;
	priority;
	status;
	disabledReason;
	statistics;
	fromString(str) {
		return new Channel(JSON.parse(str));
	}
	toString() {
		const toJsonStr = {
			id: this.id,
			models: this.models.map((m) => ({
				name: m.name,
				features: m.features
			})),
			adapterType: this.adapterType,
			options: this.options.toString(),
			name: this.name,
			type: this.type,
			weight: this.weight,
			statistics: this.statistics.toString(),
			status: this.status,
			priority: this.priority,
			disabledReason: this.disabledReason
		};
		return JSON.stringify(toJsonStr);
	}
	toFormatedString(verbose = false) {
		let base = `渠道ID：${this.id}\n渠道名称：${this.name}`;
		if (this.adapterType) base += `\n渠道类型：${this.adapterType}`;
		if (this.status) base += `\n渠道状态：${CHANNEL_STATUS_MAP[this.status]}`;
		if (this.weight) base += `\n渠道权重：${this.weight}`;
		if (this.priority) base += `\n渠道优先级：${this.priority}`;
		if (this.disabledReason) base += `\n渠道禁用原因：${this.disabledReason}`;
		if (this.models && this.models.length > 0) base += `\n支持模型：${this.models.map((m) => m.name).join(", ")}`;
		if (verbose) {
			if (this.options?.baseUrl) base += `\nBaseURL: ${this.options.baseUrl}`;
			if (this.options?.apiKey) {
				const apiKeyStr = Array.isArray(this.options.apiKey) ? this.options.apiKey.join(",") : this.options.apiKey;
				if (apiKeyStr) base += `\nAPI Key：${apiKeyStr}`;
			}
		}
		if (this.createdAt) base += `\n创建时间：${this.createdAt}`;
		if (this.updatedAt) base += `\n最后更新时间：${this.updatedAt}`;
		if (this.uploader?.username) base += `\n上传者：@${this.uploader.username}`;
		return base.trimEnd();
	}
};

//#endregion
//#region src/channels/preset.ts
/**
* 对话模式预设，最终使用的
*/
var ChatPreset = class ChatPreset extends AbstractShareable {
	constructor(params) {
		super(params);
		if (params) {
			this.prefix = params.prefix || "";
			if (params.sendMessageOption) this.sendMessageOption = params.sendMessageOption;
			this.local = params.local || false;
			this.namespace = params.namespace;
			this.groupContext = params.groupContext;
			this.dynamicContextHistory = params.dynamicContextHistory;
			this.builtinToolCategories = params.builtinToolCategories;
			this.disableSystemInstructions = params.disableSystemInstructions;
			this.disableConversationContext = params.disableConversationContext;
		}
	}
	prefix;
	local;
	namespace;
	sendMessageOption;
	/**
	* 携带群聊上下文
	*/
	groupContext;
	/** Whether dynamic context from older turns is kept in normal chat history. */
	dynamicContextHistory;
	/** Built-in tool categories enabled for this preset. Undefined enables all for compatibility. */
	builtinToolCategories;
	/** Whether to start each turn from a detached history branch. */
	disableConversationContext;
	/**
	* 禁止系统prompt
	*/
	disableSystemInstructions;
	toString() {
		return JSON.stringify({
			id: this.id,
			createdAt: this.createdAt,
			updatedAt: this.updatedAt,
			embedded: this.embedded,
			uploader: this.uploader,
			modelType: this.modelType,
			prefix: this.prefix,
			name: this.name,
			local: this.local,
			namespace: this.namespace,
			description: this.description,
			sendMessageOption: this.sendMessageOption?.toString(),
			groupContext: this.groupContext,
			dynamicContextHistory: this.dynamicContextHistory,
			builtinToolCategories: this.builtinToolCategories,
			disableSystemInstructions: this.disableSystemInstructions,
			disableConversationContext: this.disableConversationContext
		});
	}
	fromString(str) {
		const raw = JSON.parse(str);
		const preset = new ChatPreset();
		preset.prefix = raw.prefix;
		preset.name = raw.name;
		preset.local = raw.local;
		preset.namespace = raw.namespace;
		preset.description = raw.description;
		preset.id = raw.id;
		preset.createdAt = raw.createdAt;
		preset.updatedAt = raw.updatedAt;
		preset.embedded = raw.embedded;
		preset.uploader = raw.uploader;
		preset.modelType = raw.modelType;
		preset.groupContext = raw.groupContext;
		preset.dynamicContextHistory = raw.dynamicContextHistory;
		preset.builtinToolCategories = raw.builtinToolCategories;
		preset.disableSystemInstructions = raw.disableSystemInstructions;
		preset.disableConversationContext = raw.disableConversationContext;
		if (raw.sendMessageOption) preset.sendMessageOption = typeof raw.sendMessageOption === "string" ? SendMessageOption.create().fromString(raw.sendMessageOption) : SendMessageOption.create().fromString(JSON.stringify(raw.sendMessageOption));
		return preset;
	}
	toFormatedString(verbose) {
		let base = `预设ID：${this.id}`;
		if (this.name) base += `\n预设名称：${this.name}`;
		if (this.namespace) base += `\nnamespace：${this.namespace}`;
		if (this.description) base += `\n描述：${this.description}`;
		if (this.prefix) base += `\n前缀：${this.prefix}`;
		if (this.createdAt) base += `\n创建时间：${this.createdAt}`;
		if (this.updatedAt) base += `\n最后更新时间：${this.updatedAt}`;
		if (this.uploader?.username) base += `\n上传者：@${this.uploader.username}`;
		if (this.sendMessageOption) {
			if (this.sendMessageOption.model) base += `\n模型：${this.sendMessageOption.model}`;
			if (this.sendMessageOption.temperature) base += `\n温度：${this.sendMessageOption.temperature}`;
			if (this.sendMessageOption.maxToken) base += `\n最大Token：${this.sendMessageOption.maxToken}`;
			if (verbose) {
				if (this.sendMessageOption.systemOverride) base += `\n系统提示：${this.sendMessageOption.systemOverride}`;
			} else base += "\n预设内容仅主人可查看";
		}
		if (this.groupContext === "disable") base += "\n禁止携带群聊上下文";
		else if (this.groupContext === "enabled") base += "\n携带群聊上下文";
		else if (this.groupContext === "use_system") base += "\n群聊上下文使用全局配置";
		if (this.disableConversationContext) base += "\n禁止对话上下文";
		if (this.disableSystemInstructions) base += "\n禁止系统提示词";
		return base.trimEnd();
	}
};

//#endregion
//#region src/share/cloud.ts
var DefaultCloudService = class {
	client;
	type;
	user;
	identifier;
	apiKey;
	constructor(cloudApiBaseUrl, type) {
		this.cloudApiBaseUrl = cloudApiBaseUrl;
		this.client = createHttpClient({ baseURL: this.cloudApiBaseUrl });
		this.type = type;
	}
	setUser(user) {
		this.user = user;
		this.identifier = user.user_id + "";
		if (user.api_key) {
			this.apiKey = user.api_key;
			this.client.updateOptions({ headers: { Authorization: "ApiKey " + this.apiKey } });
		}
	}
	async authenticate(apiKey) {
		const response = await this.client.post(CloudAPI.USER, { apiKey }, { headers: { Authorization: "ApiKey " + apiKey } });
		this.apiKey = apiKey;
		const user = response.data;
		if (user) {
			this.user = user;
			this.identifier = user.user_id + "";
			this.client.updateOptions({ headers: { Authorization: "ApiKey " + apiKey } });
		}
		return user || null;
	}
	async list(filter, query, searchOption) {
		const response = await this.client.post(CloudAPI.LIST[this.type], {
			filter,
			query,
			searchOption
		});
		const tempInstance = this.createEmptyInstance();
		if (response.data?.items?.length) response.data.items = response.data.items.map((item) => {
			return tempInstance.fromString(JSON.stringify(item));
		});
		return response.data;
	}
	createEmptyInstance() {
		return new (this.getClassForType())({});
	}
	getClassForType() {
		switch (this.type) {
			case "tool": return ToolDTO;
			case "chat-preset": return ChatPreset;
			case "processor": return ProcessorDTO;
			case "channel": return Channel;
			case "tool-group": return ToolsGroupDTO;
			case "trigger": return TriggerDTO;
			default: throw new Error(`Unknown type: ${this.type}`);
		}
	}
	async upload(model) {
		return (await this.client.post(CloudAPI.ADD[this.type], model)).data || null;
	}
	async download(shareId) {
		return (await this.client.get(CloudAPI.GET[this.type] + shareId)).data || null;
	}
	async initializeTransfer(model) {
		return (await this.client.post(CloudAPI.TEMP_SHARE[this.type], {
			time: 300,
			limit: 1,
			permission: "any",
			content: model
		})).data || null;
	}
	async delete(shareId) {
		return (await this.client.post(CloudAPI.DELETE[this.type], { shareId })).data || false;
	}
	getUser() {
		return this.user;
	}
};

//#endregion
//#region src/share/channels.ts
var ChannelsManager = class ChannelsManager extends NonExecutableShareableManager {
	static instance;
	constructor(storage, loadBalancer = new DefaultChannelLoadBalancer()) {
		super("chat-preset", storage);
		this.storage = storage;
		this.loadBalancer = loadBalancer;
	}
	static async init(storage, loadBalancer) {
		if (ChannelsManager.instance) return ChannelsManager.instance;
		ChannelsManager.instance = new ChannelsManager(storage, loadBalancer);
		return ChannelsManager.instance;
	}
	static async getInstance() {
		if (!ChannelsManager.instance) return null;
		return ChannelsManager.instance;
	}
	async getAllChannels(name) {
		const allChannels = await this.storage.listItems();
		if (name) return allChannels.filter((channel) => channel.models.some((m) => m.name === name));
		else return allChannels;
	}
	async getChannelByType(type) {
		return (await this.storage.listItems()).filter((channel) => channel.type === type);
	}
	async getChannelByStatus(status) {
		return (await this.storage.listItems()).filter((channel) => channel.status === status);
	}
	async getChannelByModel(model) {
		let channels = await this.getAllChannels();
		channels = channels.filter((channel$1) => channel$1.models.some((m) => m.name === model));
		const chaite = asyncLocalStorage.getStore()?.chaite;
		if (chaite?.getGlobalConfig()?.getDebug()) getLogger().debug(`查询所有渠道: ${model} -> ${channels.map((channel$1) => channel$1.name).join(", ")}`);
		const channel = await this.loadBalancer.getChannel(model, channels);
		if (chaite?.getGlobalConfig()?.getDebug()) getLogger().debug(`选中了渠道: ${model} -> ${channel?.name}`);
		return channel ? [channel] : [];
	}
	async getChannelsByModel(model, totalQuantity) {
		const channels = await this.getAllChannels(model);
		return await this.loadBalancer.getChannels(model, channels, totalQuantity);
	}
};

//#endregion
//#region src/share/processors.ts
var ProcessorsManager = class ProcessorsManager extends ExecutableShareableManager {
	static instance;
	constructor(processorsDirectory, storage) {
		super("processor", processorsDirectory, storage);
	}
	setCloudService(cloudService) {
		this.cloudService = cloudService;
	}
	static async init(processorsDirectory, storage) {
		if (ProcessorsManager.instance) return ProcessorsManager.instance;
		ProcessorsManager.instance = new ProcessorsManager(processorsDirectory, storage);
		await ProcessorsManager.instance.initialize();
		return ProcessorsManager.instance;
	}
	static async getInstance() {
		if (!ProcessorsManager.instance) return null;
		return ProcessorsManager.instance;
	}
	async serializeInstance(name) {
		const filename = this.instanceMap.get(name);
		if (!filename) return null;
		const filePath = path$1.join(this.codeDirectory, filename);
		try {
			return new ProcessorDTO({
				name,
				code: await promises$1.readFile(filePath, "utf-8")
			});
		} catch (error) {
			console.error(`Error serializing tool '${name}':`, error);
			return null;
		}
	}
};

//#endregion
//#region src/share/preset.ts
var ChatPresetManager = class ChatPresetManager extends NonExecutableShareableManager {
	static instance;
	constructor(storage) {
		super("chat-preset", storage);
		this.storage = storage;
	}
	static async init(storage) {
		if (ChatPresetManager.instance) return ChatPresetManager.instance;
		ChatPresetManager.instance = new ChatPresetManager(storage);
		return ChatPresetManager.instance;
	}
	static async getInstance() {
		if (!ChatPresetManager.instance) return null;
		return ChatPresetManager.instance;
	}
	async getAllPresets(options = { includeLocal: true }) {
		if (!this.storage) throw new Error("Preset storage not initialized");
		return (await this.storage.listItems()).filter((preset) => {
			const matchNamespace = options.namespace ? preset.namespace === options.namespace : true;
			const matchLocal = options.includeLocal ? true : !preset.local;
			return matchNamespace && matchLocal;
		});
	}
	async getPresetByPrefix(prefix) {
		return (await this.getAllPresets()).find((p) => p.prefix === prefix) || null;
	}
};

//#endregion
//#region src/share/tools_group.ts
var ToolsGroupManager = class ToolsGroupManager extends NonExecutableShareableManager {
	static instance;
	constructor(storage) {
		super("tools-group", storage);
	}
	static async init(storage) {
		if (ToolsGroupManager.instance) return ToolsGroupManager.instance;
		ToolsGroupManager.instance = new ToolsGroupManager(storage);
		return ToolsGroupManager.instance;
	}
	static async getInstance() {
		if (!ToolsGroupManager.instance) return null;
		return ToolsGroupManager.instance;
	}
};

//#endregion
//#region src/share/trigger.ts
/**
* 专门用于管理触发器的管理器
* 由于触发器需要注册并保持状态运行，因此管理方式不同于普通的可执行代码
*/
var TriggerManager = class {
	/**
	* 存储触发器名称到 DTO ID 的映射
	* 这样通过实例的 name 就可以找到对应的 DTO id
	*/
	nameToIdMap = /* @__PURE__ */ new Map();
	watcher = null;
	/**
	* 存储示例名称和文件名的映射
	*/
	instanceMap = /* @__PURE__ */ new Map();
	/**
	* 已注册的触发器实例
	*/
	activeInstances = /* @__PURE__ */ new Map();
	/**
	* 全局上下文，用于传递给触发器
	*/
	context;
	/**
	* codeDirectory是存放实际代码的目录
	*/
	codeDirectory;
	cloudService;
	constructor(codeDirectory, storage) {
		this.storage = storage;
		this.codeDirectory = codeDirectory;
		this.context = new ChaiteContext();
	}
	setCloudService(cloudService) {
		this.cloudService = cloudService;
	}
	/**
	* 初始化管理器，加载所有触发器并注册
	*/
	async initialize() {
		await this.scanInstances();
		await this.registerAllEnabledTriggers();
		await this.setupFileWatcher();
	}
	/**
	* 设置文件监听器，监控触发器文件的变化
	*/
	async setupFileWatcher() {
		if (this.watcher) await this.watcher.close();
		this.watcher = esm_default.watch(this.codeDirectory, {
			persistent: true,
			ignoreInitial: true,
			ignorePermissionErrors: true,
			depth: 1
		}).on("all", async (event, filepath) => {
			if (![
				"add",
				"change",
				"unlink"
			].includes(event)) return;
			if (path$1.extname(filepath) !== ".js") return;
			const filename = path$1.basename(filepath);
			if (event === "unlink") {
				for (const [name, file] of this.instanceMap.entries()) if (file === filename) {
					await this.unregisterTrigger(name);
					break;
				}
			}
			await this.scanInstances();
			if (["add", "change"].includes(event)) try {
				const filePath = path$1.join(this.codeDirectory, filename);
				const module = await import(`file://${path$1.resolve(filePath).replace(/\\/g, "/")}?t=${Date.now()}`);
				if (module.default && typeof module.default === "object" && module.default.name) {
					const name = module.default.name;
					const trigger = await this.getInstanceT(name);
					if (trigger && trigger.status === "enabled") {
						await this.unregisterTrigger(name);
						await this.registerTrigger(name);
					}
				}
			} catch (error) {
				if (error instanceof Error) getLogger().error(`Error processing trigger file '${filename}':`, error.message);
			}
			getLogger().debug(`File ${filepath} ${event}, rescanned trigger instances`);
		});
		getLogger().debug(`File watcher set up for trigger directory: ${this.codeDirectory}`);
	}
	/**
	* 扫描触发器实例
	*/
	async scanInstances() {
		try {
			const files = await promises$1.readdir(this.codeDirectory);
			const newInstanceMap = /* @__PURE__ */ new Map();
			this.nameToIdMap.clear();
			const filenameToDtoMap = /* @__PURE__ */ new Map();
			const triggers = await this.storage.listItems();
			for (const trigger of triggers) {
				const filename = `${trigger.name.replace(/[^a-zA-Z0-9_]/g, "_")}.js`;
				filenameToDtoMap.set(filename, trigger);
			}
			for (const file of files) if (path$1.extname(file) === ".js") try {
				const filePath = path$1.join(this.codeDirectory, file);
				const module = await import(`file://${path$1.resolve(filePath).replace(/\\/g, "/")}?t=${Date.now()}`);
				if (module.default && typeof module.default === "object" && module.default.name) {
					const instanceName = module.default.name;
					newInstanceMap.set(instanceName, file);
					const dto = filenameToDtoMap.get(file);
					if (dto) {
						this.nameToIdMap.set(instanceName, dto.id);
						getLogger().debug(`建立映射: 实例 '${instanceName}' -> DTO id '${dto.id}'`);
					}
				}
			} catch (error) {
				if (error instanceof Error) getLogger().error(`Error loading trigger from file '${file}':`, error.message);
			}
			this.instanceMap = newInstanceMap;
			getLogger().info(`Scanned ${this.instanceMap.size} triggers: [${[...this.instanceMap.keys()].join(", ")}]`);
		} catch (error) {
			if (error instanceof Error) getLogger().error("Error scanning trigger directory:", error.message);
			else getLogger().error("Error scanning trigger directory:", error);
		}
	}
	/**
	* 注册所有启用状态的触发器
	*/
	async registerAllEnabledTriggers() {
		const triggers = await this.storage.listItems();
		for (const trigger of triggers) if (trigger.status === "enabled") await this.registerTrigger(trigger.name);
	}
	/**
	* 注册单个触发器
	*/
	async registerTrigger(dtoName) {
		const triggerDTO = await this.getInstanceTByName(dtoName);
		if (!triggerDTO) {
			getLogger().warn(`Cannot register trigger '${dtoName}': DTO not found`);
			return;
		}
		if (triggerDTO.code && !this.instanceMap.has(dtoName)) {
			await this.addInstanceCode(dtoName, triggerDTO.code);
			await this.scanInstances();
		}
		const filename = `${dtoName.replace(/[^a-zA-Z0-9_]/g, "_")}.js`;
		const filePath = path$1.join(this.codeDirectory, filename);
		const fileURL = `file://${path$1.resolve(filePath).replace(/\\/g, "/")}`;
		try {
			const instance = (await import(fileURL + `?t=${Date.now()}`)).default;
			const instanceName = instance.name;
			if (this.activeInstances.has(instanceName)) await this.unregisterTrigger(instanceName);
			await instance.register(this.context);
			this.activeInstances.set(instanceName, instance);
			this.nameToIdMap.set(instanceName, triggerDTO.id);
			getLogger().info(`Trigger '${instanceName}' registered successfully (from DTO '${dtoName}')`);
		} catch (error) {
			if (error instanceof Error) getLogger().error(`Error registering trigger '${dtoName}':`, error.message);
			else getLogger().error(`Error registering trigger '${dtoName}':`, error);
		}
	}
	/**
	* 通过触发器实例的 name 删除触发器
	* 注意：这里的 name 是触发器实例的 name，而不是 DTO 中的 name
	*/
	async deleteInstanceByName(triggerName) {
		if (this.activeInstances.has(triggerName)) await this.unregisterTrigger(triggerName);
		const dtoId = this.nameToIdMap.get(triggerName);
		if (dtoId) {
			await this.deleteInstance(dtoId);
			getLogger().info(`已删除触发器实例 '${triggerName}' 及其 DTO (id: ${dtoId})`);
			return;
		}
		const filename = this.instanceMap.get(triggerName);
		if (filename) {
			const filePath = path$1.join(this.codeDirectory, filename);
			try {
				await promises$1.unlink(filePath);
				this.instanceMap.delete(triggerName);
				getLogger().info(`已删除触发器实例文件 '${triggerName}'，但未找到对应的 DTO`);
			} catch (error) {
				getLogger().error(`删除触发器实例文件 '${triggerName}' 失败:`, error);
			}
		} else getLogger().warn(`找不到名为 '${triggerName}' 的触发器实例`);
	}
	/**
	* 取消注册触发器
	*/
	async unregisterTrigger(name) {
		const trigger = this.activeInstances.get(name);
		if (!trigger) return;
		try {
			await trigger.unregister();
			this.activeInstances.delete(name);
			getLogger().info(`Trigger '${name}' unregistered successfully`);
		} catch (error) {
			if (error instanceof Error) getLogger().error(`Error unregistering trigger '${name}':`, error.message);
			else getLogger().error(`Error unregistering trigger '${name}':`, error);
		}
	}
	/**
	* 返回实例名字们
	*/
	async listInstanceNames() {
		return Array.from(this.instanceMap.keys());
	}
	/**
	* 获取所有触发器DTO
	*/
	async listInstances() {
		return this.storage.listItems();
	}
	/**
	* 获取触发器DTO
	*/
	async getInstanceT(id) {
		return this.storage.getItem(id);
	}
	/**
	* 通过名称获取触发器DTO
	*/
	async getInstanceTByName(name) {
		const items = await this.storage.listItemsByEqFilter({ name });
		return items.length > 0 ? items[0] : null;
	}
	/**
	* 获取触发器实例对象
	*/
	async getInstance(name) {
		if (this.activeInstances.has(name)) return this.activeInstances.get(name);
		const filename = this.instanceMap.get(name);
		if (!filename) return void 0;
		const filePath = path$1.join(this.codeDirectory, filename);
		const fileURL = `file://${path$1.resolve(filePath).replace(/\\/g, "/")}`;
		try {
			const instance = (await import(fileURL + `?t=${Date.now()}`)).default;
			if (!this.activeInstances.has(name)) this.activeInstances.set(name, instance);
			return instance;
		} catch (error) {
			console.error(`Error loading trigger '${name}':`, error);
			return;
		}
	}
	/**
	* 新增或更新触发器
	*/
	async addInstance(instance) {
		const cleanObj = JSON.parse(JSON.stringify(instance));
		cleanObj.md5 = "";
		instance.md5 = getMd5(JSON.stringify(cleanObj));
		const id = await this.storage.setItem(instance.id, instance);
		await this.addInstanceCode(instance.name, instance.code);
		return id;
	}
	/**
	* 添加触发器代码
	*/
	async addInstanceCode(name, code) {
		const filename = `${name.replace(/[^a-zA-Z0-9_]/g, "_")}.js`;
		const filePath = path$1.join(this.codeDirectory, filename);
		await promises$1.writeFile(filePath, code);
	}
	/**
	* 更新或新增触发器
	*/
	async upsertInstanceT(t) {
		const { name, code } = t;
		if (!name || !code) throw new Error("name and code are required");
		const existInstance = await this.storage.getItem(t.id);
		if (existInstance && existInstance.status === "enabled") await this.unregisterTrigger(existInstance.name);
		if (existInstance) {
			const existName = existInstance.name;
			if (existName !== name) {
				const oldFilename = this.instanceMap.get(existName);
				if (oldFilename) {
					getLogger().debug(`Removing old file for trigger '${existName}'`);
					await promises$1.unlink(path$1.join(this.codeDirectory, oldFilename));
				}
			}
		}
		const id = await this.addInstance(t);
		if (t.status === "enabled") await this.registerTrigger(t.name);
		return id;
	}
	/**
	* 通过云ID获取触发器
	*/
	async getInstanceTByCloudId(cloudId) {
		return this.storage.listItemsByEqFilter({ cloudId });
	}
	/**
	* 重命名触发器文件
	*/
	async renameFile(id, oldName, newName) {
		await this.unregisterTrigger(oldName);
		const filename = `${oldName.replace(/[^a-zA-Z0-9_]/g, "_")}.js`;
		if (filename) {
			const filePath = path$1.join(this.codeDirectory, filename);
			const newFilename = `${newName.replace(/[^a-zA-Z0-9_]/g, "_")}.js`;
			const newFilePath = path$1.join(this.codeDirectory, newFilename);
			await promises$1.rename(filePath, newFilePath);
		}
		const trigger = await this.storage.getItem(id);
		if (trigger && trigger.status === "enabled") await this.registerTrigger(newName);
	}
	/**
	* 删除触发器
	*/
	async deleteInstance(id) {
		const t = await this.storage.getItem(id);
		if (!t) return;
		await this.unregisterTrigger(t.name);
		const filename = this.instanceMap.get(t.name);
		if (filename) {
			const filePath = path$1.join(this.codeDirectory, filename);
			await promises$1.unlink(filePath);
		}
		await this.storage.removeItem(id);
	}
	/**
	* 更新上下文
	*/
	updateContext(context) {
		this.context = context;
	}
	/**
	* 序列化触发器，返回DTO
	*/
	async serializeInstance(name) {
		if (!await this.getInstance(name)) return null;
		const dto = (await this.storage.listItemsByEqFilter({ name }))[0];
		if (!dto) return null;
		return dto;
	}
	checkCloudService() {
		if (!this.cloudService) throw new Error("Cloud service is not initialized");
		return this.cloudService;
	}
	async shareToCloud(id) {
		const service = this.checkCloudService();
		const t = await this.getInstanceT(id);
		if (!t) throw new Error("Trigger not found");
		const instance = await service.upload(t);
		if (instance) {
			instance.cloudId = instance.id;
			instance.id = t.id;
			await this.storage.setItem(id, instance);
		}
		return instance?.id;
	}
	async listFromCloud(filter, query, searchOption) {
		const result = await this.checkCloudService().list(filter, query, searchOption);
		const downloaded = await this.storage.listItemsByInQuery([{
			field: "cloudId",
			values: result.items.map((item) => item.id)
		}]);
		result.items.forEach((item) => {
			const local = downloaded.find((d) => d.cloudId === item.id);
			if (local) item.downloaded = local.id;
		});
		return result;
	}
	async getFromCloud(shareId) {
		return await this.checkCloudService().download(shareId);
	}
	async shareP2P(name) {
		const service = this.checkCloudService();
		const serialized = await this.serializeInstance(name);
		if (!serialized) throw new Error("Trigger not found");
		return service.initializeTransfer(serialized);
	}
	/**
	* 清理资源，关闭文件监听器
	*/
	async dispose() {
		for (const [name] of this.activeInstances) await this.unregisterTrigger(name);
		if (this.watcher) {
			await this.watcher.close();
			this.watcher = null;
		}
		getLogger().info("TriggerManager disposed successfully");
	}
	/**
	* 启用触发器
	*/
	async enableTrigger(id) {
		const trigger = await this.getInstanceT(id);
		if (!trigger) throw new Error("Trigger not found");
		trigger.status = "enabled";
		await this.storage.setItem(id, trigger);
		await this.registerTrigger(trigger.name);
		getLogger().info(`Trigger '${trigger.name}' has been enabled`);
	}
	/**
	* 禁用触发器
	*/
	async disableTrigger(id) {
		const trigger = await this.getInstanceT(id);
		if (!trigger) throw new Error("Trigger not found");
		trigger.status = "disabled";
		await this.storage.setItem(id, trigger);
		await this.unregisterTrigger(trigger.name);
		getLogger().info(`Trigger '${trigger.name}' has been disabled`);
	}
	/**
	* 检查触发器是否正在运行
	*/
	isRunning(name) {
		return this.activeInstances.has(name);
	}
	/**
	* 获取当前运行中的所有触发器
	*/
	getRunningTriggers() {
		return Array.from(this.activeInstances.keys());
	}
};

//#endregion
//#region src/share/operation-log.ts
/** Default max entries kept in memory when no external storage is provided */
const DEFAULT_MAX_IN_MEMORY = 5e3;
/**
* Manages operation logs for the AI system.
*
* By default stores up to `maxInMemory` recent entries in a ring buffer.
* Optionally accepts a `BasicStorage<OperationLog>` for durable persistence —
* when provided, all writes go to storage and reads query from there.
*
* Attach to Chaite via `chaite.setOperationLogManager(mgr)` to activate
* event-based logging of jobs, plans, and tool calls.
*/
var OperationLogManager = class {
	memBuf = [];
	maxInMemory;
	constructor(storage, maxInMemory = DEFAULT_MAX_IN_MEMORY) {
		this.storage = storage;
		this.maxInMemory = maxInMemory;
	}
	async add(entry) {
		const log$1 = {
			id: entry.id ?? crypto$1.randomUUID(),
			timestamp: entry.timestamp ?? Date.now(),
			...entry
		};
		if (this.storage) try {
			await this.storage.setItem(log$1.id, log$1);
		} catch {
			this.pushMemory(log$1);
		}
		else this.pushMemory(log$1);
		return log$1;
	}
	/** Convenience: add a log entry synchronously (fire-and-forget, swallows errors) */
	addSync(entry) {
		this.add(entry).catch(() => {});
	}
	async list(filter = {}) {
		const { page = 1, pageSize = 50, type, level, userId, groupId, channelId, model, presetId, toolName, processorName, triggerName, from, to, keyword } = filter;
		let items;
		if (this.storage) items = await this.storage.listItems();
		else items = [...this.memBuf];
		items.sort((a, b) => b.timestamp - a.timestamp);
		if (type) items = items.filter((l) => l.type === type);
		if (level) items = items.filter((l) => l.level === level);
		if (userId) items = items.filter((l) => l.userId === userId);
		if (groupId) items = items.filter((l) => l.groupId === groupId);
		if (channelId) items = items.filter((l) => l.channelId === channelId);
		if (model) items = items.filter((l) => l.model === model);
		if (presetId) items = items.filter((l) => l.presetId === presetId);
		if (toolName) items = items.filter((l) => l.toolName === toolName);
		if (processorName) items = items.filter((l) => l.processorName === processorName);
		if (triggerName) items = items.filter((l) => l.triggerName === triggerName);
		if (from) items = items.filter((l) => l.timestamp >= from);
		if (to) items = items.filter((l) => l.timestamp <= to);
		if (keyword) {
			const kw = keyword.toLowerCase();
			items = items.filter((l) => l.summary.toLowerCase().includes(kw) || (l.detail ?? "").toLowerCase().includes(kw) || (l.toolName ?? "").toLowerCase().includes(kw) || (l.model ?? "").toLowerCase().includes(kw) || (l.channelName ?? "").toLowerCase().includes(kw) || (l.presetName ?? "").toLowerCase().includes(kw) || (l.processorName ?? "").toLowerCase().includes(kw) || (l.triggerName ?? "").toLowerCase().includes(kw));
		}
		const total = items.length;
		const start = (page - 1) * pageSize;
		return {
			items: items.slice(start, start + pageSize),
			total,
			page,
			pageSize
		};
	}
	async getStats() {
		let items;
		if (this.storage) items = await this.storage.listItems();
		else items = [...this.memBuf];
		const h24ago = Date.now() - 1440 * 60 * 1e3;
		const byType = {};
		const byLevel = {
			info: 0,
			warn: 0,
			error: 0
		};
		let last24h = 0;
		let llmDurationSum = 0;
		let llmDurationCount = 0;
		let totalTokens = 0;
		let inputTokens = 0;
		let outputTokens = 0;
		let cachedTokens = 0;
		let reasoningTokens = 0;
		let errorCount = 0;
		const byChannel = {};
		const byModel = {};
		const byPreset = {};
		for (const l of items) {
			byType[l.type] = (byType[l.type] ?? 0) + 1;
			byLevel[l.level] = (byLevel[l.level] ?? 0) + 1;
			if (l.level === "error") errorCount++;
			if (l.timestamp >= h24ago) last24h++;
			if (l.type === "llm.call" && l.durationMs != null) {
				llmDurationSum += l.durationMs;
				llmDurationCount++;
			}
			inputTokens += l.inputTokens ?? 0;
			outputTokens += l.outputTokens ?? 0;
			cachedTokens += l.cachedTokens ?? 0;
			reasoningTokens += l.reasoningTokens ?? 0;
			totalTokens += l.totalTokens ?? (l.inputTokens ?? 0) + (l.outputTokens ?? 0);
			if (l.channelId || l.channelName) {
				const key = l.channelName || l.channelId;
				byChannel[key] = (byChannel[key] ?? 0) + 1;
			}
			if (l.model) byModel[l.model] = (byModel[l.model] ?? 0) + 1;
			if (l.presetId || l.presetName) {
				const key = l.presetName || l.presetId;
				byPreset[key] = (byPreset[key] ?? 0) + 1;
			}
		}
		return {
			total: items.length,
			byType,
			byLevel,
			last24h,
			avgLlmDurationMs: llmDurationCount > 0 ? Math.round(llmDurationSum / llmDurationCount) : 0,
			totalTokens,
			inputTokens,
			outputTokens,
			cachedTokens,
			reasoningTokens,
			errorRate: items.length ? errorCount / items.length : 0,
			byChannel,
			byModel,
			byPreset
		};
	}
	async clear(filter) {
		let count = 0;
		if (!filter || Object.keys(filter).length === 0) {
			if (this.storage) {
				const all = await this.storage.listItems();
				for (const l of all) {
					await this.storage.removeItem(l.id);
					count++;
				}
			} else {
				count = this.memBuf.length;
				this.memBuf.splice(0);
			}
			return count;
		}
		if (this.storage) {
			const all = await this.storage.listItems();
			for (const l of all) if (this.matchesFilter(l, filter)) {
				await this.storage.removeItem(l.id);
				count++;
			}
		} else {
			const before = this.memBuf.length;
			const keep = this.memBuf.filter((l) => !this.matchesFilter(l, filter));
			this.memBuf.splice(0, this.memBuf.length, ...keep);
			count = before - this.memBuf.length;
		}
		return count;
	}
	pushMemory(log$1) {
		this.memBuf.push(log$1);
		if (this.memBuf.length > this.maxInMemory) {
			const trimCount = Math.ceil(this.maxInMemory * .1);
			this.memBuf.splice(0, trimCount);
		}
	}
	matchesFilter(l, f) {
		if (f.type && l.type !== f.type) return false;
		if (f.level && l.level !== f.level) return false;
		if (f.userId && l.userId !== f.userId) return false;
		if (f.from && l.timestamp < f.from) return false;
		if (f.to && l.timestamp > f.to) return false;
		return true;
	}
};

//#endregion
//#region src/agent/tool-executors/proxy.ts
/**
* Wraps a remote tool schema (from MCP or any ToolExecutor) as an in-process Tool.
*
* This allows local and remote tools to coexist in the same tool list.
* AbstractClient.fullfillTools() creates these proxies for each tool
* discovered via toolExecutor.listAvailableTools(), then adds them to this.tools.
* The execution loop then uniformly calls tool.run() for every tool —
* no if/else branching needed.
*/
var McpToolProxy = class {
	name;
	type = "function";
	function;
	constructor(schema, executor, execCtxBuilder) {
		this.executor = executor;
		this.execCtxBuilder = execCtxBuilder;
		this.name = schema.name;
		this.function = {
			name: schema.name,
			description: schema.description ?? "",
			parameters: schema.schema ?? {
				type: "object",
				properties: {},
				required: []
			}
		};
	}
	async run(args, _context) {
		const result = await this.executor.execute({
			id: crypto$1.randomUUID(),
			name: this.name,
			arguments: args
		}, this.execCtxBuilder());
		if (!result.ok) throw new Error(result.error?.message ?? `MCP tool "${this.name}" failed`);
		return result.outputText;
	}
};

//#endregion
//#region src/agent/tools/mcp-capability-tools.ts
/** Small always-visible MCP discovery tools. They are not MCP tool schemas. */
function createMcpCapabilityTools() {
	return [searchMcpToolsTool(), activateMcpToolsTool()];
}
function searchMcpToolsTool() {
	return {
		name: "search_mcp_tools",
		type: "function",
		function: {
			name: "search_mcp_tools",
			description: "Search tools from configured MCP servers. Use when an external capability may help; it returns matching server and tool names without loading all schemas.",
			parameters: {
				type: "object",
				properties: { query: {
					type: "string",
					description: "User intent or capability to search for"
				} },
				required: ["query"]
			}
		},
		async run(args, context) {
			const manager = context?.getChaite()?.getMcpServerManager();
			if (!manager) return JSON.stringify({
				servers: [],
				message: "MCP server manager is not configured"
			});
			const query = String(args.query ?? "").toLowerCase();
			const matches = (await manager.listEnabled()).map((server) => {
				const serverText = `${server.name} ${server.description ?? ""}`.toLowerCase();
				const tools = (server.tools ?? []).filter((tool) => !query || `${tool.name} ${tool.description ?? ""} ${serverText}`.toLowerCase().includes(query)).slice(0, 12).map((tool) => ({
					name: tool.name,
					description: tool.description ?? ""
				}));
				return {
					id: server.id,
					name: server.name,
					description: server.description ?? "",
					toolCount: server.tools?.length ?? 0,
					tools
				};
			}).filter((server) => server.tools.length > 0 || !query && server.toolCount > 0);
			return JSON.stringify({ servers: matches });
		}
	};
}
function activateMcpToolsTool() {
	return {
		name: "activate_mcp_tools",
		type: "function",
		function: {
			name: "activate_mcp_tools",
			description: "Activate only selected tools from one configured MCP server. The real tool schemas become available immediately in the next internal model turn.",
			parameters: {
				type: "object",
				properties: {
					server: {
						type: "string",
						description: "MCP server ID or name returned by search_mcp_tools"
					},
					tools: {
						type: "array",
						description: "One or more MCP tool names returned by search_mcp_tools",
						items: {
							type: "string",
							description: "One MCP tool name"
						}
					}
				},
				required: ["server", "tools"]
			}
		},
		async run(args, context) {
			const capabilities = (context?.getChaite())?.getMcpCapabilityManager();
			const server = String(args.server ?? "");
			const tools = Array.isArray(args.tools) ? args.tools.map(String) : [];
			if (!capabilities || !context) return JSON.stringify({ error: "MCP capabilities are not configured" });
			const active = await capabilities.activate(context, server, tools);
			return JSON.stringify({
				activated: true,
				server: active.server.name,
				tools: active.toolNames,
				expiresAt: active.expiresAt,
				refreshTools: true
			});
		}
	};
}

//#endregion
//#region src/agent/tools/mcp-management-tools.ts
/** Owner-only MCP management tools. Creating a draft never starts a process. */
function createMcpManagementTools() {
	return [listMcpServersTool(), draftMcpServerTool()];
}
function listMcpServersTool() {
	return {
		name: "list_mcp_servers",
		type: "function",
		function: {
			name: "list_mcp_servers",
			description: "List configured MCP servers and their discovered tool counts. Credentials are never returned.",
			parameters: {
				type: "object",
				properties: {},
				required: []
			}
		},
		async run(_args, context) {
			const chaite = context?.getChaite();
			if (!chaite?.canManageMcp(context)) return JSON.stringify({ error: "Only the bot owner can manage MCP servers" });
			const servers = await chaite.getMcpServerManager()?.list() ?? [];
			return JSON.stringify({ servers: servers.map((server) => ({
				id: server.id,
				name: server.name,
				transport: server.transport ?? "streamable-http",
				enabled: server.enabled,
				toolCount: server.tools?.length ?? 0,
				toolGroups: server.toolGroupIds ?? []
			})) });
		}
	};
}
function draftMcpServerTool() {
	return {
		name: "draft_mcp_server",
		type: "function",
		function: {
			name: "draft_mcp_server",
			description: "Prepare an MCP server configuration for the owner. It is not saved or started until the owner confirms it with the QQ confirmation command.",
			parameters: {
				type: "object",
				properties: {
					name: {
						type: "string",
						description: "Server name"
					},
					transport: {
						type: "string",
						description: "streamable-http, sse, or stdio"
					},
					url: {
						type: "string",
						description: "URL for HTTP/SSE"
					},
					command: {
						type: "string",
						description: "Command for stdio"
					},
					args: {
						type: "array",
						description: "stdio command arguments",
						items: {
							type: "string",
							description: "One command argument"
						}
					},
					tool_group_ids: {
						type: "array",
						description: "Existing tool group IDs to bind",
						items: {
							type: "string",
							description: "One tool group ID"
						}
					},
					description: {
						type: "string",
						description: "Optional description"
					}
				},
				required: ["name", "transport"]
			}
		},
		async run(args, context) {
			const chaite = context?.getChaite();
			if (!chaite?.canManageMcp(context)) return JSON.stringify({ error: "Only the bot owner can manage MCP servers" });
			const transport = String(args.transport ?? "streamable-http");
			if (![
				"streamable-http",
				"sse",
				"stdio"
			].includes(transport)) return JSON.stringify({ error: "Unsupported transport" });
			const config = {
				name: String(args.name ?? "").trim(),
				description: String(args.description ?? ""),
				transport,
				url: String(args.url ?? "").trim() || void 0,
				command: String(args.command ?? "").trim() || void 0,
				args: Array.isArray(args.args) ? args.args.map(String) : [],
				toolGroupIds: Array.isArray(args.tool_group_ids) ? args.tool_group_ids.map(String) : [],
				enabled: true
			};
			if (!config.name || (transport === "stdio" ? !config.command : !config.url)) return JSON.stringify({ error: "Missing server name or transport endpoint" });
			const draft = chaite.getMcpCapabilityManager()?.createDraft(config);
			return JSON.stringify({
				drafted: true,
				draftId: draft?.id,
				message: `Draft created. The owner must send the MCP confirmation command with ID ${draft?.id} within 10 minutes before it is saved.`
			});
		}
	};
}

//#endregion
//#region src/agent/tools/self-tools.ts
/**
* Self-management tools for the LLM.
*
* These tools allow the LLM to bootstrap itself:
*  - Create / update / delete Skills (SKILL.md + system-prompt.md)
*  - Create / overwrite Workflows (workflow.json bound to a skill)
*  - List existing skills
*  - Run a skill's workflow on demand
*
* Usage: include the result of createSelfTools() in the tool list
* given to the LLM.  They all resolve the SkillRegistry via ChaiteContext.
*/
function createSelfTools() {
	return [
		listSkillsTool(),
		createSkillTool(),
		updateSkillTool(),
		deleteSkillTool(),
		createWorkflowTool(),
		runSkillTool()
	];
}
/** Serialise a partial SkillFrontmatter to YAML front-matter block */
function buildFrontmatter(fields) {
	const lines = ["---"];
	const str = (key, val) => {
		if (val !== void 0 && val !== "") lines.push(`${key}: ${val}`);
	};
	const arr = (key, vals) => {
		if (vals && vals.length > 0) {
			lines.push(`${key}:`);
			vals.forEach((v) => lines.push(`  - ${v}`));
		}
	};
	str("name", fields.name);
	str("description", fields.description);
	str("version", fields.version);
	if (fields.executionMode) str("executionMode", fields.executionMode);
	if (fields.workflowRef) str("workflowRef", fields.workflowRef);
	if (fields.preset) str("preset", fields.preset);
	if (fields.planningModel) str("planningModel", fields.planningModel);
	if (fields.readonly) lines.push("readonly: true");
	arr("allowedTools", fields.allowedTools);
	arr("processors", fields.processors);
	arr("triggers", fields.triggers);
	lines.push("---");
	return lines.join("\n") + "\n";
}
/** Parse comma-separated or JSON-array string → string[] */
function parseStringList(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return [];
	if (trimmed.startsWith("[")) try {
		return JSON.parse(trimmed);
	} catch {}
	return trimmed.split(",").map((s) => s.trim()).filter(Boolean);
}
function registryErr(res) {
	return JSON.stringify({ ...res });
}
function listSkillsTool() {
	return {
		name: "list_skills",
		type: "function",
		function: {
			name: "list_skills",
			description: "List all currently loaded skills with their metadata. Use this to see what skills exist before creating or updating one.",
			parameters: {
				type: "object",
				properties: {},
				required: []
			}
		},
		async run(_args, context) {
			const registry = context?.getChaite()?.getSkillRegistry();
			if (!registry) return registryErr({ error: "SkillRegistry is not configured" });
			const metas = registry.listSkillMetas();
			if (metas.length === 0) return JSON.stringify({
				skills: [],
				message: "当前没有加载任何技能"
			});
			return JSON.stringify({
				skills: metas.map((m) => ({
					name: m.id,
					description: m.frontmatter.description,
					executionMode: m.frontmatter.executionMode ?? "direct",
					workflowRef: m.frontmatter.workflowRef,
					allowedTools: m.frontmatter.allowedTools,
					preset: m.frontmatter.preset,
					readonly: m.frontmatter.readonly ?? false
				})),
				total: metas.length
			});
		}
	};
}
function createSkillTool() {
	return {
		name: "create_skill",
		type: "function",
		function: {
			name: "create_skill",
			description: `Create a new Skill that defines how the agent behaves for a specific purpose.
A Skill consists of:
- A unique name (used as identifier)
- A description (used for matching)
- A system prompt (the actual instructions)
- An optional execution_mode: "direct" (normal LLM), "plan" (LLM-driven planning), "workflow" (runs a workflow.json)
- Optional allowed_tools (comma-separated or JSON array)
- Optional preset: which chat preset to use

After creation, the skill is immediately active and available for matching.
Use create_workflow afterwards if execution_mode is "workflow".`,
			parameters: {
				type: "object",
				properties: {
					name: {
						type: "string",
						description: "Unique identifier for the skill (kebab-case recommended, e.g. \"weather-report\")"
					},
					description: {
						type: "string",
						description: "What this skill does — used for keyword matching when routing user messages"
					},
					system_prompt: {
						type: "string",
						description: "The full system prompt / instructions for this skill"
					},
					execution_mode: {
						type: "string",
						description: "How this skill executes: \"direct\"=normal LLM call, \"plan\"=LLM builds a step plan, \"workflow\"=runs a workflow.json file"
					},
					allowed_tools: {
						type: "string",
						description: "Comma-separated or JSON array of tool names this skill can use, e.g. \"web_search,calculator\""
					},
					preset: {
						type: "string",
						description: "Name of the ChatPreset to activate for this skill (optional)"
					},
					planning_model: {
						type: "string",
						description: "Model to use for the planning step when execution_mode=plan (optional)"
					},
					overwrite: {
						type: "boolean",
						description: "If the skill already exists and is NOT readonly, set true to overwrite it. Default: false (refuse if exists)."
					}
				},
				required: [
					"name",
					"description",
					"system_prompt"
				]
			}
		},
		async run(args, context) {
			const registry = context?.getChaite()?.getSkillRegistry();
			if (!registry) return registryErr({ error: "SkillRegistry is not configured" });
			const name = args["name"].trim().replace(/\s+/g, "-");
			const description = args["description"];
			const systemPrompt = args["system_prompt"];
			const executionMode = args["execution_mode"];
			const allowedTools = args["allowed_tools"] ? parseStringList(args["allowed_tools"]) : void 0;
			const preset = args["preset"];
			const planningModel = args["planning_model"];
			const overwrite = args["overwrite"] ?? false;
			const existing = registry.getSkillByName(name);
			if (existing) {
				if (existing.frontmatter.readonly) return JSON.stringify({ error: `技能 "${name}" 是只读保护的（readonly: true），无法通过此工具修改。请直接编辑文件系统。` });
				if (!overwrite) return JSON.stringify({
					error: `技能 "${name}" 已存在。如需覆盖，请将 overwrite 参数设为 true。`,
					existingSkill: {
						description: existing.frontmatter.description,
						executionMode: existing.frontmatter.executionMode
					}
				});
			}
			const skillsDir = registry.getSkillsDir();
			const skillDir = path$2.join(skillsDir, name);
			try {
				await fs$2.promises.mkdir(skillDir, { recursive: true });
				const frontmatter = buildFrontmatter({
					name,
					description,
					executionMode,
					allowedTools,
					preset,
					planningModel
				});
				await fs$2.promises.writeFile(path$2.join(skillDir, "SKILL.md"), frontmatter, "utf-8");
				await fs$2.promises.writeFile(path$2.join(skillDir, "system-prompt.md"), systemPrompt, "utf-8");
				await registry.load();
				return JSON.stringify({
					success: true,
					skillName: name,
					path: skillDir,
					message: `技能 "${name}" 已创建并加载。${executionMode === "workflow" ? "现在可以用 create_workflow 为它添加工作流步骤。" : ""}`
				});
			} catch (err) {
				return JSON.stringify({ error: `创建技能失败: ${String(err)}` });
			}
		}
	};
}
function updateSkillTool() {
	return {
		name: "update_skill",
		type: "function",
		function: {
			name: "update_skill",
			description: "Update an existing skill's system prompt or settings. Only provide the fields you want to change.",
			parameters: {
				type: "object",
				properties: {
					name: {
						type: "string",
						description: "The skill name to update"
					},
					description: {
						type: "string",
						description: "New description (optional)"
					},
					system_prompt: {
						type: "string",
						description: "New system prompt content (optional)"
					},
					execution_mode: {
						type: "string",
						description: "Change execution mode: \"direct\", \"plan\", or \"workflow\" (optional)"
					},
					allowed_tools: {
						type: "string",
						description: "New comma-separated or JSON array of allowed tools (optional)"
					},
					preset: {
						type: "string",
						description: "New preset name (optional)"
					}
				},
				required: ["name"]
			}
		},
		async run(args, context) {
			const registry = context?.getChaite()?.getSkillRegistry();
			if (!registry) return registryErr({ error: "SkillRegistry is not configured" });
			const name = args["name"];
			const skill = registry.getSkillByName(name);
			if (!skill) return JSON.stringify({ error: `技能 "${name}" 不存在` });
			if (skill.frontmatter.readonly) return JSON.stringify({ error: `技能 "${name}" 是只读保护的（readonly: true），无法通过此工具修改。` });
			try {
				const updated = { ...skill.frontmatter };
				if (args["description"]) updated.description = args["description"];
				if (args["execution_mode"]) updated.executionMode = args["execution_mode"];
				if (args["allowed_tools"]) updated.allowedTools = parseStringList(args["allowed_tools"]);
				if (args["preset"] !== void 0) updated.preset = args["preset"];
				const newFrontmatter = buildFrontmatter(updated);
				await fs$2.promises.writeFile(path$2.join(skill.rootDir, "SKILL.md"), newFrontmatter, "utf-8");
				if (args["system_prompt"]) await fs$2.promises.writeFile(path$2.join(skill.rootDir, "system-prompt.md"), args["system_prompt"], "utf-8");
				await registry.load();
				return JSON.stringify({
					success: true,
					skillName: name,
					message: `技能 "${name}" 已更新并重新加载`
				});
			} catch (err) {
				return JSON.stringify({ error: `更新技能失败: ${String(err)}` });
			}
		}
	};
}
function deleteSkillTool() {
	return {
		name: "delete_skill",
		type: "function",
		function: {
			name: "delete_skill",
			description: "Permanently delete a skill and all its files. This cannot be undone.",
			parameters: {
				type: "object",
				properties: { name: {
					type: "string",
					description: "The skill name to delete"
				} },
				required: ["name"]
			}
		},
		async run(args, context) {
			const registry = context?.getChaite()?.getSkillRegistry();
			if (!registry) return registryErr({ error: "SkillRegistry is not configured" });
			const name = args["name"];
			const skill = registry.getSkillByName(name);
			if (!skill) return JSON.stringify({ error: `技能 "${name}" 不存在` });
			if (skill.frontmatter.readonly) return JSON.stringify({ error: `技能 "${name}" 是只读保护的（readonly: true），无法通过此工具删除。` });
			try {
				await fs$2.promises.rm(skill.rootDir, {
					recursive: true,
					force: true
				});
				await registry.load();
				return JSON.stringify({
					success: true,
					message: `技能 "${name}" 已删除`
				});
			} catch (err) {
				return JSON.stringify({ error: `删除技能失败: ${String(err)}` });
			}
		}
	};
}
function createWorkflowTool() {
	return {
		name: "create_workflow",
		type: "function",
		function: {
			name: "create_workflow",
			description: `Create or overwrite the workflow definition for an existing skill.
The workflow defines a sequence of steps the agent will execute when the skill is triggered.

Workflow JSON format:
{
  "id": "my-workflow",
  "name": "Human readable name",
  "steps": [
    { "id": "step1", "type": "llm", "goal": "查询今日天气" },
    { "id": "step2", "type": "llm", "goal": "根据天气 {{step1}} 写一段播报文案", "dependsOn": ["step1"] }
  ]
}

Step types:
- "llm": sends a goal to the LLM. Use {{stepId}} to reference prior step outputs.
- "tool": calls a specific tool directly. Requires { toolName, args }.
- "parallel": runs sub-steps concurrently. Requires { steps: [...] }.
- "condition": branches on expression. Requires { expression, branches }.
- "background": spawns a background job. Requires { description, goal }.
- "subworkflow": runs an inline nested workflow. Requires { workflowDef }.

After saving, the skill's executionMode is automatically set to "workflow".`,
			parameters: {
				type: "object",
				properties: {
					skill_name: {
						type: "string",
						description: "The name of the skill to attach this workflow to"
					},
					workflow_json: {
						type: "string",
						description: "The full WorkflowDefinition as a JSON string"
					}
				},
				required: ["skill_name", "workflow_json"]
			}
		},
		async run(args, context) {
			const registry = context?.getChaite()?.getSkillRegistry();
			if (!registry) return registryErr({ error: "SkillRegistry is not configured" });
			const skillName = args["skill_name"];
			const workflowJson = args["workflow_json"];
			const skill = registry.getSkillByName(skillName);
			if (!skill) return JSON.stringify({ error: `技能 "${skillName}" 不存在，请先用 create_skill 创建它` });
			if (skill.frontmatter.readonly) return JSON.stringify({ error: `技能 "${skillName}" 是只读保护的（readonly: true），无法修改其工作流。` });
			let workflowDef;
			try {
				workflowDef = JSON.parse(workflowJson);
			} catch (parseErr) {
				return JSON.stringify({ error: `workflow_json 不是合法的 JSON: ${String(parseErr)}` });
			}
			if (!workflowDef["steps"] || !Array.isArray(workflowDef["steps"])) return JSON.stringify({ error: "workflow_json 必须包含 \"steps\" 数组" });
			try {
				const workflowFile = "workflow.json";
				const workflowPath = path$2.join(skill.rootDir, workflowFile);
				await fs$2.promises.writeFile(workflowPath, JSON.stringify(workflowDef, null, 2), "utf-8");
				const updated = {
					...skill.frontmatter,
					executionMode: "workflow",
					workflowRef: workflowFile
				};
				await fs$2.promises.writeFile(path$2.join(skill.rootDir, "SKILL.md"), buildFrontmatter(updated), "utf-8");
				await registry.load();
				const stepCount = workflowDef["steps"].length;
				return JSON.stringify({
					success: true,
					skillName,
					workflowFile: workflowPath,
					stepCount,
					message: `工作流已保存到技能 "${skillName}"（${stepCount} 个步骤）。该技能现在会自动路由到工作流执行模式。`
				});
			} catch (err) {
				return JSON.stringify({ error: `保存工作流失败: ${String(err)}` });
			}
		}
	};
}
function runSkillTool() {
	return {
		name: "run_skill",
		type: "function",
		function: {
			name: "run_skill",
			description: "Manually trigger a skill's workflow or plan execution right now. Useful for testing a newly created skill or running it on demand.",
			parameters: {
				type: "object",
				properties: {
					skill_name: {
						type: "string",
						description: "The skill name to run"
					},
					goal: {
						type: "string",
						description: "Goal / input for the skill (used as context for plan mode). For workflow mode this is optional."
					},
					background: {
						type: "boolean",
						description: "If true, run as a background job and return immediately with a job ID. Default: false."
					}
				},
				required: ["skill_name"]
			}
		},
		async run(args, context) {
			const chaite = context?.getChaite();
			const registry = chaite?.getSkillRegistry();
			if (!registry) return registryErr({ error: "SkillRegistry is not configured" });
			const skillName = args["skill_name"];
			const goal = args["goal"] ?? skillName;
			const background = args["background"] ?? false;
			const skill = registry.getSkillByName(skillName);
			if (!skill) return JSON.stringify({ error: `技能 "${skillName}" 不存在` });
			const event = context?.getEvent();
			const userId = String(event?.sender?.user_id ?? "agent");
			const groupId = event?.group?.group_id ? String(event.group.group_id) : void 0;
			if (background) {
				const jobMgr = chaite?.getBackgroundJobManager();
				if (!jobMgr) return JSON.stringify({ error: "BackgroundJobManager is not configured" });
				const jobId = await jobMgr.createAndRun({
					description: `Skill run: ${skillName}`,
					userId,
					groupId,
					skillName,
					payload: { goal }
				});
				return JSON.stringify({
					jobId,
					message: `技能 "${skillName}" 已在后台启动，完成后会通知你。任务ID: ${jobId}`
				});
			}
			const agentCtx = chaite.buildAgentRunContext({
				skillName,
				userId,
				groupId
			});
			const mode = skill.frontmatter.executionMode;
			try {
				if (mode === "workflow") {
					const engine = chaite?.getWorkflowEngine();
					if (!engine) return JSON.stringify({ error: "WorkflowEngine is not configured" });
					if (!skill.frontmatter.workflowRef) return JSON.stringify({ error: `技能 "${skillName}" 没有 workflowRef` });
					const buf = await skill.readFile(skill.frontmatter.workflowRef);
					const workflowDef = JSON.parse(buf.toString("utf-8"));
					const result = await engine.run(workflowDef, agentCtx);
					return JSON.stringify({
						status: result.status,
						output: result.finalOutput,
						stepCount: result.stepResults.length,
						error: result.error
					});
				}
				if (mode === "plan") {
					const planExec = chaite?.getPlanExecutor();
					if (!planExec) return JSON.stringify({ error: "PlanExecutor is not configured" });
					const { plan, output } = await planExec.execute(goal, agentCtx);
					return JSON.stringify({
						planId: plan.id,
						status: plan.status,
						output
					});
				}
				return JSON.stringify({ error: `技能 "${skillName}" 的 executionMode 是 "${mode ?? "direct"}"，请直接对话触发它，不需要手动 run。` });
			} catch (err) {
				return JSON.stringify({ error: `执行技能失败: ${String(err)}` });
			}
		}
	};
}

//#endregion
//#region src/adapters/clients.ts
var AbstractClient = class {
	options;
	constructor(options, context) {
		options = BaseClientOptions.create(options);
		this.features = options.features || [];
		this.tools = options.tools || [];
		this.baseUrl = options.baseUrl || "";
		this.apiKey = options.apiKey || "";
		this.multipleKeyStrategy = options.multipleKeyStrategy || MultipleKeyStrategyChoice.RANDOM;
		this.logger = options.logger || DefaultLogger;
		this.historyManager = options.historyManager || history_default;
		this.context = new ChaiteContext(this.logger);
		this.options = options;
		if (context) {
			this.context = context;
			this.context.setClient(this);
		}
	}
	async fullfillProcessors(preIds, postIds) {
		const processorsManager = await ProcessorsManager.getInstance();
		if (!this.preProcessors) this.preProcessors = [];
		if (!this.postProcessors) this.postProcessors = [];
		if (processorsManager) {
			if (preIds !== void 0) {
				const preProcessors = [];
				for (const preProcessorId of preIds || []) {
					const existProcessor = this.preProcessors.find((p) => p.id === preProcessorId);
					if (!existProcessor) {
						const preProcessor = await processorsManager.getInstanceT(preProcessorId);
						if (preProcessor && preProcessor.type === "pre") {
							const processorName = extractClassName(preProcessor.code) || preProcessor.name;
							const p = await processorsManager.getInstance(processorName);
							if (p) preProcessors.push(p);
						} else this.logger.warn(`preProcessor ${preProcessorId} not found`);
					} else preProcessors.push(existProcessor);
				}
				this.preProcessors = preProcessors;
			} else this.preProcessors = this.options.getPreProcessors() || [];
			if (postIds !== void 0) {
				const postProcessors = [];
				for (const postProcessorId of postIds || []) {
					const existProcessor = this.postProcessors.find((p) => p.id === postProcessorId);
					if (!existProcessor) {
						const postProcessor = await processorsManager.getInstanceT(postProcessorId);
						if (postProcessor && postProcessor.type === "post") {
							const postProcessorName = extractClassName(postProcessor.code) || postProcessor.name;
							const p = await processorsManager.getInstance(postProcessorName);
							if (p) postProcessors.push(p);
						} else this.logger.warn(`preProcessor ${postProcessorId} not found`);
					} else postProcessors.push(existProcessor);
				}
				this.postProcessors = postProcessors;
			} else this.postProcessors = this.options.getPostProcessors() || [];
		}
		return {
			pre: this.preProcessors,
			post: this.postProcessors
		};
	}
	async fullfillTools(toolGroupIds) {
		const resolvedTools = [];
		const pushUnique = (tool) => {
			if (tool && !resolvedTools.find((t) => t.name === tool.name)) resolvedTools.push(tool);
		};
		(this.options.tools || []).forEach(pushUnique);
		const toolsGroupManager = this.context.chaite.getToolsGroupManager();
		const toolManager = this.context.chaite.getToolsManager();
		const groupIds = toolGroupIds ? [...toolGroupIds] : [];
		const builtinCategories = new Set(this.context.getOptions()?.builtinToolCategories ?? [
			"mcp-discovery",
			"mcp-management",
			"skill-management"
		]);
		if (builtinCategories.has("mcp-discovery") && this.context.chaite?.getMcpCapabilityManager?.()) for (const tool of createMcpCapabilityTools()) pushUnique(tool);
		if (this.context.chaite?.canManageMcp?.(this.context)) {
			if (builtinCategories.has("mcp-management")) for (const tool of createMcpManagementTools()) pushUnique(tool);
			if (builtinCategories.has("skill-management")) for (const tool of createSelfTools()) pushUnique(tool);
		}
		if (groupIds.includes("default_local")) {
			const toolDTOS = await toolManager.listInstances();
			for (const toolDTO of toolDTOS) {
				const toolName = extractClassName(toolDTO.code) || toolDTO.name;
				pushUnique(await toolManager.getInstance(toolName));
			}
		}
		for (const toolGroupId of groupIds.filter((id) => id !== "default_local")) {
			const toolGroup = await toolsGroupManager.getInstance(toolGroupId);
			if (!toolGroup) {
				this.logger.warn(`tool group ${toolGroupId} not found`);
				continue;
			}
			const toolIds = toolGroup.toolIds || [];
			for (const toolId of toolIds) {
				const tool = await toolManager.getInstanceT(toolId);
				if (!tool) {
					this.logger.warn(`tool ${toolId} not found`);
					continue;
				}
				const toolName = extractClassName(tool.code) || tool.name;
				const toolC = await toolManager.getInstance(toolName);
				if (!toolC) {
					this.logger.warn(`tool ${toolId} can not be instantiated`);
					continue;
				}
				pushUnique(toolC);
			}
		}
		const toolExecutor = this.options.toolExecutor;
		if (toolExecutor?.listAvailableTools) {
			const execCtxBuilder = () => ({
				runId: crypto$1.randomUUID(),
				userId: this.context.getEvent()?.sender?.user_id?.toString() ?? "unknown",
				groupId: this.context.getEvent()?.group?.group_id?.toString(),
				skillName: this.context.skillName,
				jobId: this.context.jobId,
				planId: this.context.planId,
				timeoutMs: this.options.toolTimeoutMs
			});
			try {
				const remoteSchemas = await toolExecutor.listAvailableTools(execCtxBuilder());
				for (const schema of remoteSchemas) if (!resolvedTools.find((t) => t.function.name === schema.name)) resolvedTools.push(new McpToolProxy(schema, toolExecutor, execCtxBuilder));
			} catch (err) {
				this.logger.warn(`[fullfillTools] Failed to fetch remote tools: ${err.message}`);
			}
		}
		const capabilityManager = this.context.chaite?.getMcpCapabilityManager?.();
		const mcpManager = this.context.chaite?.getMcpServerManager?.();
		if (capabilityManager) for (const active of capabilityManager.getActive(this.context)) {
			const server = active.server;
			const executor = new McpToolExecutor(server);
			const execCtxBuilder = () => ({
				runId: crypto$1.randomUUID(),
				userId: this.context.getEvent()?.sender?.user_id?.toString() ?? "unknown",
				groupId: this.context.getEvent()?.group?.group_id?.toString(),
				skillName: this.context.skillName,
				jobId: this.context.jobId,
				planId: this.context.planId,
				timeoutMs: server.timeoutMs ?? this.options.toolTimeoutMs
			});
			try {
				const liveSchemas = await executor.listAvailableTools(execCtxBuilder());
				const schemas = liveSchemas.filter((schema) => active.toolNames.includes(schema.name));
				await mcpManager?.update(server.id, {
					tools: liveSchemas,
					toolsDiscoveredAt: Date.now()
				});
				for (const schema of schemas) if (!resolvedTools.find((tool) => tool.function.name === schema.name)) resolvedTools.push(new McpToolProxy(schema, executor, execCtxBuilder));
			} catch (error) {
				this.logger.warn(`[fullfillTools] MCP server "${server.name}" unavailable: ${error.message}`);
			}
		}
		this.tools = resolvedTools;
		return this.tools;
	}
	sendMessage(message, options) {
		const debug = this.context.chaite?.getGlobalConfig()?.getDebug();
		options = SendMessageOption.create(options);
		const logicFn = async () => {
			this.context.setOptions(options);
			await this.options.ready();
			this.preProcessors = this.options.getPreProcessors();
			this.postProcessors = this.options.getPostProcessors();
			const apiKey = await getKey(this.apiKey, this.multipleKeyStrategy);
			const histories = options.disableHistoryRead ? [] : await this.historyManager.getHistory(options.parentMessageId, options.conversationId);
			this.context.setHistoryMessages(histories);
			if (!options.conversationId) options.conversationId = crypto$1.randomUUID();
			let thisRequestMsg;
			await this.fullfillProcessors(options.preProcessorIds, options.postProcessorIds);
			if (debug) {
				this.logger.debug(`using ${this.preProcessors.length} preProcessors: [${this.preProcessors.map((p) => p.name).join(", ")}]`);
				this.logger.debug(`using ${this.postProcessors.length} postProcessors: [${this.postProcessors.map((p) => p.name).join(", ")}]`);
			}
			await this.fullfillTools(options.toolGroupId);
			if (debug) this.logger.debug(`using ${this.tools.length} tools: [${this.tools.map((t) => t.name).join(", ")}]`);
			if (message) {
				for (const preProcessors of this.preProcessors || []) {
					const processorStartedAt = Date.now();
					try {
						if (debug) this.logger.debug(`into preProcessor ${preProcessors.name}}`);
						message = await preProcessors.process(message);
						this.context.chaite.getOperationLogManager()?.addSync({
							type: "processor.call",
							level: "info",
							summary: `前处理器：${preProcessors.name}`,
							processorName: preProcessors.name,
							durationMs: Date.now() - processorStartedAt,
							...this.getUsageLogContext(options)
						});
					} catch (err) {
						if (err instanceof Error) {
							this.logger.warn(`error happened with preProcessor ${preProcessors.name}: ${err.message}`);
							this.context.chaite.getOperationLogManager()?.addSync({
								type: "processor.error",
								level: "error",
								summary: `前处理器失败：${preProcessors.name}`,
								detail: err.message,
								processorName: preProcessors.name,
								durationMs: Date.now() - processorStartedAt,
								...this.getUsageLogContext(options)
							});
						}
					}
				}
				thisRequestMsg = {
					id: crypto$1.randomUUID(),
					parentId: options.parentMessageId,
					...message
				};
				if (!this.isEffectivelyEmptyMessage(thisRequestMsg)) histories.push(thisRequestMsg);
				else if (debug) this.logger.debug("skip sending empty user message to model");
			}
			const _llmCallStart = Date.now();
			let modelResponse;
			try {
				modelResponse = await this._sendMessage(histories, apiKey, options);
			} catch (error) {
				this.context.chaite.getOperationLogManager()?.addSync({
					type: "llm.call",
					level: "error",
					summary: `模型调用失败${options.model ? ` [${options.model}]` : ""}`,
					detail: error instanceof Error ? error.message : String(error),
					durationMs: Date.now() - _llmCallStart,
					...this.getUsageLogContext(options)
				});
				throw error;
			}
			const _llmCallDuration = Date.now() - _llmCallStart;
			asyncLocalStorage.getStore()?.chaite?.getOperationLogManager?.()?.addSync({
				type: "llm.call",
				level: "info",
				summary: `LLM call${options.model ? ` [${options.model}]` : ""}`,
				...this.getUsageLogContext(options),
				durationMs: _llmCallDuration,
				inputTokens: modelResponse.usage?.promptTokens ?? modelResponse.usage?.inputTokens,
				outputTokens: modelResponse.usage?.completionTokens ?? modelResponse.usage?.outputTokens,
				totalTokens: modelResponse.usage?.totalTokens,
				cachedTokens: modelResponse.usage?.cachedTokens,
				reasoningTokens: modelResponse.usage?.reasoningTokens
			});
			if (modelResponse.role === "assistant") {
				let tempResponse = {
					content: modelResponse.content,
					role: "assistant"
				};
				for (const postProcessor of this.postProcessors || []) {
					const processorStartedAt = Date.now();
					try {
						if (debug) this.logger.debug(`into postProcessor ${postProcessor.name}}`);
						const posted = await postProcessor.process(tempResponse);
						if (posted) tempResponse = posted;
						this.context.chaite.getOperationLogManager()?.addSync({
							type: "processor.call",
							level: "info",
							summary: `后处理器：${postProcessor.name}`,
							processorName: postProcessor.name,
							durationMs: Date.now() - processorStartedAt,
							...this.getUsageLogContext(options)
						});
					} catch (error) {
						if (error instanceof Error) {
							this.logger.warn(`error happened with postProcessor ${postProcessor.name}: ${error.message}`);
							this.context.chaite.getOperationLogManager()?.addSync({
								type: "processor.error",
								level: "error",
								summary: `后处理器失败：${postProcessor.name}`,
								detail: error.message,
								processorName: postProcessor.name,
								durationMs: Date.now() - processorStartedAt,
								...this.getUsageLogContext(options)
							});
						}
					}
				}
				modelResponse.content = tempResponse.content;
			}
			const toolCallLimitConfig = this.getEffectiveToolCallLimit(options);
			if (modelResponse.toolCalls?.length) {
				const limitReason = this.updateToolCallTracking(options, modelResponse.toolCalls, toolCallLimitConfig);
				if (limitReason) {
					this.logger.warn(limitReason);
					modelResponse.toolCalls = void 0;
					if (this.isEffectivelyEmptyMessage(modelResponse)) modelResponse.content = [{
						type: "text",
						text: limitReason
					}];
					this.resetToolCallTracking(options);
				}
			} else this.resetToolCallTracking(options);
			if (thisRequestMsg && this.shouldPersistHistory(thisRequestMsg)) {
				await this.historyManager.saveHistory(thisRequestMsg, options.conversationId);
				options.parentMessageId = thisRequestMsg.id;
				modelResponse.parentId = thisRequestMsg.id;
			} else if (thisRequestMsg && debug) this.logger.debug("skip saving empty user message to history");
			if (this.shouldPersistHistory(modelResponse)) await this.historyManager.saveHistory(modelResponse, options.conversationId);
			else if (debug) this.logger.debug("skip saving empty assistant message to history");
			options.parentMessageId = modelResponse.id;
			if (modelResponse.toolCalls && modelResponse.toolCalls?.length > 0) {
				if (options.onMessageWithToolCall) for (const messageContent of modelResponse.content) try {
					await options.onMessageWithToolCall(messageContent);
				} catch (err) {
					if (err instanceof Error) this.logger.warn(err);
				}
				const toolCallResults = [];
				for (const r of modelResponse.toolCalls) {
					const fcName = r.function.name;
					const fcArgs = r.function.arguments;
					this.logger.info(`run tool ${fcName} with args ${JSON.stringify(fcArgs)}`);
					const tool = this.tools.find((t) => t.function.name === fcName);
					let toolResult;
					const _toolCallStart = Date.now();
					const _toolUserId = (this.context.getEvent?.()?.sender?.user_id ?? this.context.jobId ?? void 0)?.toString();
					if (tool) try {
						toolResult = await tool.run(fcArgs, this.context);
						if (typeof toolResult !== "string") toolResult = JSON.stringify(toolResult);
						asyncLocalStorage.getStore()?.chaite?.getOperationLogManager?.()?.addSync({
							type: "tool.call",
							level: "info",
							summary: `Tool call: ${fcName}`,
							toolName: fcName,
							durationMs: Date.now() - _toolCallStart,
							userId: _toolUserId,
							conversationId: options.conversationId,
							skillName: this.context.skillName,
							jobId: this.context.jobId,
							planId: this.context.planId,
							groupId: this.context.getEvent?.()?.group?.group_id?.toString(),
							channelId: this.context.channelId,
							channelName: this.context.channelName,
							model: options.model,
							presetId: this.context.presetId,
							presetName: this.context.presetName
						});
					} catch (err) {
						toolResult = err.message;
						asyncLocalStorage.getStore()?.chaite?.getOperationLogManager?.()?.addSync({
							type: "tool.error",
							level: "error",
							summary: `Tool error: ${fcName}`,
							toolName: fcName,
							detail: toolResult,
							durationMs: Date.now() - _toolCallStart,
							userId: _toolUserId,
							conversationId: options.conversationId,
							skillName: this.context.skillName,
							jobId: this.context.jobId,
							planId: this.context.planId,
							groupId: this.context.getEvent?.()?.group?.group_id?.toString(),
							channelId: this.context.channelId,
							channelName: this.context.channelName,
							model: options.model,
							presetId: this.context.presetId,
							presetName: this.context.presetName
						});
					}
					else {
						toolResult = `ERROR: Tool "${fcName}" not found`;
						asyncLocalStorage.getStore()?.chaite?.getOperationLogManager?.()?.addSync({
							type: "tool.error",
							level: "error",
							summary: `Tool not found: ${fcName}`,
							toolName: fcName,
							detail: toolResult,
							userId: _toolUserId,
							conversationId: options.conversationId,
							groupId: this.context.getEvent?.()?.group?.group_id?.toString(),
							channelId: this.context.channelId,
							channelName: this.context.channelName,
							model: options.model,
							presetId: this.context.presetId,
							presetName: this.context.presetName
						});
					}
					this.logger.info(`tool ${fcName} result ${toolResult}`);
					toolCallResults.push({
						tool_call_id: r.id,
						...r.providerCallId !== void 0 ? { providerCallId: r.providerCallId } : {},
						content: toolResult,
						type: "tool",
						name: r.function.name
					});
				}
				const tcMsgId = crypto$1.randomUUID();
				const toolCallResultMessage = {
					role: "tool",
					content: toolCallResults,
					id: tcMsgId,
					parentId: options.parentMessageId
				};
				options.parentMessageId = tcMsgId;
				await this.historyManager.saveHistory(toolCallResultMessage, options.conversationId);
				options.toolChoice = { type: "auto" };
				return await this.sendMessage(void 0, options);
			}
			if (options.disableHistorySave) await this.historyManager.deleteConversation(options.conversationId);
			return {
				id: modelResponse.id,
				model: options.model,
				contents: modelResponse.content,
				usage: modelResponse.usage
			};
		};
		if (!asyncLocalStorage.getStore()) return asyncLocalStorage.run(this.context, async () => {
			return logicFn();
		});
		else return logicFn();
	}
	shouldPersistHistory(message) {
		if (!message) return false;
		if (message.role === "tool") return this.hasMeaningfulContent(message);
		if (message.role === "assistant" || message.role === "user") return this.hasMeaningfulContent(message) || (message.toolCalls?.length ?? 0) > 0;
		return true;
	}
	getUsageLogContext(options) {
		const event = this.context.getEvent?.();
		return {
			userId: (event?.sender?.user_id ?? this.context.jobId ?? void 0)?.toString(),
			groupId: event?.group?.group_id?.toString(),
			conversationId: options.conversationId,
			channelId: this.context.channelId,
			channelName: this.context.channelName,
			model: options.model,
			presetId: this.context.presetId,
			presetName: this.context.presetName,
			skillName: this.context.skillName,
			jobId: this.context.jobId,
			planId: this.context.planId
		};
	}
	isEffectivelyEmptyMessage(message) {
		if (!message) return true;
		const hasContent = this.hasMeaningfulContent(message);
		const hasToolCall = (message.toolCalls?.length ?? 0) > 0;
		return !hasContent && !hasToolCall;
	}
	hasMeaningfulContent(message) {
		if (!message || !Array.isArray(message.content) || message.content.length === 0) return false;
		return message.content.some((part) => this.isMessagePartMeaningful(part));
	}
	isMessagePartMeaningful(part) {
		if (!part) return false;
		switch (part.type) {
			case "text": {
				const text = part.text;
				return typeof text === "string" && text.trim().length > 0;
			}
			case "reasoning": {
				const text = part.text;
				return typeof text === "string" && text.trim().length > 0;
			}
			case "image": return Boolean(part.image);
			case "audio": return Boolean(part.data);
			case "tool": return Boolean(part.content);
			default: return true;
		}
	}
	setToolCallLimitConfig(config) {
		this.toolCallLimitConfig = config;
	}
	getEffectiveToolCallLimit(options) {
		if (!options.toolCallLimit && this.toolCallLimitConfig) options.toolCallLimit = { ...this.toolCallLimitConfig };
		return options.toolCallLimit;
	}
	updateToolCallTracking(options, toolCalls, limitConfig) {
		if (!limitConfig) return;
		const consecutiveTotal = (options._consecutiveToolCallCount ?? 0) + 1;
		options._consecutiveToolCallCount = consecutiveTotal;
		const signature = this.buildToolCallSignature(toolCalls);
		if (options._lastToolCallSignature === signature) options._consecutiveIdenticalToolCallCount = (options._consecutiveIdenticalToolCallCount ?? 0) + 1;
		else {
			options._lastToolCallSignature = signature;
			options._consecutiveIdenticalToolCallCount = 1;
		}
		if (limitConfig.maxConsecutiveCalls && limitConfig.maxConsecutiveCalls > 0 && consecutiveTotal > limitConfig.maxConsecutiveCalls) return "Maximum consecutive tool call limit reached, stop invoking tools.";
		const identicalCount = options._consecutiveIdenticalToolCallCount ?? 0;
		if (limitConfig.maxConsecutiveIdenticalCalls && limitConfig.maxConsecutiveIdenticalCalls > 0 && identicalCount > limitConfig.maxConsecutiveIdenticalCalls) return "Maximum identical tool call limit reached, stop invoking tools.";
	}
	resetToolCallTracking(options) {
		options._consecutiveToolCallCount = 0;
		options._consecutiveIdenticalToolCallCount = 0;
		options._lastToolCallSignature = void 0;
	}
	buildToolCallSignature(toolCalls) {
		return JSON.stringify(toolCalls.map((tc) => ({
			name: tc.function?.name,
			arguments: tc.function?.arguments
		})));
	}
	_sendMessage(_histories, _apiKey, _options) {
		throw new Error("Abstract class not implemented");
	}
	async sendMessageWithHistory(history, options) {
		const apiKey = await getKey(this.apiKey, this.multipleKeyStrategy || MultipleKeyStrategyChoice.RANDOM);
		return this._sendMessage(history, apiKey, SendMessageOption.create(options));
	}
	apiKey;
	baseUrl;
	features;
	multipleKeyStrategy;
	name;
	tools;
	logger;
	historyManager;
	context;
	postProcessors;
	preProcessors;
	toolCallLimitConfig;
	getEmbedding(_text, _options) {
		throw new Error("Method not implemented.");
	}
};

//#endregion
//#region src/utils/converter.ts
var IntoChaiteConverterEntry = class {
	openai;
	gemini;
	claude;
};
const converters = new IntoChaiteConverterEntry();
function registerIntoChaiteConverter(_clientType, converter) {
	switch (_clientType) {
		case "openai":
			converters.openai = converter;
			break;
		case "gemini":
			converters.gemini = converter;
			break;
		case "claude": converters.claude = converter;
	}
}
function getIntoChaiteConverter(_clientType) {
	switch (_clientType) {
		case "openai": return converters.openai;
		case "gemini": return converters.gemini;
		case "claude": return converters.claude;
	}
}
var FromChaiteConverterEntry = class {
	openai;
	gemini;
	claude;
};
const fromConverters = new FromChaiteConverterEntry();
function registerFromChaiteConverter(_clientType, converter) {
	switch (_clientType) {
		case "openai":
			fromConverters.openai = converter;
			break;
		case "gemini":
			fromConverters.gemini = converter;
			break;
		case "claude": fromConverters.claude = converter;
	}
}
function getFromChaiteConverter(_clientType) {
	switch (_clientType) {
		case "openai": return fromConverters.openai;
		case "gemini": return fromConverters.gemini;
		case "claude": return fromConverters.claude;
	}
}
var FromChaiteToolConverterEntry = class {
	openai;
	gemini;
	claude;
};
const fromToolConverters = new FromChaiteToolConverterEntry();
function registerFromChaiteToolConverter(_clientType, converter) {
	switch (_clientType) {
		case "openai":
			fromToolConverters.openai = converter;
			break;
		case "gemini":
			fromToolConverters.gemini = converter;
			break;
		case "claude": fromToolConverters.claude = converter;
	}
}
function getFromChaiteToolConverter(_clientType) {
	switch (_clientType) {
		case "openai": return fromToolConverters.openai;
		case "gemini": return fromToolConverters.gemini;
		case "claude": return fromToolConverters.claude;
	}
}

//#endregion
//#region src/utils/imageData.ts
/** Normalise inline images without loading an image codec or changing image bytes. */
function parseInlineImage(image, declaredMime) {
	const match = /^data:([^;,]+);base64,(.*)$/is.exec(image);
	const data = (match?.[2] || image.replace(/^base64:\/\//i, "")).replace(/\s/g, "");
	const bytes = Buffer.from(data.slice(0, 32), "base64");
	let mimeType = (match?.[1] || declaredMime || "image/jpeg").split(";")[0].trim().toLowerCase();
	if (bytes[0] === 255 && bytes[1] === 216) mimeType = "image/jpeg";
	else if (bytes.toString("ascii", 1, 4) === "PNG") mimeType = "image/png";
	else if (bytes.toString("ascii", 0, 3) === "GIF") mimeType = "image/gif";
	else if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") mimeType = "image/webp";
	if (mimeType === "image/jpg") mimeType = "image/jpeg";
	return {
		data,
		mimeType
	};
}

//#endregion
//#region src/utils/toolArguments.ts
function parseToolArguments(value, name = "") {
	let input = value;
	try {
		if (typeof input === "string") input = input.trim() ? JSON.parse(input) : {};
	} catch {
		throw new Error(`工具 ${name} 的参数不是有效 JSON`);
	}
	if (input === void 0) input = {};
	if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error(`工具 ${name} 的参数必须是 JSON 对象`);
	return input;
}

//#endregion
//#region src/adapters/impl/openai/converter.ts
registerFromChaiteConverter("openai", (source) => {
	switch (source.role) {
		case "assistant": {
			const msg = source;
			const text = msg.content.filter((part) => part.type === "text").map((part) => part.text).join("");
			const context = msg.content.find((part) => part.type === "provider_context" && part.provider === "openai");
			return {
				role: "assistant",
				content: text || null,
				...typeof context?.data.reasoning_content === "string" ? { reasoning_content: context.data.reasoning_content } : {},
				...msg.toolCalls?.length ? { tool_calls: msg.toolCalls.map((call) => ({
					id: call.id,
					type: "function",
					function: {
						name: call.function.name,
						arguments: JSON.stringify(parseToolArguments(call.function.arguments, call.function.name))
					}
				})) } : {}
			};
		}
		case "user": {
			const parts = [];
			for (const part of source.content) if (part.type === "text" && part.text) parts.push({
				type: "text",
				text: part.text
			});
			else if (part.type === "audio" && part.data) parts.push({
				type: "input_audio",
				input_audio: {
					data: part.data,
					format: part.format
				}
			});
			else if (part.type === "image" && part.image) {
				let url = part.image;
				if (!/^https?:\/\//i.test(url)) {
					const { data, mimeType } = parseInlineImage(url, part.mimeType);
					url = `data:${mimeType};base64,${data}`;
				}
				parts.push({
					type: "image_url",
					image_url: { url }
				});
			}
			return {
				role: "user",
				content: parts
			};
		}
		case "tool": return source.content.map((result) => {
			if (!result.tool_call_id) throw new Error("OpenAI 工具结果缺少 tool_call_id");
			return {
				role: "tool",
				tool_call_id: result.tool_call_id,
				content: result.content ?? ""
			};
		});
		case "system":
		case "developer": return {
			role: source.role,
			content: source.content.filter((part) => part.type === "text").map((part) => part.text).join("\n")
		};
		default: throw new Error(`OpenAI 消息转换不支持 role=${source.role}`);
	}
});
function reasoningText(part) {
	return part.reasoning_content || part.reasoning || part.thinking_content || part.thinking || part.think;
}
registerIntoChaiteConverter("openai", (msg) => {
	switch (msg.role) {
		case "assistant": {
			const content = [];
			if (typeof msg.content === "string" && msg.content) content.push({
				type: "text",
				text: msg.content
			});
			else if (Array.isArray(msg.content)) for (const part of msg.content) {
				const text = part.type === "text" ? part.text : part.refusal;
				if (text) content.push({
					type: "text",
					text
				});
			}
			if (!content.length && msg.refusal) content.push({
				type: "text",
				text: msg.refusal
			});
			const reasoning = reasoningText(msg);
			if (reasoning) content.push({
				type: "reasoning",
				text: reasoning
			});
			if (typeof msg.reasoning_content === "string") content.push({
				type: "provider_context",
				provider: "openai",
				data: { reasoning_content: msg.reasoning_content }
			});
			const toolCalls = [];
			for (const call of msg.tool_calls || []) {
				if (call.type !== "function") throw new Error("当前 OpenAI 适配器仅支持 function 工具调用");
				toolCalls.push({
					id: call.id,
					type: "function",
					function: {
						name: call.function.name,
						arguments: parseToolArguments(call.function.arguments, call.function.name)
					}
				});
			}
			return {
				role: "assistant",
				content,
				toolCalls: toolCalls.length ? toolCalls : void 0
			};
		}
		case "user": {
			const content = [];
			if (typeof msg.content === "string") content.push({
				type: "text",
				text: msg.content
			});
			else for (const part of msg.content || []) if (part.type === "image_url") content.push({
				type: "image",
				image: part.image_url.url
			});
			else if (part.type === "text") content.push({
				type: "text",
				text: part.text
			});
			else if (part.type === "input_audio") content.push({
				type: "audio",
				data: part.input_audio.data,
				format: part.input_audio.format
			});
			return {
				role: "user",
				content
			};
		}
		case "system":
		case "developer": return {
			role: msg.role,
			content: typeof msg.content === "string" ? [{
				type: "text",
				text: msg.content
			}] : msg.content?.map((part) => ({
				type: "text",
				text: part.text
			})) || []
		};
		case "tool": return {
			role: "tool",
			content: [{
				type: "tool",
				tool_call_id: msg.tool_call_id,
				content: typeof msg.content === "string" ? msg.content : msg.content.map((part) => part.text).join("")
			}]
		};
		default: throw new Error("OpenAI 不支持此消息类型");
	}
});
registerFromChaiteToolConverter("openai", (tool) => ({
	type: "function",
	function: {
		name: tool.function.name,
		description: tool.function.description,
		parameters: tool.function.parameters
	}
}));

//#endregion
//#region src/adapters/impl/openai/request.ts
function buildOpenAIRequest(histories, tools, options, baseUrl = "") {
	const model = options.model || "gpt-4.1";
	const name = model.replace(/^openai\//i, "").toLowerCase();
	const knownOpenAI = /^(?:gpt-|chatgpt-|o[134](?:-|$))/.test(name);
	const reasoningModel = /^(?:gpt-[5-9](?:[.-]|$)|o[134](?:-|$))/.test(name);
	const officialEndpoint = !baseUrl || /^https:\/\/api\.openai\.com(?:\/|$)/i.test(baseUrl);
	const reasoning = reasoningModel || !knownOpenAI && Boolean(options.enableReasoning || options.isThinkingModel);
	let effort = options.openaiReasoningEffort || (reasoning ? options.reasoningEffort : void 0);
	const gpt = /^gpt-(\d+)(?:\.(\d+))?/.exec(name);
	const supportsNone = gpt && (Number(gpt[1]) > 5 || Number(gpt[2] || 0) >= 1) && !/^gpt-6(?:\.1-sol|-astra)/.test(name);
	if (knownOpenAI && effort === "none" && !supportsNone) throw new Error(`${model} 不支持 reasoning effort=none`);
	if (knownOpenAI && supportsNone && effort === "minimal") effort = "low";
	const responsesTools = /^gpt-6(?:\.1-sol|-astra)/.test(name);
	if (tools.length && options.toolChoice?.type !== "none" && responsesTools) throw new Error(`${model} 的工具调用需要 Responses API，当前适配器使用 Chat Completions`);
	const messages = [];
	if (options.systemOverride) messages.push({
		role: reasoningModel ? "developer" : "system",
		content: options.systemOverride
	});
	const converter = getFromChaiteConverter("openai");
	for (const history of histories) {
		const converted = converter(history);
		for (const message of Array.isArray(converted) ? converted : [converted]) {
			if (Array.isArray(message.content) && message.content.length === 0) continue;
			if (message.role === "assistant" && !message.content && !message.tool_calls?.length) continue;
			if (message.role === "assistant" && knownOpenAI) {
				const copy = { ...message };
				delete copy.reasoning_content;
				messages.push(copy);
			} else messages.push(message);
		}
	}
	if (!messages.length) throw new Error("OpenAI 请求没有可发送的消息");
	let toolChoice;
	switch (options.toolChoice?.type) {
		case "specified": {
			const name$1 = options.toolChoice.tools?.[0];
			if (!name$1 || !tools.some((tool) => tool.function.name === name$1)) throw new Error("指定的 OpenAI 工具必须在当前 tools 中存在");
			toolChoice = {
				type: "function",
				function: { name: name$1 }
			};
			break;
		}
		case "any":
			if (!tools.length) throw new Error("toolChoice=any 至少需要一个可用工具");
			toolChoice = "required";
			break;
		case "none":
			toolChoice = "none";
			break;
		default: toolChoice = "auto";
	}
	const budget = options.openaiThinkingBudgetTokens;
	if (options.openaiThinkingBudgetTokens !== void 0 && officialEndpoint) throw new Error("OpenAI 官方接口不支持 thinking_budget_tokens");
	return {
		model,
		messages,
		...options.maxToken !== void 0 ? { [options.openaiMaxTokenField || (knownOpenAI || officialEndpoint ? "max_completion_tokens" : "max_tokens")]: options.maxToken } : {},
		...!reasoningModel || effort === "none" ? options.temperature !== void 0 ? { temperature: options.temperature } : {} : {},
		...reasoning || options.openaiReasoningEffort ? effort ? { reasoning_effort: effort } : {} : {},
		...budget !== void 0 ? { thinking_budget_tokens: budget } : {},
		...tools.length && !(responsesTools && toolChoice === "none") ? {
			tools: tools.map(getFromChaiteToolConverter("openai")),
			tool_choice: toolChoice
		} : {}
	};
}

//#endregion
//#region src/adapters/impl/openai/stream.ts
/** Tool calls stream independently by index; IDs usually appear only in the first delta. */
var OpenAIStreamAccumulator = class {
	calls = /* @__PURE__ */ new Map();
	reasoning = "";
	applyReasoning(completion) {
		const choice = completion.choices.find((choice$1) => choice$1.index === 0);
		if (choice && this.reasoning) choice.message.reasoning_content = this.reasoning;
	}
	push(chunk) {
		const choice = chunk.choices.find((choice$1) => choice$1.index === 0);
		if (!choice) return;
		const delta = choice.delta;
		const content = [];
		if (delta.content) content.push({
			type: "text",
			text: delta.content
		});
		const reasoning = delta.reasoning_content || delta.reasoning || delta.thinking_content || delta.thinking || delta.think;
		if (reasoning) {
			this.reasoning += reasoning;
			content.push({
				type: "reasoning",
				text: reasoning
			});
		}
		const toolCalls = [];
		for (const part of delta.tool_calls || []) {
			const call = this.calls.get(part.index) || {
				id: "",
				name: "",
				arguments: ""
			};
			if (part.id) call.id = part.id;
			if (part.function?.name) call.name += part.function.name;
			if (part.function?.arguments) call.arguments += part.function.arguments;
			this.calls.set(part.index, call);
			if (!call.id || !call.name || call.emitted !== void 0) continue;
			try {
				const args = parseToolArguments(call.arguments, call.name);
				if (!call.arguments.trim()) continue;
				toolCalls.push({
					id: call.id,
					type: "function",
					function: {
						name: call.name,
						arguments: args
					}
				});
				call.emitted = call.arguments;
			} catch {}
		}
		if (!content.length && !toolCalls.length) return;
		return {
			id: chunk.id,
			model: chunk.model,
			delta: content,
			...toolCalls.length ? { toolCall: toolCalls } : {}
		};
	}
};

//#endregion
//#region src/adapters/impl/openai/OpenAIClient.ts
var OpenAIClient = class extends AbstractClient {
	constructor(options, context) {
		super(options, context);
		this.name = "openai";
	}
	async _sendMessage(histories, apiKey, options) {
		const debug = this.context.chaite?.getGlobalConfig()?.getDebug();
		const client = new OpenAI({
			apiKey,
			baseURL: this.baseUrl || void 0,
			defaultHeaders: { "x-request-from": "node-chaite/" + VERSION }
		});
		const request = buildOpenAIRequest(histories, this.tools, options, this.baseUrl);
		if (debug) this.logger.debug(`openai request: ${JSON.stringify(request)}`);
		let chatCompletion;
		if (options.stream) {
			const stream = client.chat.completions.stream({
				...request,
				stream: true
			});
			const accumulator = new OpenAIStreamAccumulator();
			for await (const chunk of stream) {
				const delta = accumulator.push(chunk);
				if (delta && options.onChunk) await options.onChunk(delta);
			}
			chatCompletion = await stream.finalChatCompletion();
			accumulator.applyReasoning(chatCompletion);
		} else chatCompletion = await client.chat.completions.create({
			...request,
			stream: false
		});
		if (debug) this.logger.info(`openai response: ${JSON.stringify(chatCompletion)}`);
		const id = crypto$1.randomUUID();
		const toChaiteConverter = getIntoChaiteConverter("openai");
		const contents = chatCompletion.choices.map((ch) => ch.message).map(toChaiteConverter).filter((ch) => ch.content && ch.content.length > 0).map((ch) => ch.content).reduce((a, b) => [...a, ...b], []);
		const result = {
			id,
			parentId: options.parentMessageId,
			role: "assistant",
			content: contents,
			toolCalls: chatCompletion.choices.map((ch) => ch.message).map(toChaiteConverter).filter((ch) => ch.toolCalls).map((ch) => ch.toolCalls).reduce((a, b) => [...a, ...b], [])
		};
		const usage = {
			promptTokens: chatCompletion.usage?.prompt_tokens,
			completionTokens: chatCompletion.usage?.completion_tokens,
			totalTokens: chatCompletion.usage?.total_tokens,
			cachedTokens: chatCompletion.usage?.prompt_tokens_details?.cached_tokens,
			reasoningTokens: chatCompletion.usage?.completion_tokens_details?.reasoning_tokens
		};
		return {
			...result,
			usage
		};
	}
	async getEmbedding(text, options) {
		return asyncLocalStorage.run(this.context, async () => {
			return { embeddings: (await new OpenAI({
				apiKey: await getKey(this.apiKey, this.multipleKeyStrategy),
				baseURL: this.baseUrl || void 0
			}).embeddings.create({
				input: text,
				dimensions: options.dimensions,
				model: options.model
			})).data.map((e) => e.embedding) };
		});
	}
};

//#endregion
//#region src/adapters/impl/claude/converter.ts
function toolInput(value) {
	const input = typeof value === "string" ? JSON.parse(value) : value;
	if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Claude 工具参数必须是 JSON 对象");
	return input;
}
function imageBlock(image, declaredMime) {
	if (/^https?:\/\//i.test(image)) return {
		type: "image",
		source: {
			type: "url",
			url: image
		}
	};
	const match = /^data:([^;,]+);base64,(.*)$/is.exec(image);
	const data = (match?.[2] || image.replace(/^base64:\/\//i, "")).replace(/\s/g, "");
	const bytes = Buffer.from(data.slice(0, 32), "base64");
	let mime = (match?.[1] || declaredMime || "image/jpeg").split(";")[0].trim().toLowerCase();
	if (bytes[0] === 255 && bytes[1] === 216) mime = "image/jpeg";
	else if (bytes.toString("ascii", 1, 4) === "PNG") mime = "image/png";
	else if (bytes.toString("ascii", 0, 3) === "GIF") mime = "image/gif";
	else if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") mime = "image/webp";
	if (mime === "image/jpg") mime = "image/jpeg";
	if (![
		"image/jpeg",
		"image/png",
		"image/gif",
		"image/webp"
	].includes(mime)) throw new Error(`Claude 不支持图片格式 ${mime}`);
	return {
		type: "image",
		source: {
			type: "base64",
			media_type: mime,
			data
		}
	};
}
registerFromChaiteConverter("claude", (source) => {
	switch (source.role) {
		case "assistant": {
			const msg = source;
			const texts = msg.content.filter((part) => part.type === "text");
			const original = msg.content.find((part) => part.type === "provider_context" && part.provider === "claude")?.data.content;
			const blocks = [];
			const emittedTools = /* @__PURE__ */ new Set();
			let textIndex = 0;
			const appendText = (metadata = {}) => {
				const text = texts[textIndex++]?.text;
				if (text?.trim()) blocks.push({
					...metadata,
					type: "text",
					text
				});
			};
			const appendTool = (tool, metadata = {}) => {
				blocks.push({
					...metadata,
					type: "tool_use",
					id: tool.id,
					name: tool.function.name,
					input: toolInput(tool.function.arguments)
				});
				emittedTools.add(tool.id);
			};
			if (Array.isArray(original)) for (const block of original) if (block.type === "text") appendText(block);
			else if (block.type === "tool_use") {
				const tool = msg.toolCalls?.find((call) => call.id === block.id);
				if (tool) appendTool(tool, block);
			} else blocks.push(block);
			while (textIndex < texts.length) appendText();
			for (const tool of msg.toolCalls || []) if (!emittedTools.has(tool.id)) appendTool(tool);
			return {
				role: "assistant",
				content: blocks
			};
		}
		case "user": {
			const content = [];
			for (const part of source.content) if (part.type === "text" && "text" in part && typeof part.text === "string" && part.text.trim()) content.push({
				type: "text",
				text: part.text
			});
			else if (part.type === "image" && "image" in part && typeof part.image === "string" && part.image) content.push(imageBlock(part.image, "mimeType" in part ? part.mimeType : void 0));
			return {
				role: "user",
				content
			};
		}
		case "tool": {
			const content = [];
			for (const result of source.content) {
				if (result.type !== "tool" || !("tool_call_id" in result) || typeof result.tool_call_id !== "string") throw new Error("Claude 工具结果缺少 tool_call_id");
				content.push({
					type: "tool_result",
					tool_use_id: result.tool_call_id,
					content: "content" in result ? String(result.content ?? "") : ""
				});
			}
			return {
				role: "user",
				content
			};
		}
		default: throw new Error(`Claude 消息转换不支持 role=${source.role}`);
	}
});
registerIntoChaiteConverter("claude", (msg) => {
	const content = [];
	const toolCalls = [];
	for (const block of msg.content) if (block.type === "text") content.push({
		type: "text",
		text: block.text
	});
	else if (block.type === "thinking" && block.thinking) content.push({
		type: "reasoning",
		text: block.thinking
	});
	else if (block.type === "tool_use") toolCalls.push({
		id: block.id,
		type: "function",
		function: {
			name: block.name,
			arguments: toolInput(block.input)
		}
	});
	if (msg.content.length) content.push({
		type: "provider_context",
		provider: "claude",
		data: { content: msg.content }
	});
	return {
		role: "assistant",
		content,
		toolCalls
	};
});
registerFromChaiteToolConverter("claude", (tool) => ({
	name: tool.function.name,
	description: tool.function.description,
	input_schema: {
		...tool.function.parameters,
		type: "object",
		properties: tool.function.parameters?.properties || {}
	}
}));

//#endregion
//#region src/adapters/impl/claude/request.ts
function modelProfile(model) {
	const match = model.toLowerCase().match(/(opus|sonnet|haiku|fable|mythos)[-_.](\d{1,2})(?=$|[-_.:/@])(?:[-_.](\d{1,2})(?=$|[-_.:/@]))?/);
	const family = match?.[1];
	const major = Number(match?.[2] || 0);
	const minor = match?.[3] && match[3].length <= 2 ? Number(match[3]) : 0;
	const atLeast = (a, b) => major > a || major === a && minor >= b;
	const adaptive = Boolean(family && (major >= 5 || (family === "opus" || family === "sonnet") && atLeast(4, 6))) || /mythos-preview/i.test(model);
	return {
		adaptive,
		alwaysThinking: family === "fable" || family === "mythos" || family === "opus" && atLeast(5, 5) || /mythos-preview/i.test(model),
		betweenTools: family === "sonnet" && atLeast(5, 5),
		restrictedOff: family === "haiku" && atLeast(5, 5) || family === "opus" && atLeast(5, 0) || family === "sonnet" && atLeast(5, 5),
		xhigh: major >= 5 || family === "opus" && atLeast(4, 7) || /mythos-preview/i.test(model),
		effort: adaptive || family === "opus" && atLeast(4, 5)
	};
}
/** Build the actual SDK payload in one place, shared by tests and the adapter. */
function buildClaudeRequest(histories, tools, options) {
	const model = options.model || "claude-3-7-sonnet-20250219";
	const profile = modelProfile(model);
	const reasoning = options.enableReasoning || options.isThinkingModel;
	const explicitThinking = options.enableReasoning !== void 0 || options.isThinkingModel !== void 0;
	const override = options.claudeThinkingMode;
	const adaptive = override === "adaptive" || override !== "enabled" && profile.adaptive;
	let mode;
	if (override && override !== "auto") mode = override;
	else if (reasoning || profile.alwaysThinking) mode = adaptive ? "adaptive" : "enabled";
	else if (explicitThinking || !profile.adaptive) mode = profile.betweenTools ? "between_tools" : "disabled";
	const effort = options.claudeEffort || (options.reasoningEffort === "minimal" ? "low" : options.reasoningEffort);
	if (effort === "xhigh" && profile.adaptive && !profile.xhigh) throw new Error(`${model} 不支持 xhigh effort，请使用 low/medium/high/max`);
	if (profile.alwaysThinking && mode === "disabled") throw new Error(`${model} 不支持关闭 thinking，请使用 adaptive 和较低 effort`);
	if (profile.betweenTools && mode === "disabled") throw new Error(`${model} 请使用 between_tools 关闭前置 thinking，或使用 adaptive`);
	if (profile.restrictedOff && (mode === "disabled" || mode === "between_tools") && (effort === "xhigh" || effort === "max")) throw new Error(`${model} 在 ${effort} effort 下需要启用 adaptive thinking`);
	const maxTokens = options.maxToken ?? (reasoning || mode === "adaptive" || mode === void 0 && profile.adaptive ? 8192 : 1024);
	if (!Number.isInteger(maxTokens) || maxTokens < 1) throw new Error("maxToken 必须为正整数");
	let thinking;
	if (mode === "enabled") {
		const budget = options.reasoningBudgetTokens ?? 1024;
		if (!Number.isInteger(budget) || budget < 1024 || budget >= maxTokens) throw new Error("Claude 手动 thinking 的 reasoningBudgetTokens 必须至少为 1024，且小于 maxToken");
		thinking = {
			type: "enabled",
			budget_tokens: budget
		};
	} else if (mode === "adaptive") thinking = {
		type: "adaptive",
		display: "summarized"
	};
	else if (mode) thinking = { type: mode };
	const system = options.systemOverride ? [options.systemOverride] : [];
	const messages = [];
	const converter = getFromChaiteConverter("claude");
	for (const history of histories) {
		if (history.role === "system" || history.role === "developer") {
			for (const content of history.content) if (content.type === "text" && "text" in content && typeof content.text === "string" && content.text.trim()) system.push(content.text);
			continue;
		}
		const converted = converter(history);
		if (Array.isArray(converted.content) ? converted.content.length > 0 : converted.content.trim()) messages.push(converted);
	}
	if (messages.length === 0) throw new Error("Claude 请求没有可发送的消息");
	if (profile.adaptive && messages.at(-1)?.role === "assistant") throw new Error(`${model} 不支持 assistant prefill，请以 user 消息或工具结果结束请求`);
	let toolChoice;
	if (options.toolChoice?.type === "specified") {
		const name = options.toolChoice.tools?.[0];
		if (!name || !tools.some((tool) => tool.function.name === name)) throw new Error("指定的 Claude 工具必须在当前 tools 中存在");
		toolChoice = {
			type: "tool",
			name
		};
	} else if (options.toolChoice?.type === "any") {
		if (tools.length === 0) throw new Error("toolChoice=any 至少需要一个可用工具");
		toolChoice = { type: "any" };
	} else if (tools.length > 0 && options.toolChoice?.type) toolChoice = { type: options.toolChoice.type };
	if (mode === "enabled" && (toolChoice?.type === "any" || toolChoice?.type === "tool")) throw new Error("Claude 手动 thinking 不支持强制工具调用，请使用 toolChoice=auto 或关闭 thinking");
	return {
		model,
		max_tokens: maxTokens,
		messages,
		...system.length ? { system: system.join("\n\n") } : {},
		...tools.length ? { tools: tools.map(getFromChaiteToolConverter("claude")) } : {},
		...thinking ? { thinking } : {},
		...(profile.effort || adaptive) && effort ? { output_config: { effort } } : {},
		...!profile.adaptive && mode !== "adaptive" && mode !== "enabled" && options.temperature !== void 0 ? { temperature: options.temperature } : {},
		...toolChoice ? { tool_choice: toolChoice } : {}
	};
}

//#endregion
//#region src/adapters/impl/claude/ClaudeClient.ts
var ClaudeClient = class extends AbstractClient {
	constructor(options, context) {
		super(options, context);
		this.name = "claude";
	}
	async _sendMessage(histories, apiKey, options) {
		const debug = this.context.chaite.getGlobalConfig()?.getDebug();
		const request = buildClaudeRequest(histories, this.tools, options);
		const anthropic = new Anthropic({
			apiKey,
			baseURL: this.baseUrl,
			defaultHeaders: { "x-request-from": "node-chaite/" + VERSION }
		});
		if (debug) this.logger.debug(`Claude request: ${JSON.stringify(request)}`);
		const result = await anthropic.messages.create(request);
		if (debug) this.logger.debug(`claude response: ${JSON.stringify(result)}`);
		const id = crypto$1.randomUUID();
		const iMessage = getIntoChaiteConverter("claude")(result);
		const rspToSave = {
			id,
			parentId: options.parentMessageId,
			role: "assistant",
			content: iMessage.content,
			toolCalls: iMessage.toolCalls
		};
		const usage = {
			promptTokens: result.usage.input_tokens,
			completionTokens: result.usage.output_tokens,
			totalTokens: result.usage.input_tokens + result.usage.output_tokens,
			cachedTokens: (result.usage.cache_read_input_tokens || 0) + (result.usage.cache_creation_input_tokens || 0),
			reasoningTokens: result.usage.output_tokens_details?.thinking_tokens ?? 0
		};
		return {
			...rspToSave,
			usage
		};
	}
};

//#endregion
//#region src/adapters/impl/gemini/converter.ts
function imagePart(image) {
	if (/^(?:https?:\/\/|gs:\/\/)/i.test(image.image)) return { fileData: {
		fileUri: image.image,
		mimeType: image.mimeType || "image/jpeg"
	} };
	return { inlineData: parseInlineImage(image.image, image.mimeType) };
}
registerFromChaiteConverter("gemini", (source) => {
	switch (source.role) {
		case "assistant": {
			const msg = source;
			const parts = [];
			const snapshot = msg.content.find((part) => part.type === "provider_context" && part.provider === "gemini" && Array.isArray(part.data.parts));
			const emitted = /* @__PURE__ */ new Set();
			const appendCall = (call, original = {}) => {
				const functionCall = {
					...original.functionCall,
					name: call.function.name,
					args: parseToolArguments(call.function.arguments, call.function.name),
					...call.providerCallId !== null ? { id: call.providerCallId || call.id } : {}
				};
				if (call.providerCallId === null) delete functionCall.id;
				parts.push({
					...original,
					functionCall,
					...call.thoughtSignature ? { thoughtSignature: call.thoughtSignature } : {}
				});
				emitted.add(call.id);
			};
			if (snapshot) {
				const texts = msg.content.filter((part) => part.type === "text");
				const images = msg.content.filter((part) => part.type === "image");
				const ids = snapshot.data.functionCallIds || {};
				let textIndex = 0;
				let imageIndex = 0;
				snapshot.data.parts.forEach((part, index) => {
					if (part.functionCall) {
						const call = msg.toolCalls?.find((call$1) => call$1.id === (ids[index] || part.functionCall?.id));
						if (call) appendCall(call, part);
					} else if (part.text !== void 0 && !part.thought) {
						const text = texts[textIndex++];
						if (text) parts.push({
							...part,
							text: text.text
						});
					} else if (part.inlineData?.data) {
						const image = images[imageIndex++];
						if (image) parts.push({
							...part,
							...imagePart(image)
						});
					} else parts.push(part);
				});
				for (; textIndex < texts.length; textIndex++) parts.push({ text: texts[textIndex].text });
				for (; imageIndex < images.length; imageIndex++) parts.push(imagePart(images[imageIndex]));
			} else for (const part of msg.content) if (part.type === "text" || part.type === "reasoning" && part.thoughtSignature) parts.push({
				text: part.text,
				...part.type === "reasoning" ? { thought: true } : {},
				...part.thoughtSignature ? { thoughtSignature: part.thoughtSignature } : {}
			});
			else if (part.type === "image") parts.push({
				...imagePart(part),
				...part.thoughtSignature ? { thoughtSignature: part.thoughtSignature } : {}
			});
			else if (part.type === "provider_context" && part.provider === "gemini") parts.push(part.data);
			for (const call of msg.toolCalls || []) if (!emitted.has(call.id)) appendCall(call);
			return {
				role: "model",
				parts
			};
		}
		case "user": {
			const parts = [];
			for (const part of source.content) if (part.type === "text" && part.text.trim()) parts.push({ text: part.text });
			else if (part.type === "image" && part.image) parts.push(imagePart(part));
			else if (part.type === "audio" && part.data) parts.push({ inlineData: {
				data: part.data,
				mimeType: part.format === "wav" ? "audio/wav" : "audio/mpeg"
			} });
			return {
				role: "user",
				parts
			};
		}
		case "tool": return {
			role: "user",
			parts: source.content.map((result) => {
				if (!result.name) throw new Error("Gemini 工具结果缺少 name");
				return { functionResponse: {
					...result.providerCallId !== null && (result.providerCallId || result.tool_call_id) ? { id: result.providerCallId || result.tool_call_id } : {},
					name: result.name,
					response: {
						name: result.name,
						content: result.content
					}
				} };
			})
		};
		default: throw new Error(`Gemini 消息转换不支持 role=${source.role}`);
	}
});
registerIntoChaiteConverter("gemini", (msg) => {
	const content = [];
	const toolCalls = [];
	const parts = msg.candidates?.[0]?.content?.parts || [];
	const ids = {};
	parts.forEach((part, index) => {
		if (part.text !== void 0) content.push({
			type: part.thought ? "reasoning" : "text",
			text: part.text,
			thoughtSignature: part.thoughtSignature
		});
		if (part.inlineData?.data) content.push({
			type: "image",
			image: part.inlineData.data,
			mimeType: part.inlineData.mimeType,
			thoughtSignature: part.thoughtSignature
		});
		if (part.functionCall) {
			const id = part.functionCall.id || randomUUID();
			ids[index] = id;
			toolCalls.push({
				id,
				type: "function",
				providerCallId: part.functionCall.id || null,
				function: {
					name: part.functionCall.name || "",
					arguments: parseToolArguments(part.functionCall.args, part.functionCall.name)
				},
				thoughtSignature: part.thoughtSignature
			});
		}
	});
	if (parts.length) content.push({
		type: "provider_context",
		provider: "gemini",
		data: {
			parts,
			functionCallIds: ids
		}
	});
	return {
		role: "assistant",
		content,
		toolCalls: toolCalls.length ? toolCalls : void 0
	};
});
registerFromChaiteToolConverter("gemini", (tool) => ({
	name: tool.function.name,
	description: tool.function.description,
	parametersJsonSchema: tool.function.parameters
}));

//#endregion
//#region src/adapters/impl/gemini/tooling.ts
function isGemini3Model(model) {
	return /(?:^|\/)gemini-3(?:[.-]|$)/i.test(model);
}
function buildGeminiTooling(functionDeclarations, builtinToolNames, toolChoice, model) {
	if (toolChoice?.type === "none") return {
		suppressedBuiltinTools: false,
		hasEffectiveBuiltinTools: false
	};
	if (toolChoice?.type === "specified" && (!toolChoice.tools?.length || toolChoice.tools.some((name) => !functionDeclarations.some((tool) => tool.name === name)))) throw new Error("指定的 Gemini 工具必须在当前 functionDeclarations 中存在");
	if (toolChoice?.type === "any" && functionDeclarations.length === 0) throw new Error("toolChoice=any 至少需要一个可用函数工具");
	const functionTools = functionDeclarations.length > 0 ? [{ functionDeclarations }] : [];
	const builtinTools = [];
	for (const builtinTool of builtinToolNames) switch (builtinTool) {
		case "googleSearch":
			builtinTools.push({ googleSearch: {} });
			break;
		case "googleMaps":
			builtinTools.push({ googleMaps: {} });
			break;
		case "codeExecution":
			builtinTools.push({ codeExecution: {} });
			break;
		case "urlContext":
			builtinTools.push({ urlContext: {} });
			break;
	}
	const hasToolCombination = functionTools.length > 0 && builtinTools.length > 0;
	const supportsToolCombination = isGemini3Model(model) || /(?:^|\/)gemini-4(?:[.-]|$)/i.test(model);
	const suppressedBuiltinTools = hasToolCombination && !supportsToolCombination;
	const effectiveBuiltinTools = suppressedBuiltinTools ? [] : builtinTools;
	const tools = functionTools.length > 0 || effectiveBuiltinTools.length > 0 ? [...functionTools, ...effectiveBuiltinTools] : void 0;
	const includeServerSideToolInvocations = supportsToolCombination && effectiveBuiltinTools.length > 0;
	const modeMap = {
		"none": FunctionCallingConfigMode.NONE,
		"any": FunctionCallingConfigMode.ANY,
		"auto": includeServerSideToolInvocations ? FunctionCallingConfigMode.VALIDATED : FunctionCallingConfigMode.AUTO,
		"specified": FunctionCallingConfigMode.ANY
	};
	const functionCallingConfig = functionDeclarations.length > 0 ? {
		mode: modeMap[toolChoice?.type || "auto"],
		allowedFunctionNames: toolChoice?.type === "specified" ? toolChoice.tools : void 0
	} : void 0;
	return {
		tools,
		toolConfig: functionCallingConfig || includeServerSideToolInvocations ? {
			...functionCallingConfig ? { functionCallingConfig } : {},
			...includeServerSideToolInvocations ? { includeServerSideToolInvocations: true } : {}
		} : void 0,
		suppressedBuiltinTools,
		hasEffectiveBuiltinTools: effectiveBuiltinTools.length > 0
	};
}

//#endregion
//#region src/adapters/impl/gemini/request.ts
function geminiApiVersion(baseUrl, builtinTools = false) {
	const url = baseUrl.replace(/\/+$/, "");
	if (/\/v1(?:alpha|beta)?$/i.test(url)) return "";
	if (builtinTools && url && !/:\/\/(?:generativelanguage|[a-z0-9-]+-aiplatform)\.googleapis\.com(?:\/|$)/i.test(url)) return "v1";
}
function buildGeminiThinking(model, options) {
	const match = /gemini-(\d+)(?:[.-](\d+))?/i.exec(model);
	const major = Number(match?.[1] || 0);
	const minor = Number(match?.[2] || 0);
	const reasoning = options.enableReasoning || options.isThinkingModel;
	if (major >= 3 || !match && options.geminiThinkingLevel) {
		const onlyMinimalHigh = /flash-lite-image/i.test(model);
		const oldPro = major === 3 && minor === 0 && /pro/i.test(model);
		const noMinimal = major >= 4 || major === 3 && minor >= 7 && !/lite/i.test(model) || /pro/i.test(model);
		const allowed = onlyMinimalHigh ? ["minimal", "high"] : oldPro ? ["low", "high"] : noMinimal ? [
			"low",
			"medium",
			"high"
		] : [
			"minimal",
			"low",
			"medium",
			"high"
		];
		let level = options.geminiThinkingLevel || (reasoning ? options.reasoningEffort : options.enableReasoning === false ? allowed[0] : void 0);
		if (!level && major >= 4) level = "medium";
		if (level && !allowed.includes(level)) {
			if (options.geminiThinkingLevel) throw new Error(`${model} 不支持 thinkingLevel=${level}，可用值：${allowed.join("/")}`);
			level = level === "minimal" || level === "low" ? allowed[0] : "high";
		}
		return level || reasoning ? {
			...level ? { thinkingLevel: level.toUpperCase() } : {},
			includeThoughts: Boolean(reasoning)
		} : void 0;
	}
	if (options.geminiThinkingLevel) throw new Error(`${model} 不支持 thinkingLevel，请使用 reasoningBudgetTokens`);
	if (major && major < 2 || major === 2 && minor < 5) return void 0;
	if (!reasoning && options.enableReasoning !== false) return void 0;
	const pro = /pro/i.test(model);
	const lite = /lite/i.test(model);
	const budget = reasoning ? options.reasoningBudgetTokens ?? -1 : pro ? 128 : 0;
	const minimum = pro ? 128 : lite ? 512 : 0;
	const maximum = pro ? 32768 : 24576;
	if (!Number.isInteger(budget) || budget !== -1 && budget !== 0 && (budget < minimum || budget > maximum) || pro && budget === 0) throw new Error(`${model} 的 thinkingBudget 无效，请使用 -1（动态）或模型支持的预算范围`);
	return {
		includeThoughts: Boolean(reasoning),
		thinkingBudget: budget
	};
}
/** Remote public images must be downloaded, not passed as base64 strings. */
async function prepareImages(message) {
	if (!message.content.some((part) => part.type === "image" && /^https?:\/\//i.test(part.image))) return message;
	const content = [];
	for (const part of message.content) if (part.type === "image" && /^https?:\/\//i.test(part.image) && !/^https:\/\/generativelanguage\.googleapis\.com\/.*files\//i.test(part.image)) {
		const response = await fetch(part.image, { signal: AbortSignal.timeout(3e4) });
		if (!response.ok) throw new Error(`获取 Gemini 图片失败：${response.status}`);
		const parsed = parseInlineImage(Buffer.from(await response.arrayBuffer()).toString("base64"), response.headers.get("content-type") || part.mimeType);
		content.push({
			...part,
			image: parsed.data,
			mimeType: parsed.mimeType
		});
	} else content.push(part);
	return {
		...message,
		content
	};
}
async function buildGeminiRequest(histories, tools, options) {
	const model = options.model || "gemini-2.0-flash-001";
	const converter = getFromChaiteConverter("gemini");
	const contents = [];
	const system = options.systemOverride ? [options.systemOverride] : [];
	for (const history of histories) if (history.role === "system" || history.role === "developer") system.push(...history.content.filter((part) => part.type === "text").map((part) => part.text));
	else {
		const converted = converter(await prepareImages(history));
		if (converted.parts?.length) contents.push(converted);
	}
	if (!contents.length) throw new Error("Gemini 请求没有可发送的消息");
	const tooling = buildGeminiTooling(tools.map(getFromChaiteToolConverter("gemini")), options.geminiBuiltinTools || [], options.toolChoice, model);
	return {
		request: {
			model,
			contents,
			config: {
				temperature: options.temperature,
				maxOutputTokens: options.maxToken,
				thinkingConfig: buildGeminiThinking(model, options),
				tools: tooling.tools,
				...tooling.toolConfig ? { toolConfig: tooling.toolConfig } : {},
				responseModalities: options.responseModalities,
				safetySettings: options.safetySettings?.map((setting) => {
					const copy = { ...setting };
					delete copy.method;
					return copy;
				}),
				...system.length ? { systemInstruction: system.join("\n\n") } : {}
			}
		},
		...tooling
	};
}

//#endregion
//#region src/adapters/impl/gemini/GeminiClient.ts
const DEFAULT_TOOL_CALL_LIMIT = {
	maxConsecutiveCalls: 8,
	maxConsecutiveIdenticalCalls: 2
};
var GeminiClient = class extends AbstractClient {
	constructor(options, context) {
		super(options, context);
		this.name = "gemini";
		const providedLimit = options?.toolCallLimit;
		const effectiveLimit = {
			...DEFAULT_TOOL_CALL_LIMIT,
			...providedLimit || {}
		};
		this.setToolCallLimitConfig(effectiveLimit);
	}
	async _sendMessage(histories, apiKey, options) {
		const debug = this.context.chaite.getGlobalConfig()?.getDebug();
		const { request: req, suppressedBuiltinTools, hasEffectiveBuiltinTools } = await buildGeminiRequest(histories, this.tools, options);
		const model = req.model;
		if (suppressedBuiltinTools) this.logger.warn(`[GeminiClient] Gemini built-in tools were not combined with function tools for model "${model}"; tool combination requires Gemini 3/4. Existing function tools remain enabled.`);
		const apiVersion = geminiApiVersion(this.baseUrl, hasEffectiveBuiltinTools);
		const ai = new GoogleGenAI({
			apiKey,
			httpOptions: {
				baseUrl: this.baseUrl || void 0,
				headers: { "x-request-from": "node-chaite/" + VERSION },
				...apiVersion !== void 0 ? { apiVersion } : {}
			}
		});
		if (debug) this.logger.debug(`gemini request: ${JSON.stringify(req)}`);
		const result = await ai.models.generateContent(req);
		if (debug) this.logger.info(`gemini response: ${JSON.stringify(result)}`);
		const id = crypto$1.randomUUID();
		const iMessage = getIntoChaiteConverter("gemini")(result);
		const rspToSave = {
			id,
			parentId: options.parentMessageId,
			role: "assistant",
			content: iMessage.content,
			toolCalls: iMessage.toolCalls
		};
		const usage = {
			promptTokens: result.usageMetadata?.promptTokenCount,
			completionTokens: result.usageMetadata?.candidatesTokenCount,
			totalTokens: result.usageMetadata?.totalTokenCount,
			cachedTokens: result.usageMetadata?.cachedContentTokenCount,
			reasoningTokens: result.usageMetadata?.thoughtsTokenCount
		};
		return {
			...rspToSave,
			usage
		};
	}
	async getEmbedding(text, options) {
		return asyncLocalStorage.run(this.context, async () => {
			const apiKey = await getKey(this.apiKey, this.multipleKeyStrategy);
			const model = options.model || "text-embedding-004";
			const ai = new GoogleGenAI({
				apiKey,
				httpOptions: {
					baseUrl: this.baseUrl || void 0,
					...geminiApiVersion(this.baseUrl) !== void 0 ? { apiVersion: geminiApiVersion(this.baseUrl) } : {},
					headers: { "x-request-from": "node-chaite/" + VERSION }
				}
			});
			function textToRequest(_text) {
				return {
					role: "user",
					parts: [{ text: _text }]
				};
			}
			if (!Array.isArray(text)) text = [text];
			return { embeddings: (await ai.models.embedContent({
				model,
				contents: text.map(textToRequest)
			})).embeddings?.map((em) => em.values) };
		});
	}
};

//#endregion
//#region src/adapters/create.ts
function createClient(name, options, context) {
	switch (name) {
		case "openai": return new OpenAIClient(options, context);
		case "claude": return new ClaudeClient(options, context);
		case "gemini": return new GeminiClient(options, context);
	}
}

//#endregion
//#region src/controllers/auth.ts
var import_express$13 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$12 = import_express$13.Router();
router$12.post("/login", async (req, res) => {
	const body = req.body;
	if (Chaite.getInstance().getFrontendAuthHandler()?.validateToken(body.token)) {
		if (!Chaite.getInstance().getGlobalConfig()) Chaite.getInstance().setGlobalConfig(new GlobalConfig());
		const config = Chaite.getInstance().getGlobalConfig();
		const key = config.getAuthKey() || Chaite.getInstance().getFrontendAuthHandler().generateToken(0, true);
		Chaite.getInstance().getLogger().info("Login success, generating token" + key);
		config.setAuthKey(key);
		const token = FrontEndAuthHandler.generateJWT(key);
		res.status(200).json(ChaiteResponse.ok({
			token,
			expiresIn: 10080 * 60
		}));
	} else res.status(401).json(ChaiteResponse.fail(null, "Invalid token"));
});
var auth_default = router$12;

//#endregion
//#region src/controllers/channels.ts
var import_express$12 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$11 = import_express$12.Router();
function paginate$7(items, req) {
	const page = Math.max(1, parseInt(req.query["page"]) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(req.query["pageSize"]) || 20));
	return {
		items: items.slice((page - 1) * pageSize, page * pageSize),
		total: items.length,
		page,
		pageSize
	};
}
async function wrap$6(res, fn) {
	try {
		const data = await fn();
		if (!res.headersSent) res.status(200).json(ChaiteResponse.ok(data));
	} catch (e) {
		if (!res.headersSent) {
			Chaite.getInstance().getLogger().error(e);
			res.status(500).json(ChaiteResponse.fail(null, e instanceof Error ? e.message : "Unknown error"));
		}
	}
}
/** GET /api/channels/list?name=&type=&status=&model=&page=1&pageSize=20 */
router$11.get("/list", (req, res) => {
	wrap$6(res, async () => {
		let items = await Chaite.getInstance().getChannelsManager().listInstances();
		const { name, type, status, model } = req.query;
		if (name) items = items.filter((c) => c.name.includes(name));
		if (type) items = items.filter((c) => c.adapterType === type);
		if (status) items = items.filter((c) => c.status === status);
		if (model) items = items.filter((c) => c.models.some((m) => m.name.includes(model)));
		return paginate$7(items, req);
	});
});
/** GET /api/channels/models — unique configured models with their channel counts */
router$11.get("/models", (req, res) => {
	wrap$6(res, async () => {
		const channels = await Chaite.getInstance().getChannelsManager().listInstances();
		const counts = /* @__PURE__ */ new Map();
		for (const channel of channels) for (const model of channel.models) {
			const name = model.name?.trim();
			if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
		}
		return [...counts.entries()].map(([name, channelCount]) => ({
			name,
			channelCount
		})).sort((left, right) => left.name.localeCompare(right.name));
	});
});
/** GET /api/channels/vision-models — enabled channels and models that support vision */
router$11.get("/vision-models", (req, res) => {
	wrap$6(res, async () => {
		return (await Chaite.getInstance().getChannelsManager().listInstances()).filter((channel) => channel.status === "enabled").map((channel) => ({
			id: channel.id,
			name: channel.name,
			models: channel.models.filter((model) => model.features?.includes("visual")).map((model) => ({
				name: model.name,
				features: model.features
			}))
		})).filter((channel) => channel.models.length > 0);
	});
});
/** POST /api/channels — create */
router$11.post("/", (req, res) => {
	wrap$6(res, async () => {
		const id = await Chaite.getInstance().getChannelsManager().addInstance(req.body);
		return {
			...req.body,
			id
		};
	});
});
/** PUT /api/channels/:id — full update */
router$11.put("/:id", (req, res) => {
	wrap$6(res, async () => {
		const mgr = Chaite.getInstance().getChannelsManager();
		if (!await mgr.getInstance(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Channel not found"));
			return null;
		}
		const body = {
			...req.body,
			id: req.params.id
		};
		const id = await mgr.upsertInstance(body);
		return {
			...body,
			id
		};
	});
});
/** GET /api/channels/:id */
router$11.get("/:id", (req, res) => {
	wrap$6(res, async () => {
		const channel = await Chaite.getInstance().getChannelsManager().getInstance(req.params.id);
		if (!channel) {
			res.status(404).json(ChaiteResponse.fail(null, "Channel not found"));
			return null;
		}
		return channel;
	});
});
/** DELETE /api/channels/:id */
router$11.delete("/:id", (req, res) => {
	wrap$6(res, async () => {
		const mgr = Chaite.getInstance().getChannelsManager();
		if (!await mgr.getInstance(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Channel not found"));
			return null;
		}
		await mgr.deleteInstance(req.params.id);
		return { deleted: true };
	});
});
router$11.post("/upload", (req, res) => {
	wrap$6(res, () => Chaite.getInstance().getChannelsManager().shareToCloud(req.body.id));
});
router$11.post("/download", (req, res) => {
	wrap$6(res, async () => {
		const manager = Chaite.getInstance().getChannelsManager();
		const channel = await manager.getFromCloud(req.body.id);
		if (!channel) {
			res.status(404).json(ChaiteResponse.fail(null, "Channel not found in cloud"));
			return null;
		}
		channel.cloudId = channel.id;
		const existing = await manager.getInstanceByCloudId(channel.cloudId);
		if (existing.length > 0) {
			if (existing[0].toString() === channel.toString()) {
				res.status(400).json(ChaiteResponse.fail(null, "渠道已是最新版本"));
				return null;
			}
			channel.id = existing[0].id;
		} else channel.id = "";
		const id = await manager.upsertInstance(channel);
		return {
			...channel,
			id
		};
	});
});
router$11.post("/list-cloud", (req, res) => {
	wrap$6(res, () => Chaite.getInstance().getChannelsManager().listFromCloud(req.body.filter || {}, req.body.query, req.body.options || {}));
});
/** POST /api/channels/test — test channel connectivity */
router$11.post("/test", (req, res) => {
	wrap$6(res, async () => {
		const { id, model } = req.body;
		const channel = await Chaite.getInstance().getChannelsManager().getInstance(id);
		if (!channel) {
			res.status(404).json(ChaiteResponse.fail(null, "Channel not found"));
			return null;
		}
		const testModel = model || channel.models[0]?.name;
		if (!testModel) {
			res.status(400).json(ChaiteResponse.fail(null, "No model specified and channel has no models"));
			return null;
		}
		const context = new ChaiteContext(Chaite.getInstance().getLogger());
		context.chaite = Chaite.getInstance();
		context.channelId = channel.id;
		context.channelName = channel.name;
		const client = createClient(channel.adapterType, channel.options, context);
		const startTime = Date.now();
		try {
			const result = await client.sendMessage({
				role: "user",
				content: [{
					type: "text",
					text: "Hi! Reply with exactly: OK"
				}]
			}, {
				model: testModel,
				maxToken: 10,
				temperature: 0,
				stream: false
			});
			return {
				success: true,
				model: testModel,
				elapsed: Date.now() - startTime,
				response: (result.contents ? result.contents.map((c) => c.text || "").join("") : "").trim().substring(0, 200),
				usage: result.usage
			};
		} catch (e) {
			return {
				success: false,
				model: testModel,
				elapsed: Date.now() - startTime,
				error: e instanceof Error ? e.message : "Unknown error"
			};
		}
	});
});
/** POST /api/channels/auto-features — auto-detect channel features */
router$11.post("/auto-features", (req, res) => {
	wrap$6(res, async () => {
		const { id, model } = req.body;
		const channel = await Chaite.getInstance().getChannelsManager().getInstance(id);
		if (!channel) {
			res.status(404).json(ChaiteResponse.fail(null, "Channel not found"));
			return null;
		}
		const testModel = model || channel.models[0]?.name;
		if (!testModel) {
			res.status(400).json(ChaiteResponse.fail(null, "No model specified"));
			return null;
		}
		const context = new ChaiteContext(Chaite.getInstance().getLogger());
		context.chaite = Chaite.getInstance();
		const client = createClient(channel.adapterType, channel.options, context);
		const results = {};
		try {
			await client.sendMessage({
				role: "user",
				content: [{
					type: "text",
					text: "Say just HELLO"
				}]
			}, {
				model: testModel,
				maxToken: 10,
				temperature: 0,
				stream: false
			});
			results.chat = {
				supported: true,
				detail: "OK"
			};
		} catch (e) {
			results.chat = {
				supported: false,
				detail: e?.message || "failed"
			};
		}
		try {
			await client.sendMessage({
				role: "user",
				content: [{
					type: "text",
					text: "Say exactly one word describing this image"
				}, {
					type: "image",
					image: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
					mimeType: "image/png"
				}]
			}, {
				model: testModel,
				maxToken: 20,
				temperature: 0,
				stream: false
			});
			results.visual = {
				supported: true,
				detail: "OK"
			};
		} catch (e) {
			results.visual = {
				supported: false,
				detail: e?.message || "failed"
			};
		}
		try {
			await client.getEmbedding("test", { model: testModel });
			results.embedding = {
				supported: true,
				detail: "OK"
			};
		} catch (e) {
			results.embedding = {
				supported: false,
				detail: e?.message || "failed"
			};
		}
		try {
			await createClient(channel.adapterType, {
				...channel.options,
				tools: [{
					name: "get_weather",
					type: "function",
					function: {
						name: "get_weather",
						description: "Get current weather for a city",
						parameters: {
							type: "object",
							properties: { location: {
								type: "string",
								description: "City name"
							} },
							required: ["location"]
						}
					},
					run: async () => "ok"
				}]
			}, context).sendMessage({
				role: "user",
				content: [{
					type: "text",
					text: "What is the weather in Beijing? Use the get_weather function to check."
				}]
			}, {
				model: testModel,
				maxToken: 500,
				temperature: 0,
				stream: false,
				toolChoice: { type: "any" }
			});
			results.tool = {
				supported: true,
				detail: "OK"
			};
		} catch (e) {
			results.tool = {
				supported: false,
				detail: e?.message || "failed"
			};
		}
		return {
			model: testModel,
			features: results
		};
	});
});
var channels_default = router$11;

//#endregion
//#region src/controllers/tools.ts
var import_express$11 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$10 = import_express$11.Router();
function paginate$6(items, req) {
	const page = Math.max(1, parseInt(req.query["page"]) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(req.query["pageSize"]) || 20));
	return {
		items: items.slice((page - 1) * pageSize, page * pageSize),
		total: items.length,
		page,
		pageSize
	};
}
async function wrap$5(res, fn) {
	try {
		const data = await fn();
		if (!res.headersSent) res.status(200).json(ChaiteResponse.ok(data));
	} catch (e) {
		if (!res.headersSent) {
			Chaite.getInstance().getLogger().error(e);
			res.status(500).json(ChaiteResponse.fail(null, e instanceof Error ? e.message : "Unknown error"));
		}
	}
}
/** GET /api/tools/list?name=xxx&page=1&pageSize=20 */
router$10.get("/list", (req, res) => {
	wrap$5(res, async () => {
		let items = await Chaite.getInstance().getToolsManager().listInstances();
		const name = req.query["name"];
		if (name) items = items.filter((t) => t.name.includes(name));
		return paginate$6(items, req);
	});
});
/** GET /api/tools/:id/test-schema — schema from the actually loaded tool instance. */
router$10.get("/:id/test-schema", (req, res) => {
	wrap$5(res, async () => {
		const mgr = Chaite.getInstance().getToolsManager();
		const dto = await mgr.getInstanceT(req.params.id);
		if (!dto) throw new Error("Tool not found");
		const instanceName = extractClassName(dto.code || "") || dto.name;
		const tool = instanceName ? await mgr.getInstance(instanceName) : void 0;
		if (!tool) throw new Error(`工具“${dto.name}”尚未被运行时加载，请保存后稍候再试`);
		return {
			name: tool.function.name,
			description: tool.function.description,
			parameters: tool.function.parameters
		};
	});
});
/** POST /api/tools/:id/test — execute through the live Chaite/plugin runtime. */
router$10.post("/:id/test", (req, res) => {
	wrap$5(res, async () => {
		const chaite = Chaite.getInstance();
		const mgr = chaite.getToolsManager();
		const dto = await mgr.getInstanceT(req.params.id);
		if (!dto) throw new Error("Tool not found");
		const instanceName = extractClassName(dto.code || "") || dto.name;
		const tool = instanceName ? await mgr.getInstance(instanceName) : void 0;
		if (!tool) throw new Error(`工具“${dto.name}”尚未被运行时加载`);
		const context = new ChaiteContext(chaite.getLogger());
		context.setChaite(chaite);
		context.setEvent({
			sender: {
				user_id: req.body.userId || "console-test",
				nickname: "Console Test"
			},
			group: req.body.groupId ? { group_id: req.body.groupId } : void 0,
			raw_message: "[管理面板工具测试]"
		});
		const startedAt = Date.now();
		const result = await asyncLocalStorage.run(context, () => tool.run(req.body.args || {}, context));
		return {
			result: typeof result === "string" ? result : JSON.stringify(result),
			durationMs: Date.now() - startedAt
		};
	});
});
/** POST /api/tools — create (no id) or update (with id in body) */
router$10.post("/", async (req, res) => {
	wrap$5(res, async () => {
		const body = req.body;
		const mgr = Chaite.getInstance().getToolsManager();
		if (body.id) {
			const old = await mgr.getInstanceT(body.id);
			if (!old) {
				res.status(404).json(ChaiteResponse.fail(null, "Tool not found"));
				return null;
			}
			if (old.name !== body.name) await mgr.renameFile(body.id, old.name, body.name);
		}
		body.id = await mgr.addInstance(body);
		return body;
	});
});
/** PUT /api/tools/:id — full update */
router$10.put("/:id", async (req, res) => {
	wrap$5(res, async () => {
		const mgr = Chaite.getInstance().getToolsManager();
		const old = await mgr.getInstanceT(req.params.id);
		if (!old) {
			res.status(404).json(ChaiteResponse.fail(null, "Tool not found"));
			return null;
		}
		const body = Object.assign(req.body, { id: req.params.id });
		if (old.name !== body.name) await mgr.renameFile(req.params.id, old.name, body.name);
		const id = await mgr.addInstance(body);
		return {
			...body,
			id
		};
	});
});
/** GET /api/tools/:id */
router$10.get("/:id", (req, res) => {
	wrap$5(res, async () => {
		const tool = await Chaite.getInstance().getToolsManager().getInstanceT(req.params.id);
		if (!tool) {
			res.status(404).json(ChaiteResponse.fail(null, "Tool not found"));
			return null;
		}
		return tool;
	});
});
/** DELETE /api/tools/:id */
router$10.delete("/:id", (req, res) => {
	wrap$5(res, async () => {
		const mgr = Chaite.getInstance().getToolsManager();
		if (!await mgr.getInstanceT(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Tool not found"));
			return null;
		}
		await mgr.deleteInstance(req.params.id);
		return { deleted: true };
	});
});
router$10.post("/upload", (req, res) => {
	wrap$5(res, () => Chaite.getInstance().getToolsManager().shareToCloud(req.body.id));
});
router$10.post("/download", async (req, res) => {
	wrap$5(res, async () => {
		const manager = Chaite.getInstance().getToolsManager();
		const tool = await manager.getFromCloud(req.body.id);
		if (!tool) {
			res.status(404).json(ChaiteResponse.fail(null, "Tool not found in cloud"));
			return null;
		}
		tool.cloudId = tool.id;
		const existing = await manager.getInstanceTByCloudId(tool.cloudId);
		if (existing.length > 0) {
			if (existing[0].code === tool.code) {
				res.status(400).json(ChaiteResponse.fail(null, "工具已是最新版本"));
				return null;
			}
			tool.id = existing[0].id;
		} else tool.id = "";
		const id = await manager.upsertInstanceT(tool);
		return {
			...tool,
			id
		};
	});
});
router$10.post("/list-cloud", (req, res) => {
	wrap$5(res, () => Chaite.getInstance().getToolsManager().listFromCloud(req.body.filter || {}, req.body.query, req.body.options || {}));
});
var tools_default = router$10;

//#endregion
//#region src/controllers/preset.ts
var import_express$10 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$9 = import_express$10.Router();
function paginate$5(items, req) {
	const page = Math.max(1, parseInt(req.query["page"]) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(req.query["pageSize"]) || 20));
	return {
		items: items.slice((page - 1) * pageSize, page * pageSize),
		total: items.length,
		page,
		pageSize
	};
}
async function wrap$4(res, fn) {
	try {
		const data = await fn();
		if (!res.headersSent) res.status(200).json(ChaiteResponse.ok(data));
	} catch (e) {
		if (!res.headersSent) {
			Chaite.getInstance().getLogger().error(e);
			res.status(500).json(ChaiteResponse.fail(null, e instanceof Error ? e.message : "Unknown error"));
		}
	}
}
/** GET /api/preset/list?name=xxx&page=1&pageSize=20 */
router$9.get("/list", (req, res) => {
	wrap$4(res, async () => {
		let items = await Chaite.getInstance().getChatPresetManager().listInstances();
		const name = req.query["name"];
		const prompt = req.query["prompt"];
		if (name) items = items.filter((p) => p.name.includes(name));
		if (prompt) items = items.filter((p) => (p.sendMessageOption.systemOverride || "").includes(prompt));
		return paginate$5(items, req);
	});
});
/** POST /api/preset — create */
router$9.post("/", (req, res) => {
	wrap$4(res, async () => {
		const id = await Chaite.getInstance().getChatPresetManager().addInstance(req.body);
		return {
			...req.body,
			id
		};
	});
});
/** PUT /api/preset/:id — full update */
router$9.put("/:id", (req, res) => {
	wrap$4(res, async () => {
		const mgr = Chaite.getInstance().getChatPresetManager();
		if (!await mgr.getInstance(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Preset not found"));
			return null;
		}
		const body = {
			...req.body,
			id: req.params.id
		};
		const id = await mgr.upsertInstance(body);
		return {
			...body,
			id
		};
	});
});
/** GET /api/preset/:id */
router$9.get("/:id", (req, res) => {
	wrap$4(res, async () => {
		const preset = await Chaite.getInstance().getChatPresetManager().getInstance(req.params.id);
		if (!preset) {
			res.status(404).json(ChaiteResponse.fail(null, "Preset not found"));
			return null;
		}
		return preset;
	});
});
/** DELETE /api/preset/:id */
router$9.delete("/:id", (req, res) => {
	wrap$4(res, async () => {
		const mgr = Chaite.getInstance().getChatPresetManager();
		if (!await mgr.getInstance(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Preset not found"));
			return null;
		}
		await mgr.deleteInstance(req.params.id);
		return { deleted: true };
	});
});
router$9.post("/upload", (req, res) => {
	wrap$4(res, () => Chaite.getInstance().getChatPresetManager().shareToCloud(req.body.id));
});
router$9.post("/download", (req, res) => {
	wrap$4(res, async () => {
		const manager = Chaite.getInstance().getChatPresetManager();
		const preset = await manager.getFromCloud(req.body.id);
		if (!preset) {
			res.status(404).json(ChaiteResponse.fail(null, "Preset not found in cloud"));
			return null;
		}
		preset.cloudId = preset.id;
		const existing = await manager.getInstanceByCloudId(preset.cloudId);
		if (existing.length > 0) {
			if (existing[0].toString() === preset.toString()) {
				res.status(400).json(ChaiteResponse.fail(null, "预设已是最新版本"));
				return null;
			}
			preset.id = existing[0].id;
		} else preset.id = "";
		const id = await manager.upsertInstance(preset);
		return {
			...preset,
			id
		};
	});
});
router$9.post("/list-cloud", (req, res) => {
	wrap$4(res, () => Chaite.getInstance().getChatPresetManager().listFromCloud(req.body.filter || {}, req.body.query, req.body.options || {}));
});
var preset_default = router$9;

//#endregion
//#region src/controllers/state.ts
var import_express$9 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$8 = import_express$9.Router();
function paginate$4(items, req) {
	const page = Math.max(1, parseInt(req.query["page"]) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(req.query["pageSize"]) || 20));
	return {
		items: items.slice((page - 1) * pageSize, page * pageSize),
		total: items.length,
		page,
		pageSize
	};
}
async function wrap$3(res, fn) {
	try {
		const data = await fn();
		if (!res.headersSent) res.status(200).json(ChaiteResponse.ok(data));
	} catch (e) {
		if (!res.headersSent) {
			Chaite.getInstance().getLogger().error(e);
			res.status(500).json(ChaiteResponse.fail(null, e instanceof Error ? e.message : "Unknown error"));
		}
	}
}
/** GET /api/state/list?page=1&pageSize=20 */
router$8.get("/list", (req, res) => {
	wrap$3(res, async () => {
		return paginate$4(await Chaite.getInstance().getUserStateStorage().listItems(), req);
	});
});
/** GET /api/state/:userId */
router$8.get("/:userId", (req, res) => {
	wrap$3(res, async () => {
		const state = await Chaite.getInstance().getUserStateStorage().getItem(req.params.userId);
		if (!state) {
			res.status(404).json(ChaiteResponse.fail(null, "User state not found"));
			return null;
		}
		return state;
	});
});
/** DELETE /api/state/:userId */
router$8.delete("/:userId", (req, res) => {
	wrap$3(res, async () => {
		await Chaite.getInstance().getUserStateStorage().removeItem(req.params.userId);
		return { deleted: true };
	});
});
/**
* GET /api/state/history/:conversationId?messageId=xxx
* Fixed: req.params.messageId was undefined (param not in route).
* messageId is now an optional query parameter.
*/
router$8.get("/history/:conversationId", (req, res) => {
	wrap$3(res, async () => {
		const messageId = req.query["messageId"];
		return await Chaite.getInstance().getHistoryManager().getHistory(messageId, req.params.conversationId);
	});
});
var state_default = router$8;

//#endregion
//#region src/controllers/config.ts
var import_express$8 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$7 = import_express$8.Router();
router$7.get("/", async (req, res) => {
	const config = await Chaite.getInstance().getCustomConfig();
	res.status(200).json(ChaiteResponse.ok(config));
});
router$7.post("/", async (req, res) => {
	const chaite = Chaite.getInstance();
	try {
		await chaite.onUpdateCustomConfig(req.body);
		res.status(200).json(ChaiteResponse.ok(req.body));
	} catch (e) {
		chaite.getLogger().error(e);
		if (e instanceof Error) res.status(500).json(ChaiteResponse.fail(null, e.message));
		else res.status(500).json(ChaiteResponse.fail(null, "Unknown error"));
	}
});
var config_default = router$7;

//#endregion
//#region src/controllers/processors.ts
var import_express$7 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$6 = import_express$7.Router();
function paginate$3(items, req) {
	const page = Math.max(1, parseInt(req.query["page"]) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(req.query["pageSize"]) || 20));
	return {
		items: items.slice((page - 1) * pageSize, page * pageSize),
		total: items.length,
		page,
		pageSize
	};
}
async function wrap$2(res, fn) {
	try {
		const data = await fn();
		if (!res.headersSent) res.status(200).json(ChaiteResponse.ok(data));
	} catch (e) {
		if (!res.headersSent) {
			Chaite.getInstance().getLogger().error(e);
			res.status(500).json(ChaiteResponse.fail(null, e instanceof Error ? e.message : "Unknown error"));
		}
	}
}
/** GET /api/processors/list?name=xxx&type=pre|post&page=1&pageSize=20 */
router$6.get("/list", (req, res) => {
	wrap$2(res, async () => {
		let items = await Chaite.getInstance().getProcessorsManager().listInstances();
		const name = req.query["name"];
		const type = req.query["type"];
		if (name) items = items.filter((p) => p.name.includes(name));
		if (type) items = items.filter((p) => p.type === type);
		return paginate$3(items, req);
	});
});
/** POST /api/processors/:id/test — process a synthetic message in the live runtime. */
router$6.post("/:id/test", (req, res) => {
	wrap$2(res, async () => {
		const chaite = Chaite.getInstance();
		const mgr = chaite.getProcessorsManager();
		const dto = await mgr.getInstanceT(req.params.id);
		if (!dto) throw new Error("Processor not found");
		const instanceName = extractClassName(dto.code || "") || dto.name;
		const processor = await mgr.getInstance(instanceName);
		if (!processor) throw new Error(`处理器“${dto.name}”尚未被运行时加载，请保存后稍候再试`);
		if (!req.body.message || req.body.message.role !== (dto.type === "pre" ? "user" : "assistant")) throw new Error(dto.type === "pre" ? "前处理器需要 user 消息" : "后处理器需要 assistant 消息");
		const context = new ChaiteContext(chaite.getLogger());
		context.setChaite(chaite);
		context.setHistoryMessages(req.body.history || []);
		context.setEvent({
			sender: {
				user_id: req.body.userId || "console-test",
				nickname: "Console Test"
			},
			group: req.body.groupId ? { group_id: req.body.groupId } : void 0,
			raw_message: "[管理面板处理器测试]"
		});
		const before = structuredClone(req.body.message);
		const startedAt = Date.now();
		const runnable = processor;
		const after = await asyncLocalStorage.run(context, () => runnable.process(structuredClone(req.body.message)));
		return {
			processor: dto.name,
			type: dto.type,
			before,
			after,
			durationMs: Date.now() - startedAt
		};
	});
});
/** POST /api/processors — create */
router$6.post("/", (req, res) => {
	wrap$2(res, async () => {
		const id = await Chaite.getInstance().getProcessorsManager().addInstance(req.body);
		return {
			...req.body,
			id
		};
	});
});
/** PUT /api/processors/:id — full update */
router$6.put("/:id", (req, res) => {
	wrap$2(res, async () => {
		const mgr = Chaite.getInstance().getProcessorsManager();
		if (!await mgr.getInstanceT(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Processor not found"));
			return null;
		}
		const body = {
			...req.body,
			id: req.params.id
		};
		const id = await mgr.upsertInstanceT(body);
		return {
			...body,
			id
		};
	});
});
/** GET /api/processors/:id */
router$6.get("/:id", (req, res) => {
	wrap$2(res, async () => {
		const processor = await Chaite.getInstance().getProcessorsManager().getInstanceT(req.params.id);
		if (!processor) {
			res.status(404).json(ChaiteResponse.fail(null, "Processor not found"));
			return null;
		}
		return processor;
	});
});
/** DELETE /api/processors/:id */
router$6.delete("/:id", (req, res) => {
	wrap$2(res, async () => {
		const mgr = Chaite.getInstance().getProcessorsManager();
		if (!await mgr.getInstanceT(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Processor not found"));
			return null;
		}
		await mgr.deleteInstance(req.params.id);
		return { deleted: true };
	});
});
router$6.post("/upload", (req, res) => {
	wrap$2(res, () => Chaite.getInstance().getProcessorsManager().shareToCloud(req.body.id));
});
router$6.post("/download", (req, res) => {
	wrap$2(res, async () => {
		const manager = Chaite.getInstance().getProcessorsManager();
		const processor = await manager.getFromCloud(req.body.id);
		if (!processor) {
			res.status(404).json(ChaiteResponse.fail(null, "Processor not found in cloud"));
			return null;
		}
		processor.cloudId = processor.id;
		const existing = await manager.getInstanceTByCloudId(processor.cloudId);
		if (existing.length > 0) {
			if (existing[0].code === processor.code) {
				res.status(400).json(ChaiteResponse.fail(null, "处理器已是最新版本"));
				return null;
			}
			processor.id = existing[0].id;
		} else processor.id = "";
		const id = await manager.upsertInstanceT(processor);
		return {
			...processor,
			id
		};
	});
});
router$6.post("/list-cloud", (req, res) => {
	wrap$2(res, () => Chaite.getInstance().getProcessorsManager().listFromCloud(req.body.filter || {}, req.body.query, req.body.options || {}));
});
var processors_default = router$6;

//#endregion
//#region src/controllers/openai.ts
var import_express$6 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$5 = import_express$6.Router();
router$5.get("/models", async (req, res) => {
	try {
		const channels = await Chaite.getInstance().getChannelsManager().getAllChannels();
		const models = Array.from(new Set(channels.filter((channel) => channel.status === "enabled").flatMap((channel) => channel.models.map((m) => m.name)))).map((id) => ({
			id,
			object: "model",
			created: Date.now(),
			owned_by: "chaite"
		}));
		res.json({
			object: "list",
			data: models
		});
	} catch (error) {
		if (error instanceof Error) Chaite.getInstance().getLogger().error("Error fetching models: " + error.message);
		res.status(500).json({ error: "Failed to fetch models" });
	}
});
router$5.post("/chat/completions", async (req, res) => {
	const { model, messages, stream = false, temperature, top_p, max_tokens } = req.body;
	if (!model || !messages) {
		res.status(400).json({ error: "Missing required fields: model and messages" });
		return;
	}
	try {
		const channels = await Chaite.getInstance().getChannelsManager().getChannelByModel(model);
		if (channels.length === 0) {
			res.status(404).json({ error: `Model ${model} not available` });
			return;
		}
		const channel = channels[0];
		const clientOptions = channel.getOptionsForModel(model);
		await clientOptions.ready();
		clientOptions.setHistoryManager(Chaite.getInstance().getHistoryManager());
		clientOptions.setLogger(Chaite.getInstance().getLogger());
		const client = createClient(channel.adapterType, clientOptions);
		const fromChaiteConverter = getFromChaiteConverter("openai");
		const intoChaiteConverter = getIntoChaiteConverter("openai");
		const history = messages.map(intoChaiteConverter);
		if (stream) {
			res.setHeader("Content-Type", "text/event-stream");
			res.setHeader("Cache-Control", "no-cache");
			res.setHeader("Connection", "keep-alive");
			res.write("data: {\"object\":\"chat.completion.chunk\",\"model\":\"" + model + "\",\"choices\":[{\"delta\":{\"role\":\"assistant\"},\"index\":0,\"finish_reason\":null}]}\n\n");
			let fullText = "";
			const messageId = `chatcmpl-${Date.now()}`;
			const sendOptions = {
				model,
				temperature,
				stream: true,
				maxToken: max_tokens,
				disableHistoryRead: true,
				disableHistorySave: true,
				onChunk: async (chunk) => {
					if (chunk.delta && chunk.delta.length > 0) {
						const textContents = chunk.delta.filter((content) => "text" in content);
						if (textContents.length > 0) {
							const contentText = textContents.map((content) => "text" in content ? content.text : "").join("");
							fullText += contentText;
							const chunkData = {
								id: messageId,
								object: "chat.completion.chunk",
								created: Math.floor(Date.now() / 1e3),
								model,
								choices: [{
									index: 0,
									delta: { content: contentText },
									finish_reason: null
								}]
							};
							res.write(`data: ${JSON.stringify(chunkData)}\n\n`);
						}
						if (chunk.toolCall) {
							const toolCallData = {
								id: messageId,
								object: "chat.completion.chunk",
								created: Math.floor(Date.now() / 1e3),
								model,
								choices: [{
									index: 0,
									delta: { tool_calls: [chunk.toolCall] },
									finish_reason: null
								}]
							};
							res.write(`data: ${JSON.stringify(toolCallData)}\n\n`);
						}
					}
				}
			};
			await client.sendMessageWithHistory(history, SendMessageOption.create(sendOptions));
		} else {
			const sendOptions = {
				model,
				maxToken: max_tokens,
				disableHistoryRead: true,
				disableHistorySave: true,
				temperature
			};
			const response = await client.sendMessageWithHistory(history, sendOptions);
			const openaiMsg = fromChaiteConverter(response);
			res.json({
				id: `chatcmpl-${Date.now()}`,
				object: "chat.completion",
				created: Math.floor(Date.now() / 1e3),
				model,
				choices: [{
					index: 0,
					message: openaiMsg,
					finish_reason: "stop"
				}],
				usage: {
					prompt_tokens: response.usage.promptTokens,
					completion_tokens: response.usage.completionTokens,
					total_tokens: response.usage.totalTokens,
					cached_tokens: response.usage.cachedTokens,
					reasoning_tokens: response.usage.reasoningTokens
				}
			});
		}
	} catch (error) {
		if (error instanceof Error) Chaite.getInstance().getLogger().error("Error in chat completions:", error.message);
		res.status(500).json({ error: "Internal server error" });
	}
});
router$5.post("/embeddings", async (req, res) => {
	const { model, input } = req.body;
	if (!model || !input) {
		res.status(400).json({ error: "Missing required fields: model and input" });
		return;
	}
	try {
		const channels = await Chaite.getInstance().getChannelsManager().getChannelByModel(model);
		if (channels.length === 0) {
			res.status(404).json({ error: `Model ${model} not available` });
			return;
		}
		const channel = channels[0];
		const clientOptions = channel.getOptionsForModel(model);
		await clientOptions.ready();
		clientOptions.setHistoryManager(Chaite.getInstance().getHistoryManager());
		clientOptions.setLogger(Chaite.getInstance().getLogger());
		const client = createClient(channel.adapterType, clientOptions);
		const inputs = Array.isArray(input) ? input : [input];
		const embeddings = (await client.getEmbedding(inputs, {
			model,
			dimensions: 0
		})).embeddings.map((embedding) => {
			return {
				object: "embedding",
				embedding,
				index: 0
			};
		});
		for (let i = 0; i < embeddings.length; i++) embeddings[i].index = i;
		res.json({
			object: "list",
			data: embeddings,
			model,
			usage: {
				prompt_tokens: -1,
				total_tokens: -1
			}
		});
	} catch (error) {
		if (error instanceof Error) Chaite.getInstance().getLogger().error("Error creating embeddings:", error.message);
		res.status(500).json({ error: "Internal server error" });
	}
});
var openai_default = router$5;

//#endregion
//#region src/controllers/toolsGroup.ts
var import_express$5 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$4 = import_express$5.Router();
function paginate$2(items, req) {
	const page = Math.max(1, parseInt(req.query["page"]) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(req.query["pageSize"]) || 20));
	return {
		items: items.slice((page - 1) * pageSize, page * pageSize),
		total: items.length,
		page,
		pageSize
	};
}
async function wrap$1(res, fn) {
	try {
		const data = await fn();
		if (!res.headersSent) res.status(200).json(ChaiteResponse.ok(data));
	} catch (e) {
		if (!res.headersSent) {
			Chaite.getInstance().getLogger().error(e);
			res.status(500).json(ChaiteResponse.fail(null, e instanceof Error ? e.message : "Unknown error"));
		}
	}
}
/** GET /api/toolGroups/list?name=xxx&page=1&pageSize=20 */
router$4.get("/list", (req, res) => {
	wrap$1(res, async () => {
		let items = await Chaite.getInstance().getToolsGroupManager().listInstances();
		const name = req.query["name"];
		if (name) items = items.filter((g) => g.name.includes(name));
		return paginate$2(items, req);
	});
});
/** POST /api/toolGroups — create */
router$4.post("/", (req, res) => {
	wrap$1(res, async () => {
		const id = await Chaite.getInstance().getToolsGroupManager().addInstance(req.body);
		return {
			...req.body,
			id
		};
	});
});
/** PUT /api/toolGroups/:id — full update */
router$4.put("/:id", (req, res) => {
	wrap$1(res, async () => {
		const mgr = Chaite.getInstance().getToolsGroupManager();
		if (!await mgr.getInstance(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Tool group not found"));
			return null;
		}
		const body = {
			...req.body,
			id: req.params.id
		};
		const id = await mgr.addInstance(body);
		return {
			...body,
			id
		};
	});
});
/** GET /api/toolGroups/:id */
router$4.get("/:id", (req, res) => {
	wrap$1(res, async () => {
		const group = await Chaite.getInstance().getToolsGroupManager().getInstance(req.params.id);
		if (!group) {
			res.status(404).json(ChaiteResponse.fail(null, "Tool group not found"));
			return null;
		}
		return group;
	});
});
/** DELETE /api/toolGroups/:id */
router$4.delete("/:id", (req, res) => {
	wrap$1(res, async () => {
		const mgr = Chaite.getInstance().getToolsGroupManager();
		if (!await mgr.getInstance(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Tool group not found"));
			return null;
		}
		await mgr.deleteInstance(req.params.id);
		return { deleted: true };
	});
});
router$4.post("/upload", (req, res) => {
	wrap$1(res, () => Chaite.getInstance().getToolsGroupManager().shareToCloud(req.body.id));
});
router$4.post("/download", (req, res) => {
	wrap$1(res, async () => {
		const group = await Chaite.getInstance().getToolsGroupManager().getFromCloud(req.body.id);
		if (!group) {
			res.status(404).json(ChaiteResponse.fail(null, "Tool group not found in cloud"));
			return null;
		}
		return group;
	});
});
router$4.post("/list-cloud", (req, res) => {
	wrap$1(res, () => Chaite.getInstance().getToolsGroupManager().listFromCloud(req.body.filter || {}, req.body.query, req.body.options || {}));
});
var toolsGroup_default = router$4;

//#endregion
//#region src/controllers/trigger.ts
var import_express$4 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$3 = import_express$4.Router();
function paginate$1(items, req) {
	const page = Math.max(1, parseInt(req.query["page"]) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(req.query["pageSize"]) || 20));
	return {
		items: items.slice((page - 1) * pageSize, page * pageSize),
		total: items.length,
		page,
		pageSize
	};
}
async function wrap(res, fn) {
	try {
		const data = await fn();
		if (!res.headersSent) res.status(200).json(ChaiteResponse.ok(data));
	} catch (e) {
		if (!res.headersSent) {
			Chaite.getInstance().getLogger().error(e);
			res.status(500).json(ChaiteResponse.fail(null, e instanceof Error ? e.message : "Unknown error"));
		}
	}
}
/** GET /api/triggers/list?name=xxx&status=enabled|disabled&page=1&pageSize=20 */
router$3.get("/list", (req, res) => {
	wrap(res, async () => {
		let items = await Chaite.getInstance().getTriggerManager().listInstances();
		const name = req.query["name"];
		const status = req.query["status"];
		if (name) items = items.filter((t) => t.name.includes(name));
		if (status) items = items.filter((t) => t.status === status);
		return paginate$1(items, req);
	});
});
/** POST /api/triggers — create a new trigger */
router$3.post("/", (req, res) => {
	wrap(res, async () => {
		const body = req.body;
		const mgr = Chaite.getInstance().getTriggerManager();
		const id = await mgr.addInstance(body);
		if (body.status === "enabled") await mgr.registerTrigger(body.name);
		return {
			...body,
			id
		};
	});
});
/** PUT /api/triggers/:id — full update (handles re-registration if status changes) */
router$3.put("/:id", (req, res) => {
	wrap(res, async () => {
		const mgr = Chaite.getInstance().getTriggerManager();
		if (!await mgr.getInstanceT(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Trigger not found"));
			return null;
		}
		const body = {
			...req.body,
			id: req.params.id
		};
		const id = await mgr.upsertInstanceT(body);
		return {
			...body,
			id
		};
	});
});
/** GET /api/triggers/:id */
router$3.get("/:id", (req, res) => {
	wrap(res, async () => {
		const trigger = await Chaite.getInstance().getTriggerManager().getInstanceT(req.params.id);
		if (!trigger) {
			res.status(404).json(ChaiteResponse.fail(null, "Trigger not found"));
			return null;
		}
		return trigger;
	});
});
/** DELETE /api/triggers/:id */
router$3.delete("/:id", (req, res) => {
	wrap(res, async () => {
		const mgr = Chaite.getInstance().getTriggerManager();
		if (!await mgr.getInstanceT(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Trigger not found"));
			return null;
		}
		await mgr.deleteInstance(req.params.id);
		return { deleted: true };
	});
});
router$3.post("/upload", (req, res) => {
	wrap(res, () => Chaite.getInstance().getTriggerManager().shareToCloud(req.body.id));
});
router$3.post("/download", (req, res) => {
	wrap(res, async () => {
		const manager = Chaite.getInstance().getTriggerManager();
		const trigger = await manager.getFromCloud(req.body.id);
		if (!trigger) {
			res.status(404).json(ChaiteResponse.fail(null, "Trigger not found in cloud"));
			return null;
		}
		trigger.cloudId = trigger.id;
		const existing = await manager.getInstanceTByCloudId(trigger.cloudId);
		if (existing.length > 0) {
			if (existing[0].code === trigger.code) {
				res.status(400).json(ChaiteResponse.fail(null, "触发器已是最新版本"));
				return null;
			}
			trigger.id = existing[0].id;
		} else trigger.id = "";
		const id = await manager.upsertInstanceT(trigger);
		return {
			...trigger,
			id
		};
	});
});
router$3.post("/list-cloud", (req, res) => {
	wrap(res, () => Chaite.getInstance().getTriggerManager().listFromCloud(req.body.filter || {}, req.body.query, req.body.options || {}));
});
var trigger_default = router$3;

//#endregion
//#region src/version.ts
const VERSION = "1.15.2";

//#endregion
//#region src/controllers/basic.ts
var import_express$3 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$2 = import_express$3.Router();
router$2.get("/info", (req, res) => {
	const user = Chaite.getInstance().getToolsManager()?.cloudService?.getUser();
	if (user) user.api_key = "";
	const body = {
		user,
		version: VERSION
	};
	res.status(200).json(ChaiteResponse.ok(body));
});
var basic_default = router$2;

//#endregion
//#region src/controllers/agent.ts
var import_express$2 = /* @__PURE__ */ __toESM(require_express(), 1);
const router$1 = import_express$2.Router();
function handle$1(res, fn) {
	fn().then((data) => {
		if (!res.headersSent) res.status(200).json(ChaiteResponse.ok(data));
	}).catch((e) => {
		if (!res.headersSent) {
			const msg = e instanceof Error ? e.message : "Unknown error";
			Chaite.getInstance().getLogger().error(e);
			res.status(500).json(ChaiteResponse.fail(null, msg));
		}
	});
}
function notConfigured$1(res, name) {
	res.status(503).json(ChaiteResponse.fail(null, `${name} is not configured`));
}
function paginate(items, req) {
	const page = Math.max(1, parseInt(req.query["page"]) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(req.query["pageSize"]) || 20));
	const total = items.length;
	return {
		items: items.slice((page - 1) * pageSize, page * pageSize),
		total,
		page,
		pageSize
	};
}
async function discoverMcpTools(config) {
	const { McpToolExecutor: McpToolExecutor$1 } = await import("./mcp-CfWAzwv8.mjs");
	const executor = new McpToolExecutor$1(config);
	try {
		return await executor.listAvailableTools({
			runId: "discovery",
			userId: "admin",
			timeoutMs: config.timeoutMs
		});
	} finally {
		await executor.close();
	}
}
/** Return 403 if the skill is marked readonly. Returns true if the response was sent (caller should return). */
function readonlyGuard(res, name, frontmatter) {
	if (frontmatter.readonly) {
		res.status(403).json(ChaiteResponse.fail(null, `Skill "${name}" is readonly and cannot be modified or deleted via the API. Remove readonly: true from its SKILL.md to enable editing.`));
		return true;
	}
	return false;
}
/** Parse comma-separated or JSON-array string → string[] */
function parseToolList(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return [];
	if (trimmed.startsWith("[")) try {
		return JSON.parse(trimmed);
	} catch {}
	return trimmed.split(",").map((s) => s.trim()).filter(Boolean);
}
function buildSkillFrontmatter(fields) {
	const lines = ["---"];
	const s = (k, v) => {
		if (v) lines.push(`${k}: ${v}`);
	};
	const a = (k, vs) => {
		if (vs && vs.length > 0) {
			lines.push(`${k}:`);
			vs.forEach((v) => lines.push(`  - ${v}`));
		}
	};
	s("name", fields.name);
	s("description", fields.description);
	s("version", fields.version);
	if (fields.executionMode) s("executionMode", fields.executionMode);
	if (fields.workflowRef) s("workflowRef", fields.workflowRef);
	if (fields.preset) s("preset", fields.preset);
	if (fields.planningModel) s("planningModel", fields.planningModel);
	if (fields.readonly) lines.push("readonly: true");
	a("allowedTools", fields.allowedTools);
	a("processors", fields.processors);
	a("triggers", fields.triggers);
	a("keywords", fields.keywords);
	s("mcpServer", fields.mcpServer);
	a("mcpTools", fields.mcpTools);
	lines.push("---");
	return lines.join("\n") + "\n";
}
/** GET /api/agent/skills?page=1&pageSize=20&name=xxx — list skills with optional name filter + pagination */
router$1.get("/skills", (req, res) => {
	const registry = Chaite.getInstance().getSkillRegistry();
	if (!registry) return notConfigured$1(res, "SkillRegistry");
	handle$1(res, async () => {
		let metas = registry.listSkillMetas();
		const name = req.query["name"];
		const mode = req.query["executionMode"];
		if (name) metas = metas.filter((m) => m.frontmatter.name.includes(name) || m.frontmatter.description?.includes(name));
		if (mode) metas = metas.filter((m) => (m.frontmatter.executionMode ?? "direct") === mode);
		return paginate(metas, req);
	});
});
/** GET /api/agent/skills/:name — get one skill detail (includes instructions body) */
router$1.get("/skills/:name", (req, res) => {
	const registry = Chaite.getInstance().getSkillRegistry();
	if (!registry) return notConfigured$1(res, "SkillRegistry");
	handle$1(res, async () => {
		const skill = registry.getSkillByName(req.params.name);
		if (!skill) {
			res.status(404).json(ChaiteResponse.fail(null, `Skill "${req.params.name}" not found`));
			return null;
		}
		const instructions = await skill.loadInstructions();
		return {
			...skill.frontmatter,
			id: skill.id,
			rootDir: skill.rootDir,
			instructions
		};
	});
});
/** POST /api/agent/skills/reload — hot-reload all skills from disk */
router$1.post("/skills/reload", (req, res) => {
	const registry = Chaite.getInstance().getSkillRegistry();
	if (!registry) return notConfigured$1(res, "SkillRegistry");
	handle$1(res, async () => {
		await registry.load();
		return { count: registry.listSkillMetas().length };
	});
});
/**
* POST /api/agent/skills
* Create a new skill (writes SKILL.md + system-prompt.md, then hot-reloads).
* Body: { name, description, systemPrompt, executionMode?, allowedTools?, preset?, overwrite? }
* Returns 409 if skill exists and overwrite is not true.
*/
router$1.post("/skills", (req, res) => {
	const registry = Chaite.getInstance().getSkillRegistry();
	if (!registry) return notConfigured$1(res, "SkillRegistry");
	handle$1(res, async () => {
		const { name, description, systemPrompt, executionMode, allowedTools, preset, planningModel, keywords, mcpServer, mcpTools, overwrite = false } = req.body;
		if (!name || !description || !systemPrompt) {
			res.status(400).json(ChaiteResponse.fail(null, "name, description and systemPrompt are required"));
			return null;
		}
		const safeName = name.trim().replace(/\s+/g, "-");
		const existing = registry.getSkillByName(safeName);
		if (existing) {
			if (readonlyGuard(res, safeName, existing.frontmatter)) return null;
			if (!overwrite) {
				res.status(409).json(ChaiteResponse.fail(null, `Skill "${safeName}" already exists. Set overwrite: true to replace it.`));
				return null;
			}
		}
		const tools = typeof allowedTools === "string" ? parseToolList(allowedTools) : allowedTools;
		const skillKeywords = typeof keywords === "string" ? parseToolList(keywords) : keywords;
		const selectedMcpTools = typeof mcpTools === "string" ? parseToolList(mcpTools) : mcpTools;
		const skillDir = path$2.join(registry.getSkillsDir(), safeName);
		await fs$2.promises.mkdir(skillDir, { recursive: true });
		await fs$2.promises.writeFile(path$2.join(skillDir, "SKILL.md"), buildSkillFrontmatter({
			name: safeName,
			description,
			executionMode,
			allowedTools: tools,
			preset,
			planningModel,
			keywords: skillKeywords,
			mcpServer,
			mcpTools: selectedMcpTools
		}), "utf-8");
		await fs$2.promises.writeFile(path$2.join(skillDir, "system-prompt.md"), systemPrompt, "utf-8");
		await registry.load();
		return {
			name: safeName,
			created: true
		};
	});
});
/**
* PATCH /api/agent/skills/:name
* Update an existing skill. Readonly skills return 403.
* Body: { description?, systemPrompt?, executionMode?, allowedTools?, preset? }
*/
router$1.patch("/skills/:name", (req, res) => {
	const registry = Chaite.getInstance().getSkillRegistry();
	if (!registry) return notConfigured$1(res, "SkillRegistry");
	handle$1(res, async () => {
		const skill = registry.getSkillByName(req.params.name);
		if (!skill) {
			res.status(404).json(ChaiteResponse.fail(null, `Skill "${req.params.name}" not found`));
			return null;
		}
		if (readonlyGuard(res, req.params.name, skill.frontmatter)) return null;
		const { description, systemPrompt, executionMode, allowedTools, preset, planningModel, keywords, mcpServer, mcpTools } = req.body;
		const updated = { ...skill.frontmatter };
		if (description) updated.description = description;
		if (executionMode) updated.executionMode = executionMode;
		if (preset !== void 0) updated.preset = preset;
		if (planningModel) updated.planningModel = planningModel;
		if (allowedTools !== void 0) updated.allowedTools = typeof allowedTools === "string" ? parseToolList(allowedTools) : allowedTools;
		if (keywords !== void 0) updated.keywords = typeof keywords === "string" ? parseToolList(keywords) : keywords;
		if (mcpServer !== void 0) updated.mcpServer = mcpServer;
		if (mcpTools !== void 0) updated.mcpTools = typeof mcpTools === "string" ? parseToolList(mcpTools) : mcpTools;
		await fs$2.promises.writeFile(path$2.join(skill.rootDir, "SKILL.md"), buildSkillFrontmatter(updated), "utf-8");
		if (systemPrompt) await fs$2.promises.writeFile(path$2.join(skill.rootDir, "system-prompt.md"), systemPrompt, "utf-8");
		await registry.load();
		return {
			name: req.params.name,
			updated: true
		};
	});
});
/**
* DELETE /api/agent/skills/:name
* Delete a skill and all its files. Readonly skills return 403.
*/
router$1.delete("/skills/:name", (req, res) => {
	const registry = Chaite.getInstance().getSkillRegistry();
	if (!registry) return notConfigured$1(res, "SkillRegistry");
	handle$1(res, async () => {
		const skill = registry.getSkillByName(req.params.name);
		if (!skill) {
			res.status(404).json(ChaiteResponse.fail(null, `Skill "${req.params.name}" not found`));
			return null;
		}
		if (readonlyGuard(res, req.params.name, skill.frontmatter)) return null;
		await fs$2.promises.rm(skill.rootDir, {
			recursive: true,
			force: true
		});
		await registry.load();
		return {
			name: req.params.name,
			deleted: true
		};
	});
});
/**
* POST /api/agent/skills/:name/run
* Manually trigger a skill's workflow or plan execution.
* Body: { goal?: string, userId?: string, groupId?: string, background?: boolean }
*   - goal: overrides the message text for plan mode
*   - background: if true, wraps execution in a BackgroundJob and returns jobId immediately
*/
router$1.post("/skills/:name/run", (req, res) => {
	const chaite = Chaite.getInstance();
	const registry = chaite.getSkillRegistry();
	if (!registry) return notConfigured$1(res, "SkillRegistry");
	handle$1(res, async () => {
		const skill = registry.getSkillByName(req.params.name);
		if (!skill) {
			res.status(404).json(ChaiteResponse.fail(null, `Skill "${req.params.name}" not found`));
			return null;
		}
		const { goal = skill.frontmatter.description ?? req.params.name, userId, groupId, background = false } = req.body;
		const agentCtx = chaite.buildAgentRunContext({
			skillName: skill.id,
			userId,
			groupId
		});
		const mode = skill.frontmatter.executionMode;
		if (background) {
			const jobMgr = chaite.getBackgroundJobManager();
			if (!jobMgr) return notConfigured$1(res, "BackgroundJobManager");
			return { jobId: await jobMgr.createAndRun({
				description: `Skill run: ${skill.id}`,
				userId: userId ?? "api",
				payload: { goal }
			}) };
		}
		if (mode === "workflow") {
			const engine = chaite.getWorkflowEngine();
			if (!engine) return notConfigured$1(res, "WorkflowEngine");
			if (!skill.frontmatter.workflowRef) {
				res.status(400).json(ChaiteResponse.fail(null, "Skill has no workflowRef"));
				return null;
			}
			const buf = await skill.readFile(skill.frontmatter.workflowRef);
			const workflowDef = JSON.parse(buf.toString("utf-8"));
			return await engine.run(workflowDef, agentCtx);
		}
		if (mode === "plan") {
			const planExec = chaite.getPlanExecutor();
			if (!planExec) return notConfigured$1(res, "PlanExecutor");
			const { plan, output } = await planExec.execute(goal, agentCtx);
			return {
				planId: plan.id,
				output,
				status: plan.status
			};
		}
		res.status(400).json(ChaiteResponse.fail(null, `Skill "${req.params.name}" has executionMode=direct; use the chat API instead`));
		return null;
	});
});
/** GET /api/agent/jobs?userId=xxx&status=xxx&page=1&pageSize=20 */
router$1.get("/jobs", (req, res) => {
	const mgr = Chaite.getInstance().getBackgroundJobManager();
	if (!mgr) return notConfigured$1(res, "BackgroundJobManager");
	handle$1(res, async () => {
		const userId = req.query["userId"];
		const status = req.query["status"];
		let jobs = await mgr.listJobs(userId);
		if (status) jobs = jobs.filter((j) => j.status === status);
		return paginate(jobs, req);
	});
});
/** GET /api/agent/jobs/:id — get one job */
router$1.get("/jobs/:id", (req, res) => {
	const mgr = Chaite.getInstance().getBackgroundJobManager();
	if (!mgr) return notConfigured$1(res, "BackgroundJobManager");
	handle$1(res, async () => {
		const job = await mgr.getJob(req.params.id);
		if (!job) {
			res.status(404).json(ChaiteResponse.fail(null, "Job not found"));
			return null;
		}
		return job;
	});
});
/** GET /api/agent/scheduled-tasks?userId=xxx&page=1&pageSize=20 */
router$1.get("/scheduled-tasks", (req, res) => {
	const scheduler = Chaite.getInstance().getDynamicScheduler();
	if (!scheduler) return notConfigured$1(res, "DynamicScheduler");
	handle$1(res, async () => {
		const userId = req.query["userId"];
		return paginate(await scheduler.listTasks(userId), req);
	});
});
/** GET /api/agent/scheduled-tasks/:id — get one task */
router$1.get("/scheduled-tasks/:id", (req, res) => {
	const scheduler = Chaite.getInstance().getDynamicScheduler();
	if (!scheduler) return notConfigured$1(res, "DynamicScheduler");
	handle$1(res, async () => {
		const task = await scheduler.getTask(req.params.id);
		if (!task) {
			res.status(404).json(ChaiteResponse.fail(null, "Task not found"));
			return null;
		}
		return task;
	});
});
/** DELETE /api/agent/scheduled-tasks/:id — cancel a task */
router$1.delete("/scheduled-tasks/:id", (req, res) => {
	const scheduler = Chaite.getInstance().getDynamicScheduler();
	if (!scheduler) return notConfigured$1(res, "DynamicScheduler");
	handle$1(res, async () => {
		if (!await scheduler.cancelTask(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "Task not found"));
			return null;
		}
		return { cancelled: true };
	});
});
/** GET /api/agent/plans/:id — get plan + step progress */
router$1.get("/plans/:id", (req, res) => {
	const storage = Chaite.getInstance().getAgentStorage();
	if (!storage) return notConfigured$1(res, "AgentStorage");
	handle$1(res, async () => {
		const plan = await storage.getItem("plan:" + req.params.id);
		if (!plan) {
			res.status(404).json(ChaiteResponse.fail(null, "Plan not found"));
			return null;
		}
		return plan;
	});
});
/** GET /api/agent/mcp-servers?page=1&pageSize=20 */
router$1.get("/mcp-servers", (req, res) => {
	const mgr = Chaite.getInstance().getMcpServerManager();
	if (!mgr) return notConfigured$1(res, "McpServerManager");
	handle$1(res, async () => paginate(await mgr.list(), req));
});
/** GET /api/agent/mcp-servers/:id */
router$1.get("/mcp-servers/:id", (req, res) => {
	const mgr = Chaite.getInstance().getMcpServerManager();
	if (!mgr) return notConfigured$1(res, "McpServerManager");
	handle$1(res, async () => {
		const cfg = await mgr.get(req.params.id);
		if (!cfg) {
			res.status(404).json(ChaiteResponse.fail(null, "MCP server not found"));
			return null;
		}
		return cfg;
	});
});
/** POST /api/agent/mcp-servers — add a new MCP server */
router$1.post("/mcp-servers", (req, res) => {
	const mgr = Chaite.getInstance().getMcpServerManager();
	if (!mgr) return notConfigured$1(res, "McpServerManager");
	handle$1(res, async () => {
		const created = await mgr.add(req.body);
		try {
			const tools = await discoverMcpTools(created);
			const updated = await mgr.update(created.id, {
				tools,
				toolsDiscoveredAt: Date.now()
			});
			if (!updated) throw new Error("MCP server disappeared while saving its tool manifest");
			return updated;
		} catch (error) {
			await mgr.delete(created.id);
			throw new Error(`MCP server connection failed: ${error instanceof Error ? error.message : String(error)}`);
		}
	});
});
/** PATCH /api/agent/mcp-servers/:id — update an existing MCP server */
router$1.patch("/mcp-servers/:id", (req, res) => {
	const mgr = Chaite.getInstance().getMcpServerManager();
	if (!mgr) return notConfigured$1(res, "McpServerManager");
	handle$1(res, async () => {
		const existing = await mgr.get(req.params.id);
		if (!existing) {
			res.status(404).json(ChaiteResponse.fail(null, "MCP server not found"));
			return null;
		}
		const tools = await discoverMcpTools({
			...existing,
			...req.body,
			id: existing.id,
			createdAt: existing.createdAt,
			updatedAt: existing.updatedAt
		});
		const updated = await mgr.update(req.params.id, {
			...req.body,
			tools,
			toolsDiscoveredAt: Date.now()
		});
		if (!updated) {
			res.status(404).json(ChaiteResponse.fail(null, "MCP server not found"));
			return null;
		}
		return updated;
	});
});
/** DELETE /api/agent/mcp-servers/:id — remove an MCP server config */
router$1.delete("/mcp-servers/:id", (req, res) => {
	const mgr = Chaite.getInstance().getMcpServerManager();
	if (!mgr) return notConfigured$1(res, "McpServerManager");
	handle$1(res, async () => {
		if (!await mgr.get(req.params.id)) {
			res.status(404).json(ChaiteResponse.fail(null, "MCP server not found"));
			return null;
		}
		await mgr.delete(req.params.id);
		return { deleted: true };
	});
});
/** POST /api/agent/mcp-servers/:id/test — ping the MCP server and list its tools */
router$1.post("/mcp-servers/:id/test", (req, res) => {
	const mgr = Chaite.getInstance().getMcpServerManager();
	if (!mgr) return notConfigured$1(res, "McpServerManager");
	handle$1(res, async () => {
		const cfg = await mgr.get(req.params.id);
		if (!cfg) {
			res.status(404).json(ChaiteResponse.fail(null, "MCP server not found"));
			return null;
		}
		const tools = await discoverMcpTools(cfg);
		const updated = await mgr.update(cfg.id, {
			tools,
			toolsDiscoveredAt: Date.now()
		});
		if (!updated || updated.tools?.length !== tools.length) throw new Error("MCP tool manifest could not be persisted");
		return {
			ok: true,
			toolCount: tools.length,
			cachedToolCount: updated.tools.length,
			tools
		};
	});
});
var agent_default = router$1;

//#endregion
//#region src/controllers/logs.ts
var import_express$1 = /* @__PURE__ */ __toESM(require_express(), 1);
const router = import_express$1.Router();
function notConfigured(res) {
	res.status(503).json(ChaiteResponse.fail(null, "OperationLogManager is not configured. Call chaite.setOperationLogManager(mgr) to enable operation logs."));
}
function handle(res, fn) {
	fn().then((data) => {
		if (!res.headersSent) res.status(200).json(ChaiteResponse.ok(data));
	}).catch((e) => {
		if (!res.headersSent) {
			const msg = e instanceof Error ? e.message : "Unknown error";
			Chaite.getInstance().getLogger().error(e);
			res.status(500).json(ChaiteResponse.fail(null, msg));
		}
	});
}
/**
* GET /api/logs
* Query params: type, level, userId, from (ms), to (ms), keyword, page, pageSize
*/
router.get("/", (req, res) => {
	const mgr = Chaite.getInstance().getOperationLogManager();
	if (!mgr) return notConfigured(res);
	handle(res, async () => {
		const filter = {
			type: req.query["type"],
			level: req.query["level"],
			userId: req.query["userId"],
			groupId: req.query["groupId"],
			channelId: req.query["channelId"],
			model: req.query["model"],
			presetId: req.query["presetId"],
			toolName: req.query["toolName"],
			processorName: req.query["processorName"],
			triggerName: req.query["triggerName"],
			keyword: req.query["keyword"],
			from: req.query["from"] ? Number(req.query["from"]) : void 0,
			to: req.query["to"] ? Number(req.query["to"]) : void 0,
			page: req.query["page"] ? Math.max(1, Number(req.query["page"])) : 1,
			pageSize: req.query["pageSize"] ? Math.min(200, Math.max(1, Number(req.query["pageSize"]))) : 50
		};
		return mgr.list(filter);
	});
});
/**
* GET /api/logs/stats
* Returns aggregate statistics for all logs.
*/
router.get("/stats", (req, res) => {
	const mgr = Chaite.getInstance().getOperationLogManager();
	if (!mgr) return notConfigured(res);
	handle(res, () => mgr.getStats());
});
/**
* DELETE /api/logs
* Clear logs. Optionally filtered by: type, level, userId, from (ms), to (ms).
*/
router.delete("/", (req, res) => {
	const mgr = Chaite.getInstance().getOperationLogManager();
	if (!mgr) return notConfigured(res);
	handle(res, async () => {
		const filter = {
			type: req.query["type"],
			level: req.query["level"],
			userId: req.query["userId"],
			from: req.query["from"] ? Number(req.query["from"]) : void 0,
			to: req.query["to"] ? Number(req.query["to"]) : void 0
		};
		return { deleted: await mgr.clear(filter) };
	});
});
var logs_default = router;

//#endregion
//#region src/controllers/middlewares.ts
var import_lib = /* @__PURE__ */ __toESM(require_lib$1(), 1);
const authenticateToken = (req, res, next) => {
	const token = req.header("Authorization")?.replace("Bearer ", "");
	if (!token) {
		res.status(401).json({ message: "Access denied, token missing" });
		return;
	}
	try {
		const authKey = Chaite.getInstance().getGlobalConfig()?.getAuthKey();
		if (FrontEndAuthHandler.validateJWT(authKey, token)) {
			next();
			return;
		}
		res.status(401).json({ message: "Invalid token" });
	} catch (error) {
		res.status(401).json({ message: "Invalid token format" });
	}
};

//#endregion
//#region src/controllers/index.ts
var import_express = /* @__PURE__ */ __toESM(require_express(), 1);
function createApp(configure, options = {}) {
	const app = (0, import_express.default)();
	app.use(import_express.json());
	app.use((0, import_lib.default)());
	app.use("/api/system", basic_default);
	app.use("/api/auth", auth_default);
	app.use("/api/channels", authenticateToken, channels_default);
	app.use("/api/tools", authenticateToken, tools_default);
	app.use("/api/preset", authenticateToken, preset_default);
	app.use("/api/state", authenticateToken, state_default);
	app.use("/api/config", authenticateToken, config_default);
	app.use("/api/processors", authenticateToken, processors_default);
	app.use("/api/triggers", authenticateToken, trigger_default);
	app.use("/api/toolGroups", authenticateToken, toolsGroup_default);
	app.use("/api/agent", authenticateToken, agent_default);
	app.use("/api/logs", authenticateToken, logs_default);
	app.use("/v1", authenticateToken, openai_default);
	configure?.(app);
	const frontendDir = options.frontendDir ? path$1.resolve(options.frontendDir) : path$1.join(__dirname, "../frontend/build");
	const frontendEntry = path$1.join(frontendDir, "index.html");
	if (fs$1.existsSync(frontendEntry)) {
		app.use(import_express.static(frontendDir));
		app.get("*", (_req, res) => {
			res.sendFile(frontendEntry);
		});
	} else {
		getLogger().warn(`Chaite management panel not found at ${frontendDir}`);
		app.get("*", (_req, res) => {
			res.status(404).json({
				code: -1,
				data: null,
				message: "Management panel is not installed"
			});
		});
	}
	return app;
}
function runServer(host, port, configure, options = {}) {
	const app = createApp(configure, options);
	return {
		app,
		server: app.listen(port, host, () => {
			getLogger().info(`Chaite server is running at http://${host}:${port}`);
		})
	};
}

//#endregion
//#region src/agent/mcp/McpCapabilityManager.ts
/**
* Ephemeral, conversation-scoped MCP capability grants.
* They deliberately contain only tool names: schemas are fetched from the
* cached server manifest only after the LLM has selected matching MCP tools.
*/
var McpCapabilityManager = class {
	active = /* @__PURE__ */ new Map();
	drafts = /* @__PURE__ */ new Map();
	constructor(servers, ttlMs = 1800 * 1e3, maxToolsPerServer = 5) {
		this.servers = servers;
		this.ttlMs = ttlMs;
		this.maxToolsPerServer = maxToolsPerServer;
	}
	async activate(context, serverRef, toolNames) {
		const manager = this.servers();
		if (!manager) throw new Error("MCP server manager is not configured");
		const server = (await manager.listEnabled()).find((item) => item.id === serverRef || item.name === serverRef);
		if (!server) throw new Error(`MCP server "${serverRef}" is not enabled or does not exist`);
		const manifest = server.tools ?? [];
		if (manifest.length === 0) throw new Error(`MCP server "${server.name}" has no cached tools. Test it in the panel first.`);
		const selected = [...new Set(toolNames)].slice(0, this.maxToolsPerServer);
		if (selected.length === 0) throw new Error("Choose at least one MCP tool to activate");
		const unknown = selected.filter((name) => !manifest.some((tool) => tool.name === name));
		if (unknown.length) throw new Error(`Unknown MCP tools: ${unknown.join(", ")}`);
		const scope = this.scope(context);
		const current = this.getActive(context).filter((item) => item.server.id !== server.id);
		const capability = {
			server,
			toolNames: selected,
			expiresAt: Date.now() + this.ttlMs
		};
		this.active.set(scope, [...current, capability]);
		return capability;
	}
	getActive(context) {
		const scope = this.scope(context);
		const capabilities = (this.active.get(scope) ?? []).filter((item) => item.expiresAt > Date.now());
		if (capabilities.length) this.active.set(scope, capabilities);
		else this.active.delete(scope);
		return capabilities;
	}
	clear(context) {
		this.active.delete(this.scope(context));
	}
	createDraft(config) {
		const id = crypto$1.randomUUID().slice(0, 8);
		const expiresAt = Date.now() + 600 * 1e3;
		this.drafts.set(id, {
			config,
			expiresAt
		});
		return {
			id,
			expiresAt
		};
	}
	takeDraft(id) {
		const draft = this.drafts.get(id);
		this.drafts.delete(id);
		return draft && draft.expiresAt > Date.now() ? draft.config : null;
	}
	scope(context) {
		const event = context.getEvent();
		const options = context.getOptions();
		return [
			event?.sender?.user_id ?? "unknown",
			event?.group?.group_id ?? "private",
			options?.conversationId ?? "new",
			context.presetId ?? "default"
		].join(":");
	}
};

//#endregion
//#region src/core/chaite.ts
/**
* 入口
*/
var Chaite = class Chaite extends EventEmitter {
	static instance;
	ragManager;
	frontendAuthHandler;
	globalConfig;
	expressApp;
	/** SkillRegistry loaded from SKILL.md directories */
	skillRegistry;
	/** BackgroundJobManager for async task execution */
	backgroundJobManager;
	/** Shared storage for agent state (plans, jobs, etc.) */
	agentStorage;
	/** Dynamic scheduler for LLM-created scheduled tasks */
	dynamicScheduler;
	/** MCP server configuration manager */
	mcpServerManager;
	mcpCapabilityManager;
	mcpManagementGuard;
	/** Workflow engine for executing WorkflowDefinitions */
	workflowEngine;
	/** Plan executor for LLM-driven dynamic planning */
	planExecutor;
	/** Operation log manager — records fine-grained AI activity */
	operationLogManager;
	constructor(channelsManager, toolsManager, processorsManager, chatPresetManager, toolsGroupManager, triggerManager, userModeSelector, userStateStorage, historyManager = new InMemoryHistoryManager(), logger) {
		super();
		this.channelsManager = channelsManager;
		this.toolsManager = toolsManager;
		this.processorsManager = processorsManager;
		this.chatPresetManager = chatPresetManager;
		this.toolsGroupManager = toolsGroupManager;
		this.triggerManager = triggerManager;
		this.userModeSelector = userModeSelector;
		this.userStateStorage = userStateStorage;
		this.historyManager = historyManager;
		this.logger = logger;
		this.operationLogManager = new OperationLogManager();
		this._subscribeOperationLogEvents(this.operationLogManager);
	}
	static init(channelsManager, toolsManager, processorsManager, chatPresetManager, toolsGroupManager, triggerManager, userModeSelector, userStateStorage, historyManager = new InMemoryHistoryManager(), logger) {
		if (Chaite.instance) return Chaite.instance;
		Chaite.instance = new Chaite(channelsManager, toolsManager, processorsManager, chatPresetManager, toolsGroupManager, triggerManager, userModeSelector, userStateStorage, historyManager, logger);
		Chaite.instance.setFrontendAuthHandler(new FrontEndAuthHandler());
		return Chaite.instance;
	}
	static getInstance() {
		return Chaite.instance;
	}
	onUpdateCustomConfig;
	setUpdateConfigCallback(callback) {
		this.onUpdateCustomConfig = callback;
	}
	getCustomConfig;
	setGetConfig(callback) {
		this.getCustomConfig = callback;
	}
	setRAGManager(ragManager) {
		this.ragManager = ragManager;
	}
	getRAGManager() {
		return this.ragManager;
	}
	setGlobalConfig(globalConfig) {
		this.globalConfig = globalConfig;
		this.globalConfig.on("change", (obj) => {
			const { key, newVal, oldVal } = obj;
			this.emit("config-change", {
				key,
				newVal,
				oldVal
			});
		});
	}
	getGlobalConfig() {
		if (!this.globalConfig) this.setGlobalConfig(new GlobalConfig());
		return this.globalConfig;
	}
	setFrontendAuthHandler(frontendAuthHandler) {
		this.frontendAuthHandler = frontendAuthHandler;
	}
	getFrontendAuthHandler() {
		return this.frontendAuthHandler;
	}
	/**
	* 对话
	* @param message
	* @param e
	* @param options 包含对话id和消息id
	*/
	async sendMessage(message, e, options) {
		const context = new ChaiteContext(this.logger);
		context.setEvent(e);
		context.setChaite(this);
		if (options.jobId) context.jobId = options.jobId;
		if (options.planId) context.planId = options.planId;
		if (options.skillName) context.skillName = options.skillName;
		return asyncLocalStorage.run(context, async () => {
			if (!options.chatPreset) options.chatPreset = await this.userModeSelector.getChatPreset(e);
			const msgText = message?.content?.filter((c) => c.type === "text").map((c) => c.text).join(" ") ?? "";
			if (!options.skillName && this.skillRegistry) {
				const matched = this.skillRegistry.matchSkill(msgText);
				if (matched) {
					context.skillName = matched.id;
					options.skillName = matched.id;
					if (matched.frontmatter.preset && !options.chatPreset) {
						const skillPreset = await this.chatPresetManager.getInstance(matched.frontmatter.preset);
						if (skillPreset) options.chatPreset = skillPreset;
					}
				}
			}
			if (options.skillName && this.skillRegistry) {
				const skill = this.skillRegistry.getSkillByName(options.skillName);
				const mode = skill?.frontmatter.executionMode;
				if (mode === "workflow" && this.workflowEngine && skill?.frontmatter.workflowRef) {
					const agentCtx = this.buildAgentRunContext({
						skillName: options.skillName,
						userId: String(e.sender.user_id),
						groupId: e.group ? String(e.group.group_id) : void 0
					});
					try {
						const buf = await skill.readFile(skill.frontmatter.workflowRef);
						const workflowDef = JSON.parse(buf.toString("utf-8"));
						const result = await this.workflowEngine.run(workflowDef, agentCtx);
						return { contents: [{
							type: "text",
							text: result.finalOutput ?? (result.status === "failed" ? `Workflow failed: ${result.error}` : "")
						}] };
					} catch (err) {
						this.logger.error(`[Chaite] Workflow execution failed for skill "${options.skillName}": ${String(err)}`);
					}
				}
				if (mode === "plan" && this.planExecutor) {
					const agentCtx = this.buildAgentRunContext({
						skillName: options.skillName,
						userId: String(e.sender.user_id),
						groupId: e.group ? String(e.group.group_id) : void 0
					});
					try {
						const { output } = await this.planExecutor.execute(msgText, agentCtx);
						return { contents: [{
							type: "text",
							text: output
						}] };
					} catch (err) {
						this.logger.error(`[Chaite] Plan execution failed for skill "${options.skillName}": ${String(err)}`);
					}
				}
			}
			const modelName = options.chatPreset.sendMessageOption.model || "";
			context.presetId = options.chatPreset.id;
			context.presetName = options.chatPreset.name;
			const channels = await this.channelsManager.getChannelByModel(modelName);
			if (channels.length > 0) {
				const channel = channels[0];
				context.channelId = channel.id;
				context.channelName = channel.name;
				const clientOptions = channel.getOptionsForModel(modelName);
				await clientOptions.ready();
				clientOptions.setHistoryManager(this.historyManager);
				clientOptions.setLogger(this.logger);
				const client = createClient(channel.adapterType, clientOptions, context);
				const newOptions = {
					...options.chatPreset.sendMessageOption,
					builtinToolCategories: options.chatPreset.builtinToolCategories,
					...Object.fromEntries(Object.entries(options).filter(([_, value]) => value !== void 0))
				};
				if (this.mcpServerManager) {
					const catalogue = (await this.mcpServerManager.listEnabled()).slice(0, 20).map((server) => `- ${server.name}（${server.tools?.length ?? 0} 个工具）${server.description ? `：${server.description}` : ""}`).join("\n");
					if (catalogue) newOptions.systemOverride = [newOptions.systemOverride, `# 已配置的 MCP 服务\n${catalogue}\n当用户需要其中的外部能力时，先调用 search_mcp_tools 搜索所需工具，再调用 activate_mcp_tools 选择少量工具。不要一次加载全部 MCP 工具。`].filter(Boolean).join("\n\n");
				}
				if (options.skillName && this.skillRegistry) {
					const skill = this.skillRegistry.getSkillByName(options.skillName);
					if (skill) {
						const instructions = await skill.loadInstructions();
						if (instructions) newOptions.systemOverride = [newOptions.systemOverride, `# Active skill: ${skill.id}\n${instructions}`].filter(Boolean).join("\n\n");
					}
				}
				if (this.globalConfig?.getDebug()) this.logger.debug(`sendMessage options: ${JSON.stringify(newOptions)}`);
				return await client.sendMessage(message, newOptions);
			} else throw new Error("No available channels");
		});
	}
	setSkillRegistry(registry) {
		this.skillRegistry = registry;
	}
	getSkillRegistry() {
		return this.skillRegistry;
	}
	setBackgroundJobManager(manager) {
		this.backgroundJobManager = manager;
	}
	getBackgroundJobManager() {
		return this.backgroundJobManager;
	}
	setAgentStorage(storage) {
		this.agentStorage = storage;
	}
	getAgentStorage() {
		return this.agentStorage;
	}
	setDynamicScheduler(scheduler) {
		this.dynamicScheduler = scheduler;
	}
	getDynamicScheduler() {
		return this.dynamicScheduler;
	}
	setMcpServerManager(manager) {
		this.mcpServerManager = manager;
		this.mcpCapabilityManager = new McpCapabilityManager(() => this.mcpServerManager);
	}
	getMcpServerManager() {
		return this.mcpServerManager;
	}
	getMcpCapabilityManager() {
		return this.mcpCapabilityManager;
	}
	setMcpManagementGuard(guard) {
		this.mcpManagementGuard = guard;
	}
	canManageMcp(context) {
		return this.mcpManagementGuard?.(context) ?? false;
	}
	setWorkflowEngine(engine) {
		this.workflowEngine = engine;
	}
	getWorkflowEngine() {
		return this.workflowEngine;
	}
	setPlanExecutor(executor) {
		this.planExecutor = executor;
	}
	getPlanExecutor() {
		return this.planExecutor;
	}
	setOperationLogManager(mgr) {
		this.operationLogManager = mgr;
		this._subscribeOperationLogEvents(mgr);
	}
	getOperationLogManager() {
		return this.operationLogManager;
	}
	/**
	* Subscribe to Chaite's EventEmitter to automatically capture
	* job lifecycle and plan/tool audit events into the operation log.
	*/
	_subscribeOperationLogEvents(mgr) {
		const on = (event, handler) => {
			this.on(event, handler);
		};
		on("job:queued", (data) => {
			mgr.addSync({
				type: "job.queued",
				level: "info",
				summary: `Job queued`,
				jobId: data.jobId,
				userId: data.userId,
				metadata: data.data
			});
		});
		on("job:start", (data) => {
			mgr.addSync({
				type: "job.start",
				level: "info",
				summary: `Job started`,
				jobId: data.jobId,
				userId: data.userId,
				metadata: data.data
			});
		});
		on("job:complete", (data) => {
			mgr.addSync({
				type: "job.complete",
				level: "info",
				summary: `Job completed`,
				jobId: data.jobId,
				userId: data.userId,
				metadata: data.data
			});
		});
		on("job:failed", (data) => {
			const errMsg = data.data?.error ?? "";
			mgr.addSync({
				type: "job.failed",
				level: "error",
				summary: `Job failed${errMsg ? ": " + errMsg : ""}`,
				jobId: data.jobId,
				userId: data.userId,
				detail: errMsg,
				metadata: data.data
			});
		});
		on("job:progress", (data) => {
			mgr.addSync({
				type: "job.progress",
				level: "info",
				summary: `Job progress`,
				jobId: data.jobId,
				userId: data.userId,
				metadata: data.data
			});
		});
		on("plan:start", (data) => {
			mgr.addSync({
				type: "plan.start",
				level: "info",
				summary: `Plan started`,
				planId: data.planId,
				userId: data.userId,
				metadata: data.data
			});
		});
		on("plan:step:start", (data) => {
			const stepDesc = data.data?.description ?? data.stepId ?? "";
			mgr.addSync({
				type: "plan.step.start",
				level: "info",
				summary: `Plan step started${stepDesc ? ": " + stepDesc : ""}`,
				planId: data.planId,
				stepId: data.stepId,
				userId: data.userId,
				metadata: data.data
			});
		});
		on("plan:step:end", (data) => {
			mgr.addSync({
				type: "plan.step.end",
				level: "info",
				summary: `Plan step completed`,
				planId: data.planId,
				stepId: data.stepId,
				userId: data.userId,
				metadata: data.data
			});
		});
		on("plan:complete", (data) => {
			mgr.addSync({
				type: "plan.complete",
				level: "info",
				summary: `Plan completed`,
				planId: data.planId,
				userId: data.userId,
				metadata: data.data
			});
		});
		on("plan:failed", (data) => {
			const errMsg = data.data?.error ?? "";
			mgr.addSync({
				type: "plan.failed",
				level: "error",
				summary: `Plan failed${errMsg ? ": " + errMsg : ""}`,
				planId: data.planId,
				userId: data.userId,
				detail: errMsg,
				metadata: data.data
			});
		});
		on("tool:start", (data) => {
			const toolName = data.data?.toolName ?? "";
			mgr.addSync({
				type: "tool.call",
				level: "info",
				summary: `Tool started: ${toolName}`,
				toolName,
				userId: data.userId,
				jobId: data.jobId,
				planId: data.planId,
				metadata: data.data
			});
		});
		on("tool:error", (data) => {
			const toolName = data.data?.toolName ?? "";
			const errMsg = data.data?.error ?? "";
			mgr.addSync({
				type: "tool.error",
				level: "error",
				summary: `Tool error: ${toolName}`,
				toolName,
				userId: data.userId,
				detail: errMsg,
				jobId: data.jobId,
				planId: data.planId,
				metadata: data.data
			});
		});
	}
	/**
	* Build a composite McpToolExecutor from all enabled MCP server configs.
	* Returns undefined if no MCP servers are configured.
	* Call this after init and assign to channel.options.toolExecutor if desired.
	*
	* Multiple MCP servers are chained as fallback: first server that has the tool wins.
	*/
	async buildMcpExecutor() {
		if (!this.mcpServerManager) return void 0;
		const servers = await this.mcpServerManager.listEnabled();
		if (servers.length === 0) return void 0;
		let executor;
		for (let i = servers.length - 1; i >= 0; i--) {
			const cfg = servers[i];
			executor = new McpToolExecutor(cfg, executor);
		}
		return executor;
	}
	/**
	* Build an AgentRunContext bound to the current Chaite instance.
	* Used by BackgroundJobManager and PlanExecutor when running background tasks.
	*/
	buildAgentRunContext(overrides) {
		const logger = this.logger;
		const storage = this.agentStorage ?? this.userStateStorage;
		const chaite = this;
		return {
			sendMessage: async (goal, options) => {
				const userMsg = {
					role: "user",
					content: [{
						type: "text",
						text: goal
					}]
				};
				const fakeEvent = {
					sender: {
						user_id: overrides?.userId ?? "agent",
						nickname: "Agent"
					},
					group: overrides?.groupId ? { group_id: overrides.groupId } : void 0
				};
				const mergedOptions = SendMessageOption.create({
					jobId: overrides?.jobId,
					skillName: overrides?.skillName,
					...options
				});
				return chaite.sendMessage(userMsg, fakeEvent, mergedOptions);
			},
			storage,
			logger,
			emitAudit: (event) => {
				chaite.emit(event.type, event);
				if (event.type === "job:progress" || event.type === "job:complete" || event.type === "job:failed") chaite.emit(event.type, event.data);
			},
			jobManager: this.backgroundJobManager
		};
	}
	getChannelsManager() {
		return this.channelsManager;
	}
	setChannelsManager(channelsManager) {
		this.channelsManager = channelsManager;
	}
	getToolsManager() {
		return this.toolsManager;
	}
	setToolsManager(toolsManager) {
		this.toolsManager = toolsManager;
	}
	getProcessorsManager() {
		return this.processorsManager;
	}
	setProcessorsManager(processorsManager) {
		this.processorsManager = processorsManager;
	}
	getChatPresetManager() {
		return this.chatPresetManager;
	}
	setChatPresetManager(chatPresetManager) {
		this.chatPresetManager = chatPresetManager;
	}
	getToolsGroupManager() {
		return this.toolsGroupManager;
	}
	setToolsGroupManager(toolsGroupManager) {
		this.toolsGroupManager = toolsGroupManager;
	}
	getTriggerManager() {
		return this.triggerManager;
	}
	setTriggerManager(triggerManager) {
		this.triggerManager = triggerManager;
	}
	getUserModeSelector() {
		return this.userModeSelector;
	}
	setUserModeSelector(userModeSelector) {
		this.userModeSelector = userModeSelector;
	}
	getUserStateStorage() {
		return this.userStateStorage;
	}
	setUserStateStorage(userStateStorage) {
		this.userStateStorage = userStateStorage;
	}
	getHistoryManager() {
		return this.historyManager;
	}
	setHistoryManager(historyManager) {
		this.historyManager = historyManager;
	}
	getLogger() {
		return this.logger;
	}
	setLogger(logger) {
		this.logger = logger;
	}
	setCloudService(cloudServiceBaseUrl) {
		this.channelsManager.setCloudService(new DefaultCloudService(cloudServiceBaseUrl, "channel"));
		this.toolsManager.setCloudService(new DefaultCloudService(cloudServiceBaseUrl, "tool"));
		this.processorsManager.setCloudService(new DefaultCloudService(cloudServiceBaseUrl, "processor"));
		this.chatPresetManager.setCloudService(new DefaultCloudService(cloudServiceBaseUrl, "chat-preset"));
		this.toolsGroupManager.setCloudService(new DefaultCloudService(cloudServiceBaseUrl, "tool-group"));
		this.triggerManager.setCloudService(new DefaultCloudService(cloudServiceBaseUrl, "trigger"));
	}
	async auth(apiKey) {
		if (!this.toolsManager.cloudService) throw new Error("Cloud service is not initialized");
		const user = await this.toolsManager.cloudService.authenticate(apiKey);
		if (user) {
			user.api_key = apiKey;
			this.channelsManager.cloudService?.setUser(user);
			this.toolsManager.cloudService?.setUser(user);
			this.processorsManager.cloudService?.setUser(user);
			this.triggerManager.cloudService?.setUser(user);
			this.chatPresetManager.cloudService?.setUser(user);
		}
	}
	getExpressApp() {
		return this.expressApp;
	}
	runApiServer(configureApp, options = {}) {
		const { app } = runServer(this.globalConfig?.getHost() || DEFAULT_HOST, this.globalConfig?.getPort() || DEFAULT_PORT, configureApp, options);
		this.expressApp = app;
		return app;
	}
};

//#endregion
//#region src/types/trigger.ts
var TriggerDTO = class TriggerDTO extends AbstractShareable {
	constructor(params) {
		super(params);
		this.modelType = "executable";
		this.status = params.status || "enabled";
		this.isOneTime = params.isOneTime || false;
	}
	status;
	isOneTime;
	fromString(str) {
		return new TriggerDTO(JSON.parse(str));
	}
	toFormatedString(verbose) {
		let base = `触发器ID: ${this.id}\n`;
		if (this.name) base += `触发器名称：${this.name}`;
		if (this.description) base += `\n触发器描述：${this.description}`;
		if (this.status) base += `\n触发器状态：${this.status}`;
		if (this.createdAt) base += `\n创建时间：${this.createdAt}`;
		if (this.updatedAt) base += `\n最后更新时间：${this.updatedAt}`;
		if (this.uploader?.username) base += `\n上传者：@${this.uploader.username}`;
		return base.trimEnd();
	}
};
var BaseTrigger = class {
	name;
	isOneTime;
	triggerExecuted = false;
	constructor(params) {
		this.name = params.name;
		this.isOneTime = params.isOneTime || false;
	}
	async register(context) {
		this.triggerExecuted = false;
		await this.registerImpl(context);
		getLogger().debug(`触发器 ${this.name} 注册成功 ${this.isOneTime ? "(一次性)" : ""}`);
	}
	async unregister() {
		await this.unregisterImpl();
		getLogger().debug(`触发器 ${this.name} 已注销`);
	}
	async checkOneTimeAndCleanup() {
		if (this.isOneTime && !this.triggerExecuted) {
			this.triggerExecuted = true;
			setTimeout(async () => {
				try {
					await this.unregister();
					await (asyncLocalStorage.getStore()?.getChaite().getTriggerManager())?.deleteInstanceByName(this.name);
					getLogger().info(`一次性触发器 ${this.name} 已执行完毕并自动删除`);
				} catch (err) {
					getLogger().error(`一次性触发器 ${this.name} 清理出错:`, err);
				}
			}, 100);
			return true;
		}
		return false;
	}
	async triggerAction(action) {
		const startedAt = Date.now();
		try {
			const context = new ChaiteContext();
			context.setChaite(Chaite.getInstance());
			await asyncLocalStorage.run(context, async () => {
				await action();
				await this.checkOneTimeAndCleanup();
			});
			Chaite.getInstance().getOperationLogManager()?.addSync({
				type: "trigger.call",
				level: "info",
				summary: `触发器执行：${this.name}`,
				triggerName: this.name,
				durationMs: Date.now() - startedAt
			});
		} catch (err) {
			getLogger().error(`触发器 ${this.name} 执行出错:`, err);
			Chaite.getInstance().getOperationLogManager()?.addSync({
				type: "trigger.error",
				level: "error",
				summary: `触发器失败：${this.name}`,
				triggerName: this.name,
				detail: err instanceof Error ? err.message : String(err),
				durationMs: Date.now() - startedAt
			});
			if (this.isOneTime) await this.checkOneTimeAndCleanup();
		}
	}
	async queryLLM(message, options) {
		const preset = options.chatPreset;
		if (preset) options = preset.sendMessageOption;
		const context = new ChaiteContext();
		context.setChaite(Chaite.getInstance());
		const res = await asyncLocalStorage.run(context, async () => {
			const channels = await Chaite.getInstance().getChannelsManager().getChannelByModel(options.model || "");
			if (channels.length > 0) {
				const channel = channels[0];
				context.channelId = channel.id;
				context.channelName = channel.name;
				context.presetId = preset?.id;
				context.presetName = preset?.name;
				const clientOptions = channel.getOptionsForModel(options.model || "");
				await clientOptions.ready();
				const client = createClient(channel.adapterType, clientOptions, context);
				options.conversationId = crypto$1.randomUUID();
				options.parentMessageId = crypto$1.randomUUID();
				return await client.sendMessage(message, options);
			}
		});
		if (!res) throw new Error("No channel found");
		return res;
	}
};
var CronTrigger = class extends BaseTrigger {
	cronExpression;
	cronJob;
	constructor(params) {
		super(params);
		this.cronExpression = params.cronExpression;
	}
	async registerImpl(context) {
		if (this.isOneTime) {
			const date = new Date(Date.now() + 1e3);
			getLogger().debug(`正在注册一次性触发器 '${this.name}'，计划执行时间: ${date.toLocaleString()}`);
			this.cronJob = src_default.scheduleJob(date, () => {
				getLogger().debug(`开始执行一次性触发器 '${this.name}'`);
				this.triggerAction(() => this.execute(context));
			}) ?? void 0;
			if (this.cronJob) getLogger().debug(`一次性触发器 '${this.name}' 注册成功，将在 ${date.toLocaleString()} 执行`);
			else getLogger().error(`一次性触发器 '${this.name}' 注册失败`);
		} else {
			getLogger().debug(`正在注册定时触发器 '${this.name}'，Cron表达式: ${this.cronExpression}`);
			this.cronJob = src_default.scheduleJob(this.cronExpression, () => {
				getLogger().debug(`开始执行定时触发器 '${this.name}'，Cron表达式: ${this.cronExpression}`);
				this.execute(context).catch((err) => {
					getLogger().error(`触发器 ${this.name} 执行出错:`, err);
				});
			}) ?? void 0;
			if (this.cronJob) {
				const nextRun = this.cronJob.nextInvocation();
				getLogger().debug(`定时触发器 '${this.name}' 注册成功，Cron表达式: ${this.cronExpression}，下次执行时间: ${nextRun?.toLocaleString()}`);
			} else getLogger().error(`定时触发器 '${this.name}' 注册失败，Cron表达式可能无效: ${this.cronExpression}`);
		}
	}
	async unregisterImpl() {
		if (this.cronJob) {
			this.cronJob.cancel();
			this.cronJob = void 0;
		}
	}
	async unregister() {
		if (this.cronJob) {
			this.cronJob.cancel();
			this.cronJob = void 0;
			getLogger().info(`触发器 ${this.name} 已取消注册`);
		}
	}
};
var EventTrigger = class extends BaseTrigger {
	bot;
	eventName;
	eventHandler;
	isRegistered = false;
	constructor(params) {
		super(params);
		this.eventName = params.eventName;
		this.bot = params.bot;
		this.eventHandler = this.handleEvent.bind(this);
	}
	async register(context) {
		if (this.isOneTime) {
			const wrappedHandler = async (...args) => {
				try {
					await this.handleEvent(...args);
					await this.unregister();
					await Chaite.getInstance().getTriggerManager().deleteInstanceByName(this.name);
				} catch (err) {
					getLogger().error(`一次性事件触发器 ${this.name} 处理出错:`, err);
					await this.unregister();
				}
			};
			this.eventHandler = wrappedHandler;
		}
	}
	async unregister() {
		if (!this.isRegistered) return;
		this.bot.off(this.eventName, this.eventHandler);
		this.isRegistered = false;
		getLogger().info(`事件触发器 ${this.name} 已注销`);
	}
};

//#endregion
//#region src/storage/driver/dialect.ts
/**
* 方言差异。
*
* 这些 storage 的表在关系意义上都不是关系数据：一个 TEXT 主键、几个为了能下推
* 过滤而提升出来的列、剩下的塞进 JSON 列，没有任何 JOIN。所以真正随数据库变化
* 的只有三件事：占位符写法、upsert 语法、建表时的类型名。收敛掉这三样，其余
* SQL 就能共用一份。
*/
const TYPES = {
	sqlite: {
		text: "TEXT",
		int: "INTEGER",
		bigint: "INTEGER",
		bool: "INTEGER",
		json: "TEXT",
		blob: "BLOB"
	},
	postgres: {
		text: "TEXT",
		int: "INTEGER",
		bigint: "BIGINT",
		bool: "INTEGER",
		json: "TEXT",
		blob: "BYTEA"
	}
};
var SqlDialect = class {
	name;
	types;
	constructor(name) {
		const types = TYPES[name];
		if (!types) throw new Error(`unknown dialect: ${name}`);
		this.name = name;
		this.types = types;
	}
	get isSqlite() {
		return this.name === "sqlite";
	}
	get isPostgres() {
		return this.name === "postgres";
	}
	columnType(logicalType) {
		const type = this.types[logicalType];
		if (!type) throw new Error(`unknown column type: ${logicalType}`);
		return type;
	}
	/** 两种方言都用双引号；保留这层是为了以后加 MySQL（反引号）。 */
	quoteId(name) {
		if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) throw new Error(`unsafe identifier: ${name}`);
		return `"${name}"`;
	}
	autoIncrementPk() {
		return this.isPostgres ? "BIGSERIAL PRIMARY KEY" : "INTEGER PRIMARY KEY AUTOINCREMENT";
	}
	/**
	* 两种方言的 ON CONFLICT 写法一致，差别只在 SQLite 还额外允许
	* INSERT OR REPLACE。统一成 ON CONFLICT，共用一份。
	*
	* @param immutable 冲突时不覆盖的列，例如代理主键
	*/
	upsert(table, columns, conflictColumn = "id", immutable = []) {
		const cols = columns.map((c) => this.quoteId(c)).join(", ");
		const placeholders = columns.map(() => "?").join(", ");
		const updates = columns.filter((c) => c !== conflictColumn && !immutable.includes(c)).map((c) => `${this.quoteId(c)} = EXCLUDED.${this.quoteId(c)}`).join(", ");
		const quotedTable = this.quoteId(table);
		const conflict = this.quoteId(conflictColumn);
		if (!updates) return `INSERT INTO ${quotedTable} (${cols}) VALUES (${placeholders}) ON CONFLICT(${conflict}) DO NOTHING`;
		return `INSERT INTO ${quotedTable} (${cols}) VALUES (${placeholders}) ON CONFLICT(${conflict}) DO UPDATE SET ${updates}`;
	}
	createTable(table, columns) {
		const defs = Object.entries(columns).map(([name, spec$7]) => {
			const opts = typeof spec$7 === "string" ? { type: spec$7 } : spec$7;
			let def = `${this.quoteId(name)} ${opts.autoIncrement ? this.autoIncrementPk() : this.columnType(opts.type ?? "text")}`;
			if (opts.pk && !opts.autoIncrement) def += " PRIMARY KEY";
			if (opts.notNull) def += " NOT NULL";
			if (opts.default !== void 0) def += ` DEFAULT ${formatDefault(opts.default)}`;
			return def;
		});
		return `CREATE TABLE IF NOT EXISTS ${this.quoteId(table)} (${defs.join(", ")})`;
	}
	createIndex(table, columns, options = {}) {
		const { name, unique = false, order } = options;
		const names = columns.map((c) => typeof c === "string" ? c : c.column);
		const indexName = name || `idx_${table}_${names.join("_")}`;
		const cols = columns.map((c) => {
			const column = typeof c === "string" ? c : c.column;
			const columnOrder = typeof c === "string" ? order : c.order ?? order;
			return `${this.quoteId(column)}${columnOrder ? ` ${columnOrder}` : ""}`;
		}).join(", ");
		return `CREATE${unique ? " UNIQUE" : ""} INDEX IF NOT EXISTS ${this.quoteId(indexName)} ON ${this.quoteId(table)} (${cols})`;
	}
};
function formatDefault(value) {
	if (typeof value === "number") return String(value);
	if (value === null) return "NULL";
	return `'${String(value).replace(/'/g, "''")}'`;
}
function createDialect(name) {
	return new SqlDialect(name);
}

//#endregion
//#region src/storage/driver/placeholders.ts
/**
* 把 `?` 占位符翻译成 Postgres 的 `$1..$n`。
*
* 这样 storage 层可以一直按 SQLite 的写法写 `?`，共用同一份 SQL 字符串，只在
* pg driver 的执行入口翻译一次——比让每条 SQL 自己去适配方言干净得多。
*
* 扫描时会跳过单引号字符串、双引号标识符、行注释和块注释，避免把字面量里的
* 问号也换掉。
*
* 注意：Postgres 的 jsonb `?` 操作符会被误判成占位符。这里 JSON 一律按 TEXT
* 存，用不到 jsonb；真要用就写成 jsonb_exists() 绕开。
*/
function toDollarPlaceholders(sql) {
	let out = "";
	let index = 0;
	let i = 0;
	while (i < sql.length) {
		const char = sql[i];
		if (char === "'") {
			const start = i;
			i++;
			while (i < sql.length) {
				if (sql[i] === "'") {
					if (sql[i + 1] === "'") {
						i += 2;
						continue;
					}
					i++;
					break;
				}
				i++;
			}
			out += sql.slice(start, i);
			continue;
		}
		if (char === "\"") {
			const start = i;
			i++;
			while (i < sql.length) {
				if (sql[i] === "\"") {
					if (sql[i + 1] === "\"") {
						i += 2;
						continue;
					}
					i++;
					break;
				}
				i++;
			}
			out += sql.slice(start, i);
			continue;
		}
		if (char === "-" && sql[i + 1] === "-") {
			const end = sql.indexOf("\n", i);
			const stop = end === -1 ? sql.length : end;
			out += sql.slice(i, stop);
			i = stop;
			continue;
		}
		if (char === "/" && sql[i + 1] === "*") {
			const end = sql.indexOf("*/", i + 2);
			const stop = end === -1 ? sql.length : end + 2;
			out += sql.slice(i, stop);
			i = stop;
			continue;
		}
		if (char === "?") {
			out += `$${++index}`;
			i++;
			continue;
		}
		out += char;
		i++;
	}
	return out;
}
/** 统计一条 SQL 里的占位符个数，用于参数个数校验。 */
function countPlaceholders(sql) {
	const match = toDollarPlaceholders(sql).match(/\$(\d+)/g);
	if (!match) return 0;
	return Math.max(...match.map((m) => Number(m.slice(1))));
}

//#endregion
//#region src/storage/logger.ts
let resolver;
function setStorageLoggerResolver(fn) {
	resolver = fn;
}
const consoleLogger = {
	debug: (...args) => console.debug(...args),
	info: (...args) => console.info(...args),
	warn: (...args) => console.warn(...args),
	error: (...args) => console.error(...args),
	trace: (...args) => console.debug(...args),
	mark: (...args) => console.info(...args)
};
function log() {
	return resolver?.() ?? consoleLogger;
}

//#endregion
//#region src/storage/driver/sqlite.ts
async function openNativeDatabase(dbPath, busyTimeout) {
	let sqlite3;
	try {
		sqlite3 = (await import("sqlite3")).default;
	} catch (error) {
		throw new Error(`SQLite 存储需要安装 sqlite3：pnpm add sqlite3
原始错误：${error instanceof Error ? error.message : String(error)}`);
	}
	return new Promise((resolve$1, reject) => {
		fs$1.mkdirSync(path.dirname(dbPath), { recursive: true });
		const db = new sqlite3.Database(dbPath, (error) => {
			if (error) return reject(error);
			db.configure("busyTimeout", busyTimeout);
			db.exec(`
        PRAGMA journal_mode = WAL;
        PRAGMA synchronous = NORMAL;
        PRAGMA foreign_keys = ON;
        PRAGMA busy_timeout = ${busyTimeout};
        `, (pragmaError) => pragmaError ? reject(pragmaError) : resolve$1(db));
		});
	});
}
/**
* SQLite driver。
*
* SQLite 全库只有一个写锁，并发写会直接撞上 SQLITE_BUSY，所以这里自己把写入
* 串起来：一个专用的 writer 连接 + 三档优先级队列，读取走另一条连接绕开队列。
* 这套东西 chatgpt-plugin 里已经跑了很久，karin 那份拷贝没有——收进 chaite
* 就是为了让两边都拿到。
*
* **串行化只在单个实例内生效。** 同一个文件被构造出两个 SqliteDriver 时，两个
* 队列互不知情，最终还是退回 WAL + busy_timeout 去扛。DriverRegistry 每个文件
* 只建一个实例，走注册表就没问题；绕过注册表自己 new 的话，这一层保证就没了。
*/
var SqliteDriver = class {
	dialect = createDialect("sqlite");
	dbPath;
	busyTimeout;
	slowQueryMs;
	queues = {
		high: [],
		normal: [],
		low: []
	};
	writerReady;
	readerReady;
	readyPromise;
	writerActive = false;
	busyCount = 0;
	/**
	* open -> closing -> closed。
	*
	* 只有一个布尔量不够：close() 先置位再等队列排空，中间这段时间里新的
	* run()/get() 如果不被拦下，就会排到一个即将被关掉的连接上，或者留下一个
	* 永远不会完成的 Promise。
	*/
	state = "open";
	closePromise = null;
	constructor(dbPath, options = {}) {
		this.dbPath = path.resolve(dbPath);
		this.busyTimeout = options.busyTimeout ?? 5e3;
		this.slowQueryMs = options.slowQueryMs ?? 500;
		this.writerReady = openNativeDatabase(this.dbPath, this.busyTimeout);
		this.readerReady = this.writerReady.then(() => openNativeDatabase(this.dbPath, this.busyTimeout));
		this.readyPromise = Promise.all([this.writerReady, this.readerReady]);
	}
	get name() {
		return `sqlite:${path.basename(this.dbPath)}`;
	}
	get queueDepth() {
		return this.queues.high.length + this.queues.normal.length + this.queues.low.length;
	}
	async ready() {
		await this.readyPromise;
	}
	/**
	* 关闭中/已关闭就别再收活了，早失败好过半路连接被抽走。
	*
	* 返回 Error 而不是直接抛：driver 的其他方法一律以 rejected promise 报错，
	* 这里同步抛会让调用方要写两种错误处理。
	*/
	closedError(operation) {
		if (this.state === "open") return null;
		return /* @__PURE__ */ new Error(`[SQLite:${this.name}] driver is ${this.state}, refusing ${operation}`);
	}
	enqueue(task, options = {}) {
		const refused = this.closedError(options.label || "write");
		if (refused) return Promise.reject(refused);
		const { priority = "normal", label = "write" } = options;
		const queuedAt = Date.now();
		return new Promise((resolve$1, reject) => {
			const item = {
				task,
				label,
				queuedAt,
				resolve: resolve$1,
				reject
			};
			(this.queues[priority] ?? this.queues.normal).push(item);
			this.drain();
		});
	}
	async drain() {
		if (this.writerActive) return;
		const item = this.queues.high.shift() || this.queues.normal.shift() || this.queues.low.shift();
		if (!item) return;
		this.writerActive = true;
		const waitMs = Date.now() - item.queuedAt;
		if (waitMs >= this.slowQueryMs) log().warn(`[SQLite:${this.name}] writer wait ${waitMs}ms (${item.label}), queue=${this.queueDepth}`);
		const startedAt = Date.now();
		try {
			const db = await this.writerReady;
			item.resolve(await item.task(db));
		} catch (error) {
			if (error?.code === "SQLITE_BUSY") {
				this.busyCount++;
				log().warn(`[SQLite:${this.name}] SQLITE_BUSY #${this.busyCount} (${item.label})`);
			}
			item.reject(error);
		} finally {
			const duration = Date.now() - startedAt;
			if (duration >= this.slowQueryMs) log().warn(`[SQLite:${this.name}] slow write ${duration}ms (${item.label})`);
			this.writerActive = false;
			queueMicrotask(() => void this.drain());
		}
	}
	/** 读取直接打在 reader 连接上，绕开写入队列。 */
	async read(method, sql, params) {
		const refused = this.closedError(method);
		if (refused) throw refused;
		const db = await this.readerReady;
		const startedAt = Date.now();
		try {
			return await new Promise((resolve$1, reject) => {
				const callback = (error, result) => error ? reject(error) : resolve$1(result);
				if (method === "get") db.get(sql, params, callback);
				else db.all(sql, params, callback);
			});
		} catch (error) {
			if (error?.code === "SQLITE_BUSY") {
				this.busyCount++;
				log().warn(`[SQLite:${this.name}] SQLITE_BUSY #${this.busyCount} (${method})`);
			}
			throw error;
		} finally {
			const duration = Date.now() - startedAt;
			if (duration >= this.slowQueryMs) log().warn(`[SQLite:${this.name}] slow ${method} ${duration}ms`);
		}
	}
	get(sql, params = []) {
		return this.read("get", sql, params);
	}
	all(sql, params = []) {
		return this.read("all", sql, params);
	}
	run(sql, params = [], options = {}) {
		return this.enqueue((db) => new Promise((resolve$1, reject) => {
			db.run(sql, params, function(error) {
				if (error) reject(error);
				else resolve$1({
					lastID: this.lastID,
					changes: this.changes
				});
			});
		}), {
			...options,
			label: options.label || sql.trim().split(/\s+/, 2).join(" ")
		});
	}
	exec(sql, options = {}) {
		return this.enqueue((db) => new Promise((resolve$1, reject) => db.exec(sql, (error) => error ? reject(error) : resolve$1())), {
			label: "exec",
			...options
		});
	}
	transaction(work, options = {}) {
		return this.enqueue(async (db) => {
			const run = (sql, params = []) => new Promise((resolve$1, reject) => {
				db.run(sql, params, function(error) {
					if (error) reject(error);
					else resolve$1({
						lastID: this.lastID,
						changes: this.changes
					});
				});
			});
			const get = (sql, params = []) => new Promise((resolve$1, reject) => db.get(sql, params, (error, row) => error ? reject(error) : resolve$1(row)));
			const all = (sql, params = []) => new Promise((resolve$1, reject) => db.all(sql, params, (error, rows) => error ? reject(error) : resolve$1(rows)));
			await run("BEGIN IMMEDIATE");
			try {
				const result = await work({
					get,
					all,
					run
				});
				await run("COMMIT");
				return result;
			} catch (error) {
				try {
					await run("ROLLBACK");
				} catch (rollbackError) {
					log().warn(`[SQLite:${this.name}] rollback failed: ${rollbackError instanceof Error ? rollbackError.message : String(rollbackError)}`);
				}
				throw error;
			}
		}, {
			...options,
			label: options.label || "transaction"
		});
	}
	/** 库文件加上 WAL/SHM 的总大小。 */
	fileSize() {
		let total = 0;
		for (const suffix of [
			"",
			"-wal",
			"-shm"
		]) try {
			total += fs$1.statSync(this.dbPath + suffix).size;
		} catch {}
		return total;
	}
	/**
	* 回收删除后留下的空闲页。
	*
	* 只能用整库 VACUUM：即使把 auto_vacuum 设成 INCREMENTAL（而且必须设在
	* journal_mode=WAL 之前，否则会被静默忽略），PRAGMA incremental_vacuum 在
	* WAL 下也几乎回收不到东西。
	*
	* VACUUM 本身很快，但会重写整个数据库文件，期间独占写锁，并且临时需要约等于
	* 库大小的额外磁盘空间。
	*/
	async vacuum({ minFreePages = 0 } = {}) {
		const before = this.fileSize();
		const freePages = (await this.get("PRAGMA freelist_count", []))?.freelist_count || 0;
		if (freePages < minFreePages) return {
			name: this.name,
			path: this.dbPath,
			skipped: "free-pages",
			freePages,
			before,
			after: before,
			ms: 0
		};
		try {
			const stat$2 = fs$1.statfsSync(path.dirname(this.dbPath));
			const available = stat$2.bavail * stat$2.bsize;
			if (available < before * 2) return {
				name: this.name,
				path: this.dbPath,
				skipped: "disk-space",
				freePages,
				before,
				after: before,
				ms: 0,
				available
			};
		} catch {}
		const startedAt = Date.now();
		let attempt = 0;
		for (;;) try {
			await this.exec("VACUUM", {
				priority: "low",
				label: "vacuum"
			});
			break;
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			if (!(error?.code === "SQLITE_BUSY" || /database is locked/i.test(message)) || ++attempt >= 3) throw error;
			log().warn(`[SQLite:${this.name}] vacuum busy, retry ${attempt}/3`);
			await new Promise((resolve$1) => setTimeout(resolve$1, 2e3 * attempt));
		}
		try {
			await this.exec("PRAGMA wal_checkpoint(TRUNCATE)", {
				priority: "low",
				label: "vacuum checkpoint"
			});
		} catch (error) {
			log().warn(`[SQLite:${this.name}] post-vacuum checkpoint failed: ${error instanceof Error ? error.message : String(error)}`);
		}
		const after = this.fileSize();
		const ms = Date.now() - startedAt;
		log().info(`[SQLite:${this.name}] vacuum reclaimed ${((before - after) / 1024 / 1024).toFixed(1)} MiB in ${ms}ms`);
		return {
			name: this.name,
			path: this.dbPath,
			freePages,
			before,
			after,
			ms
		};
	}
	/**
	* 关闭连接。重复调用会等同一个 Promise，而不是第二个调用方立刻拿到 resolve
	* 却其实还没关完。
	*/
	async close() {
		if (this.closePromise) return this.closePromise;
		if (this.state === "closed") return;
		this.state = "closing";
		this.closePromise = (async () => {
			while (this.writerActive || this.queueDepth > 0) await new Promise((resolve$1) => setTimeout(resolve$1, 10));
			const writer = await this.writerReady;
			const reader = await this.readerReady;
			await new Promise((resolve$1, reject) => reader.close((error) => error ? reject(error) : resolve$1()));
			await new Promise((resolve$1, reject) => writer.run("PRAGMA wal_checkpoint(PASSIVE)", [], (error) => error ? reject(error) : resolve$1()));
			await new Promise((resolve$1, reject) => writer.close((error) => error ? reject(error) : resolve$1()));
			this.state = "closed";
		})();
		return this.closePromise;
	}
};

//#endregion
//#region src/storage/driver/postgres.ts
/**
* Postgres driver。
*
* 和 SQLite 那边最大的不同：这里不需要写者队列。SQLite 全库只有一个写锁，所以
* 必须自己把写入串起来；Postgres 有 MVCC 和真正的连接池，串行化反而会白白限制
* 吞吐，并发控制整个交给 pg.Pool。
*
* SQL 仍按 `?` 书写，在执行入口统一翻译成 $1..$n，storage 层不用关心方言。
*/
var PostgresDriver = class {
	dialect = createDialect("postgres");
	options;
	pool;
	slowQueryMs;
	closed = false;
	constructor(options, pool) {
		this.options = options;
		this.pool = pool;
		this.slowQueryMs = options.slowQueryMs ?? 500;
	}
	get name() {
		return `postgres:${this.options.database}`;
	}
	async ready() {
		(await this.pool.connect()).release();
	}
	async query(sql, params) {
		const startedAt = Date.now();
		try {
			return await this.pool.query(toDollarPlaceholders(sql), params);
		} finally {
			const duration = Date.now() - startedAt;
			if (duration >= this.slowQueryMs) log().warn(`[pg] slow query ${duration}ms: ${sql.trim().slice(0, 120)}`);
		}
	}
	async get(sql, params = []) {
		return (await this.query(sql, params)).rows[0];
	}
	async all(sql, params = []) {
		return (await this.query(sql, params)).rows;
	}
	/**
	* lastID 只在显式写了 RETURNING id 时才有值。SQLite 的 this.lastID 在
	* Postgres 没有对应物，调用方不该依赖它。
	*/
	async run(sql, params = []) {
		const result = await this.query(sql, params);
		return {
			changes: result.rowCount ?? 0,
			lastID: result.rows?.[0]?.id
		};
	}
	/** exec 用来跑建表之类的多语句脚本，本身不带参数，所以不翻译占位符。 */
	async exec(sql) {
		await this.pool.query(sql);
	}
	async transaction(work) {
		const client = await this.pool.connect();
		const run = async (sql, params = []) => {
			const result = await client.query(toDollarPlaceholders(sql), params);
			return {
				changes: result.rowCount ?? 0,
				lastID: result.rows?.[0]?.id
			};
		};
		const get = async (sql, params = []) => (await client.query(toDollarPlaceholders(sql), params)).rows[0];
		const all = async (sql, params = []) => (await client.query(toDollarPlaceholders(sql), params)).rows;
		try {
			await client.query("BEGIN");
			const result = await work({
				get,
				all,
				run
			});
			await client.query("COMMIT");
			return result;
		} catch (error) {
			try {
				await client.query("ROLLBACK");
			} catch (rollbackError) {
				log().warn(`[pg] rollback failed: ${rollbackError instanceof Error ? rollbackError.message : String(rollbackError)}`);
			}
			throw error;
		} finally {
			client.release();
		}
	}
	async close() {
		if (this.closed) return;
		this.closed = true;
		await this.pool.end();
	}
};
/** pg 是可选依赖，只有真的选了 postgres 才需要装。 */
async function createPostgresDriver(options) {
	let pg;
	try {
		pg = (await import("pg")).default;
	} catch (error) {
		throw new Error(`使用 postgres 存储需要先安装 pg：pnpm add pg
原始错误：${error instanceof Error ? error.message : String(error)}`);
	}
	const pool = new pg.Pool({
		host: options.host || "127.0.0.1",
		port: options.port || 5432,
		database: options.database,
		user: options.username,
		password: options.password,
		max: options.pool?.max ?? 10,
		idleTimeoutMillis: options.pool?.idle ?? 1e4,
		connectionTimeoutMillis: options.pool?.acquire ?? 3e4,
		ssl: options.ssl ?? false
	});
	pool.on("error", (error) => log().error(`[pg] idle client error: ${error.message}`));
	const driver = new PostgresDriver(options, pool);
	try {
		await driver.ready();
	} catch (error) {
		await pool.end().catch(() => {});
		throw error;
	}
	return driver;
}

//#endregion
//#region src/storage/driver/registry.ts
/**
* driver 注册表。
*
* 逻辑上有三个库：main（渠道、预设、工具等）、history（对话历史）、
* operation_logs（操作日志）。SQLite 下它们是三个文件——历史库会长到几百 MB，
* 拆开是为了让 VACUUM 只重写真正需要的那个；Postgres 下共用一个连接池，靠表名
* 区分就够了，再开三个池只是浪费连接数。
*
* 调用方只认这三个逻辑名，不关心背后是文件还是连接池。
*/
const SQLITE_FILES = {
	main: "data.db",
	history: "history.db",
	operation_logs: "operation_logs.db"
};
var DriverRegistry = class {
	drivers = /* @__PURE__ */ new Map();
	initialized = false;
	initPromise = null;
	closePromise = null;
	/**
	* 初始化。并发调用会共用同一个 Promise——否则两个调用方都能通过
	* `initialized === false`，各开一套连接，后完成的那个把前一套从 Map 里顶掉，
	* 顶掉的连接就此泄漏。
	*
	* 中途失败会把这一轮已经建好的 driver 全部关掉再抛出，不留下半初始化状态；
	* initialized 仍为 false，调用方可以修好配置后重试。
	*/
	async init(options) {
		if (this.initialized) return;
		if (this.initPromise) return this.initPromise;
		this.initPromise = this.doInit(options).then(() => {
			this.initialized = true;
		}).finally(() => {
			this.initPromise = null;
		});
		return this.initPromise;
	}
	async doInit(options) {
		const opened = [];
		const staged = /* @__PURE__ */ new Map();
		try {
			if (options.dialect === "sqlite") for (const name of Object.keys(SQLITE_FILES)) {
				const driver = new SqliteDriver(path.join(options.dataDir, SQLITE_FILES[name]), {
					busyTimeout: options.busyTimeout,
					slowQueryMs: options.slowQueryMs
				});
				opened.push(driver);
				await driver.ready();
				staged.set(name, driver);
			}
			else if (options.dialect === "postgres") {
				const shared = await createPostgresDriver(options);
				opened.push(shared);
				for (const name of Object.keys(SQLITE_FILES)) staged.set(name, shared);
			} else {
				const dialect = options.dialect;
				throw new Error(`不支持的数据库方言：${dialect}，可选值：sqlite、postgres`);
			}
		} catch (error) {
			for (const driver of new Set(opened)) await driver.close().catch(() => {});
			throw error;
		}
		for (const [name, driver] of staged) this.drivers.set(name, driver);
	}
	get(name) {
		const driver = this.drivers.get(name);
		if (!driver) throw new Error(`driver '${name}' 尚未初始化，请先调用 init()`);
		return driver;
	}
	isInitialized() {
		return this.initialized;
	}
	/** 列出去重后的 driver。Postgres 下三个逻辑库共用一个实例。 */
	listUnique() {
		return [...new Set(this.drivers.values())];
	}
	/** 关闭全部连接。重复调用共用同一个 Promise。 */
	async close() {
		if (this.closePromise) return this.closePromise;
		this.closePromise = (async () => {
			for (const driver of this.listUnique()) await driver.close();
			this.drivers.clear();
			this.initialized = false;
		})().finally(() => {
			this.closePromise = null;
		});
		return this.closePromise;
	}
	/** 仅供测试：注入一个现成的 driver。 */
	register(name, driver) {
		this.drivers.set(name, driver);
		this.initialized = true;
	}
};
/** 进程级默认注册表。宿主插件一般用这个就够了。 */
const drivers = new DriverRegistry();

//#endregion
//#region src/storage/driver/introspect.ts
/**
* 模式自省。两种方言问法不同，但调用方不该关心。
*
* 抽出来是因为有两处都要用：storage 初始化时补列，迁移工具决定搬哪些列。
*/
/** 这张表在不在。 */
async function tableExists(driver, table) {
	if (driver.dialect.isPostgres) {
		const row$1 = await driver.get("SELECT COUNT(*) AS \"count\" FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = ?", [table]);
		return Number(row$1?.count || 0) > 0;
	}
	const row = await driver.get("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?", [table]);
	return Boolean(row);
}
/** 表上现有的列名。表不存在时返回空集合。 */
async function listColumns(driver, table) {
	if (driver.dialect.isPostgres) {
		const rows$1 = await driver.all("SELECT column_name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = ?", [table]);
		return new Set(rows$1.map((r) => r.column_name));
	}
	const rows = await driver.all(`PRAGMA table_info(${driver.dialect.quoteId(table)})`, []);
	return new Set(rows.map((r) => r.name));
}

//#endregion
//#region src/storage/sql_storage.ts
/**
* 和宿主插件里原有的 generateId 保持同样的形状，避免迁移后新旧 id 风格不一致。
*/
function generateId() {
	return Date.now().toString(36) + Math.random().toString(36).substring(2, 15);
}
/**
* 「键值表 + 提升列」的公共实现。
*
* 宿主插件里的九个 storage 在关系意义上都不是关系数据：一个 TEXT 主键、几个为了
* 能下推过滤而提升出来的列、剩下的塞进 JSON 列，一个 JOIN 都没有。所以这里不引
* ORM——ORM 的价值在关系映射和查询组合，这套代码一样都用不上。
*
* 子类只需要给出一份 TableSpec，七个 ChaiteStorage 方法由这里统一实现，SQL 一份，
* 方言差异由 driver 兜住。
*/
var SqlKvStorage = class extends ChaiteStorage {
	driver;
	spec;
	table;
	keyColumn;
	initialized = false;
	initPromise = null;
	constructor(driver, spec$7) {
		super();
		this.driver = driver;
		this.spec = spec$7;
		this.table = spec$7.table;
		this.keyColumn = spec$7.keyColumn || "id";
	}
	get dialect() {
		return this.driver.dialect;
	}
	/**
	* 建表与索引。重复调用是安全的。
	*
	* **子类不要覆盖这个方法**，要加初始化步骤请覆盖 afterInitialize()。
	* 覆盖 initialize() 并在里面 `await super.initialize()` 会有竞态：基类返回时
	* initialized 已经是 true，此时另一个并发的 ensureInitialized() 会立刻放行，
	* 而子类那部分（建唯一索引之类）还没跑完。
	*/
	async initialize() {
		if (this.initialized) return;
		if (this.initPromise) return this.initPromise;
		this.initPromise = (async () => {
			await this.driver.exec(this.dialect.createTable(this.table, this.spec.columns));
			await this.reconcileColumns();
			for (const index of this.spec.indexes || []) await this.driver.exec(this.dialect.createIndex(this.table, index.columns, index));
			await this.afterInitialize();
			this.initialized = true;
		})().catch((error) => {
			this.initPromise = null;
			throw error;
		});
		return this.initPromise;
	}
	/**
	* 建表之后、标记就绪之前的钩子。子类在这里做额外的模式调整。
	* 抛错会让整次 initialize 失败并允许重试。
	*/
	async afterInitialize() {}
	/**
	* 给老表补上新增的列。
	*
	* CREATE TABLE IF NOT EXISTS 对已存在的表是空操作，不会补列。于是从更早版本
	* 升上来的库里，表可能缺某几列，而写入路径会把当前全部列都列进 INSERT，
	* 运行时直接报 "no column named ..." / "column does not exist"。
	*
	* 这里对比实际列和 spec，把缺的 ALTER TABLE ADD COLUMN 补回去。
	*
	* 两个做不到的情况会告警而不是硬失败——继续跑总比因为一次模式差异起不来好：
	* - 主键列缺失：两种方言都不允许事后加主键，通常意味着这张表根本不是我们的
	* - NOT NULL 且没有默认值：已有行无法填充，只能降级成可空
	*/
	async reconcileColumns() {
		const existing = await listColumns(this.driver, this.table);
		if (existing.size === 0) return;
		for (const [name, raw] of Object.entries(this.spec.columns)) {
			if (existing.has(name)) continue;
			const opts = typeof raw === "string" ? { type: raw } : raw;
			if (opts.pk || opts.autoIncrement) {
				log().error(`[Storage] ${this.table} 缺少主键列 ${name}，无法通过 ALTER TABLE 补上。这张表大概不是本存储层创建的，请人工核对。`);
				continue;
			}
			let definition = `${this.dialect.quoteId(name)} ${this.dialect.columnType(opts.type ?? "text")}`;
			if (opts.default !== void 0) definition += ` DEFAULT ${typeof opts.default === "number" ? opts.default : `'${String(opts.default).replace(/'/g, "''")}'`}`;
			if (opts.notNull && opts.default === void 0) log().warn(`[Storage] ${this.table}.${name} 声明为 NOT NULL 但没有默认值，已有行无法填充，补列时降级为可空`);
			else if (opts.notNull) definition += " NOT NULL";
			await this.driver.exec(`ALTER TABLE ${this.dialect.quoteId(this.table)} ADD COLUMN ${definition}`);
			log().info(`[Storage] ${this.table}: 补上缺失的列 ${name}`);
		}
	}
	async ensureInitialized() {
		if (!this.initialized) await this.initialize();
	}
	q(name) {
		return this.dialect.quoteId(name);
	}
	orderClause() {
		if (!this.spec.orderBy) return "";
		const [column, direction = "ASC"] = this.spec.orderBy.split(/\s+/);
		const dir = direction.toUpperCase() === "DESC" ? "DESC" : "ASC";
		return ` ORDER BY ${this.q(column)} ${dir}`;
	}
	async getItem(key) {
		await this.ensureInitialized();
		const row = await this.driver.get(`SELECT * FROM ${this.q(this.table)} WHERE ${this.q(this.keyColumn)} = ?`, [key]);
		return row ? this.spec.fromRecord(row) : null;
	}
	async setItem(id, value) {
		await this.ensureInitialized();
		const key = id || generateId();
		const record = this.spec.toRecord(value, key);
		record[this.keyColumn] = key;
		const columns = Object.keys(record);
		const sql = this.dialect.upsert(this.table, columns, this.keyColumn, this.spec.immutableColumns || []);
		await this.driver.run(sql, columns.map((c) => record[c]));
		return key;
	}
	async removeItem(key) {
		await this.ensureInitialized();
		await this.driver.run(`DELETE FROM ${this.q(this.table)} WHERE ${this.q(this.keyColumn)} = ?`, [key]);
	}
	async listItems() {
		await this.ensureInitialized();
		return (await this.driver.all(`SELECT * FROM ${this.q(this.table)}${this.orderClause()}`, [])).map((row) => this.spec.fromRecord(row)).filter((item) => Boolean(item));
	}
	/** 能下推的条件走 SQL，其余在内存里过滤。 */
	async listItemsByEqFilter(filter) {
		await this.ensureInitialized();
		if (!filter || Object.keys(filter).length === 0) return this.listItems();
		const clauses = [];
		const params = [];
		const residual = {};
		for (const [field, value] of Object.entries(filter)) if (this.isFilterable(field)) {
			clauses.push(`${this.q(field)} = ?`);
			params.push(this.normalize(field, value));
		} else residual[field] = value;
		const where = clauses.length ? ` WHERE ${clauses.join(" AND ")}` : "";
		const items = (await this.driver.all(`SELECT * FROM ${this.q(this.table)}${where}${this.orderClause()}`, params)).map((row) => this.spec.fromRecord(row)).filter((item) => Boolean(item));
		const entries = Object.entries(residual);
		if (entries.length === 0) return items;
		return items.filter((item) => entries.every(([key, value]) => item[key] === value));
	}
	async listItemsByInQuery(query) {
		await this.ensureInitialized();
		if (!Array.isArray(query) || query.length === 0) return this.listItems();
		if (query.some(({ values }) => Array.isArray(values) && values.length === 0)) return [];
		const clauses = [];
		const params = [];
		const residual = [];
		for (const { field, values } of query) {
			if (!Array.isArray(values)) continue;
			if (this.isFilterable(field)) {
				clauses.push(`${this.q(field)} IN (${values.map(() => "?").join(", ")})`);
				params.push(...values.map((value) => this.normalize(field, value)));
			} else residual.push({
				field,
				values
			});
		}
		const where = clauses.length ? ` WHERE ${clauses.join(" AND ")}` : "";
		let items = (await this.driver.all(`SELECT * FROM ${this.q(this.table)}${where}${this.orderClause()}`, params)).map((row) => this.spec.fromRecord(row)).filter((item) => Boolean(item));
		for (const { field, values } of residual) items = items.filter((item) => values.includes(item[field]));
		return items;
	}
	async clear() {
		await this.ensureInitialized();
		await this.driver.run(`DELETE FROM ${this.q(this.table)}`, []);
	}
	/**
	* 故意什么都不做。
	*
	* 一个 driver 是被多个 storage 共用的（Postgres 下更是共用同一个连接池），
	* 任何一个 storage 关掉它，其余的就全断了。连接的生命周期归 DriverRegistry
	* 管，进程退出时统一关闭。
	*/
	async close() {}
	isFilterable(field) {
		return (this.spec.filterable || []).includes(field);
	}
	/** 过滤值归一：数值列用 Number，布尔列用 0/1，与建表时的存储表示对齐。 */
	normalize(field, value) {
		if ((this.spec.numeric || []).includes(field)) return Number(value);
		if ((this.spec.boolean || []).includes(field)) return value ? 1 : 0;
		return value;
	}
};
/** JSON 列的读写。存坏了就当空值，不要让一条脏数据把整个列表查询打挂。 */
function parseJson(value, fallback) {
	if (value === null || value === void 0 || value === "") return fallback;
	if (typeof value === "object") return value;
	try {
		return JSON.parse(String(value));
	} catch {
		return fallback;
	}
}
function stringifyJson(value) {
	if (value === null || value === void 0) return null;
	return JSON.stringify(value);
}

//#endregion
//#region src/storage/sql/shareable.ts
/**
* 绝大多数可分享实体（渠道、预设、工具、处理器、触发器）都继承 AbstractShareable，
* 表结构里因此有一整组完全相同的列。抽出来避免五份拷贝各自漂移。
*/
const SHAREABLE_COLUMNS = {
	cloudId: { type: "int" },
	createdAt: { type: "text" },
	updatedAt: { type: "text" },
	md5: { type: "text" },
	embedded: {
		type: "bool",
		default: 0
	},
	uploader: { type: "json" }
};
/** 写入时统一打时间戳：首次写入补 createdAt，每次写入刷新 updatedAt。 */
function stampTimestamps(entity) {
	if (!entity.createdAt) entity.createdAt = (/* @__PURE__ */ new Date()).toISOString();
	entity.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
	return entity;
}
/** 把 record 里的公共字段读回实体形状。 */
function readShareable(record) {
	return {
		id: record.id,
		name: record.name,
		description: record.description,
		cloudId: record.cloudId,
		createdAt: record.createdAt,
		updatedAt: record.updatedAt,
		md5: record.md5,
		embedded: Boolean(record.embedded)
	};
}
/** 把实体的公共字段写成 record 形状。 */
function writeShareable(entity) {
	return {
		name: entity.name || "",
		description: entity.description || "",
		cloudId: entity.cloudId || null,
		createdAt: entity.createdAt || "",
		updatedAt: entity.updatedAt || "",
		md5: entity.md5 || "",
		embedded: entity.embedded ? 1 : 0
	};
}

//#endregion
//#region src/storage/sql/base64_image.ts
/**
* 判断是不是图片数据，但不用正则。
*
* V8 的正则引擎在超长字符串上可能把自己的栈撑爆——尤其是非法字符出现在靠近
* 末尾的位置时，而这里的输入可能是几 MB 的 Base64。
*
* 行为刻意保持宽松，和改造前一致：若干个 Base64 字母表字符，末尾最多两个补位号。
*/
function isBase64Image(value) {
	if (!value || typeof value !== "string") return false;
	if (value.startsWith("data:image/")) return true;
	let contentEnd = value.length;
	if (value.charCodeAt(contentEnd - 1) === 61) contentEnd--;
	if (contentEnd > 0 && value.charCodeAt(contentEnd - 1) === 61) contentEnd--;
	if (contentEnd === 0) return false;
	for (let index = 0; index < contentEnd; index++) {
		const code = value.charCodeAt(index);
		if (!(code >= 65 && code <= 90 || code >= 97 && code <= 122 || code >= 48 && code <= 57 || code === 43 || code === 47)) return false;
	}
	for (let index = contentEnd; index < value.length; index++) if (value.charCodeAt(index) !== 61) return false;
	return true;
}

//#endregion
//#region src/storage/sql/tables.ts
/** 可分享实体共有的那组列（渠道、预设、工具、处理器、触发器）。 */
const SHAREABLE_COLUMNS$1 = {
	cloudId: { type: "int" },
	createdAt: { type: "text" },
	updatedAt: { type: "text" },
	md5: { type: "text" },
	embedded: {
		type: "bool",
		default: 0
	},
	uploader: { type: "json" }
};
/** 工具和触发器除 isOneTime 外结构完全一致。 */
const EXECUTABLE_COLUMNS = {
	id: {
		type: "text",
		pk: true
	},
	name: {
		type: "text",
		notNull: true
	},
	description: { type: "text" },
	modelType: { type: "text" },
	code: { type: "text" },
	status: { type: "text" },
	permission: { type: "text" },
	...SHAREABLE_COLUMNS$1
};
const CHANNELS = {
	database: "main",
	table: "channels",
	keyColumn: "id",
	columns: {
		id: {
			type: "text",
			pk: true
		},
		name: {
			type: "text",
			notNull: true
		},
		description: { type: "text" },
		adapterType: {
			type: "text",
			notNull: true
		},
		type: {
			type: "text",
			notNull: true
		},
		weight: {
			type: "int",
			default: 1
		},
		priority: {
			type: "int",
			default: 0
		},
		status: {
			type: "text",
			default: "enabled"
		},
		disabledReason: { type: "text" },
		models: { type: "json" },
		options: { type: "json" },
		statistics: { type: "json" },
		...SHAREABLE_COLUMNS$1,
		extra: { type: "json" }
	}
};
const CHAT_PRESETS = {
	database: "main",
	table: "chat_presets",
	keyColumn: "id",
	columns: {
		id: {
			type: "text",
			pk: true
		},
		name: {
			type: "text",
			notNull: true
		},
		description: { type: "text" },
		prefix: {
			type: "text",
			notNull: true
		},
		local: {
			type: "bool",
			default: 1
		},
		namespace: { type: "text" },
		sendMessageOption: {
			type: "json",
			notNull: true
		},
		...SHAREABLE_COLUMNS$1,
		extraData: { type: "json" }
	}
};
const TOOLS = {
	database: "main",
	table: "tools",
	keyColumn: "id",
	columns: {
		...EXECUTABLE_COLUMNS,
		extraData: { type: "json" }
	}
};
const TRIGGERS = {
	database: "main",
	table: "triggers",
	keyColumn: "id",
	columns: {
		...EXECUTABLE_COLUMNS,
		isOneTime: { type: "bool" },
		extraData: { type: "json" }
	}
};
const PROCESSORS = {
	database: "main",
	table: "processors",
	keyColumn: "id",
	columns: {
		id: {
			type: "text",
			pk: true
		},
		name: {
			type: "text",
			notNull: true
		},
		description: { type: "text" },
		type: {
			type: "text",
			notNull: true
		},
		code: { type: "text" },
		...SHAREABLE_COLUMNS$1,
		extraData: { type: "json" }
	}
};
const TOOLS_GROUPS = {
	database: "main",
	table: "tools_groups",
	keyColumn: "id",
	columns: {
		id: {
			type: "text",
			pk: true
		},
		name: {
			type: "text",
			notNull: true
		},
		description: { type: "text" },
		toolIds: {
			type: "json",
			notNull: true
		},
		isDefault: {
			type: "bool",
			default: 0
		},
		createdAt: { type: "text" },
		updatedAt: { type: "text" }
	}
};
const USER_STATES = {
	database: "main",
	table: "user_states",
	keyColumn: "userId",
	uniqueIndex: {
		columns: ["userId"],
		name: "uniq_user_states_userId",
		unique: true
	},
	columns: {
		id: {
			type: "text",
			pk: true
		},
		userId: {
			type: "text",
			notNull: true
		},
		nickname: { type: "text" },
		card: { type: "text" },
		conversations: {
			type: "json",
			notNull: true
		},
		settings: {
			type: "json",
			notNull: true
		},
		current: {
			type: "json",
			notNull: true
		},
		updatedAt: { type: "bigint" }
	}
};
const MCP_SERVERS = {
	database: "main",
	table: "mcp_servers",
	keyColumn: "id",
	columns: {
		id: {
			type: "text",
			pk: true
		},
		name: {
			type: "text",
			notNull: true
		},
		enabled: {
			type: "bool",
			notNull: true,
			default: 1
		},
		updatedAt: {
			type: "bigint",
			notNull: true
		},
		payload: {
			type: "json",
			notNull: true
		}
	}
};
const HISTORY = {
	database: "history",
	table: "history",
	keyColumn: "id",
	columns: {
		id: {
			type: "text",
			pk: true
		},
		parentId: { type: "text" },
		conversationId: { type: "text" },
		role: { type: "text" },
		messageData: { type: "json" },
		createdAt: { type: "text" }
	}
};
const OPERATION_LOGS = {
	database: "operation_logs",
	table: "operation_logs",
	keyColumn: "id",
	columns: {
		id: {
			type: "text",
			pk: true
		},
		timestamp: {
			type: "bigint",
			notNull: true
		},
		type: {
			type: "text",
			notNull: true
		},
		level: {
			type: "text",
			notNull: true
		},
		userId: { type: "text" },
		groupId: { type: "text" },
		channelId: { type: "text" },
		model: { type: "text" },
		presetId: { type: "text" },
		payload: {
			type: "json",
			notNull: true
		}
	}
};
/** chaite 自己管的全部表。宿主有额外的表可以自己追加。 */
const CHAITE_TABLES = [
	CHANNELS,
	CHAT_PRESETS,
	TOOLS,
	TRIGGERS,
	PROCESSORS,
	TOOLS_GROUPS,
	USER_STATES,
	MCP_SERVERS,
	HISTORY,
	OPERATION_LOGS
];

//#endregion
//#region src/storage/sql/channel_storage.ts
const spec = {
	table: CHANNELS.table,
	columns: CHANNELS.columns,
	indexes: [{ columns: ["type"] }, { columns: ["status"] }],
	filterable: [
		"id",
		"name",
		"description",
		"adapterType",
		"type",
		"status",
		"cloudId",
		"weight",
		"priority",
		"embedded"
	],
	numeric: ["weight", "priority"],
	boolean: ["embedded"],
	toRecord(channel, id) {
		const { id: _ignored, name, description, adapterType, type, weight, priority, status, disabledReason, models, options, statistics, uploader, cloudId, createdAt, updatedAt, md5, embedded,...rest } = channel;
		return {
			id,
			name: name || "",
			description: description || "",
			adapterType: adapterType || type || "",
			type: type || "",
			weight: weight || 1,
			priority: priority || 0,
			status: status || "enabled",
			disabledReason: disabledReason || null,
			models: Array.isArray(models) ? JSON.stringify(models) : "[]",
			options: stringifyJson(options),
			statistics: stringifyJson(statistics),
			uploader: stringifyJson(uploader),
			cloudId: cloudId || null,
			createdAt: createdAt || "",
			updatedAt: updatedAt || "",
			md5: md5 || "",
			embedded: embedded ? 1 : 0,
			extra: Object.keys(rest).length > 0 ? JSON.stringify(rest) : null
		};
	},
	fromRecord(record) {
		if (!record) return null;
		return new Channel({
			id: record.id,
			name: record.name,
			description: record.description,
			adapterType: record.adapterType,
			type: record.type,
			weight: Number(record.weight),
			priority: Number(record.priority),
			status: record.status,
			disabledReason: record.disabledReason,
			models: parseJson(record.models, []),
			options: parseJson(record.options, {}),
			statistics: parseJson(record.statistics, {}),
			uploader: parseJson(record.uploader, void 0),
			cloudId: record.cloudId,
			createdAt: record.createdAt,
			updatedAt: record.updatedAt,
			md5: record.md5,
			embedded: Boolean(record.embedded),
			...parseJson(record.extra, {})
		});
	}
};
var SqlChannelStorage = class extends SqlKvStorage {
	constructor(driver) {
		super(driver, spec);
	}
	getName() {
		return "SqlChannelStorage";
	}
	async setItem(id, channel) {
		stampTimestamps(channel);
		return super.setItem(id, channel);
	}
	/**
	* models 存的是 JSON 数组，按子串匹配单个模型名。
	*
	* 改造前这是藏在 listItemsByEqFilter 里的一个 LIKE 特判——叫「等值过滤」却做
	* 子串匹配是误导，这里提成显式方法。
	*/
	async listItemsByModel(model) {
		await this.ensureInitialized();
		return (await this.driver.all(`SELECT * FROM ${this.q(this.table)} WHERE ${this.q("models")} LIKE ?`, [`%${model}%`])).map((row) => spec.fromRecord(row)).filter((item) => Boolean(item));
	}
};

//#endregion
//#region src/storage/sql/chat_preset_storage.ts
const spec$1 = {
	table: CHAT_PRESETS.table,
	columns: CHAT_PRESETS.columns,
	indexes: [{ columns: ["prefix"] }, { columns: ["name"] }],
	filterable: [
		"id",
		"name",
		"description",
		"prefix",
		"namespace",
		"cloudId",
		"local",
		"embedded"
	],
	boolean: ["local", "embedded"],
	toRecord(preset, id) {
		const { id: _ignored, name, description, prefix, local, namespace, sendMessageOption, cloudId, createdAt, updatedAt, md5, embedded, uploader,...rest } = preset;
		return {
			id,
			name: name || "",
			description: description || "",
			prefix: prefix || "",
			local: local === false ? 0 : 1,
			namespace: namespace || null,
			sendMessageOption: JSON.stringify(sendMessageOption || {}),
			cloudId: cloudId || null,
			createdAt: createdAt || "",
			updatedAt: updatedAt || "",
			md5: md5 || "",
			embedded: embedded ? 1 : 0,
			uploader: stringifyJson(uploader),
			extraData: Object.keys(rest).length > 0 ? JSON.stringify(rest) : null
		};
	},
	fromRecord(record) {
		if (!record) return null;
		return new ChatPreset({
			id: record.id,
			name: record.name,
			description: record.description,
			prefix: record.prefix,
			local: Boolean(record.local),
			namespace: record.namespace,
			sendMessageOption: parseJson(record.sendMessageOption, {}),
			cloudId: record.cloudId,
			createdAt: record.createdAt,
			updatedAt: record.updatedAt,
			md5: record.md5,
			embedded: Boolean(record.embedded),
			uploader: parseJson(record.uploader, void 0),
			...parseJson(record.extraData, {})
		});
	}
};
var SqlChatPresetStorage = class extends SqlKvStorage {
	constructor(driver) {
		super(driver, spec$1);
	}
	getName() {
		return "SqlChatPresetStorage";
	}
	async setItem(id, preset) {
		stampTimestamps(preset);
		return super.setItem(id, preset);
	}
	async getPresetByPrefix(prefix) {
		await this.ensureInitialized();
		const row = await this.driver.get(`SELECT * FROM ${this.q(this.table)} WHERE ${this.q("prefix")} = ?`, [prefix]);
		return row ? spec$1.fromRecord(row) : null;
	}
};

//#endregion
//#region src/storage/sql/executable_storage.ts
/**
* 工具和触发器的表结构除了 isOneTime 之外完全一样，序列化逻辑也一样。
* 与其抄两遍，不如把共同部分参数化——这正是整个改造要消灭的那种重复。
*/
const EXECUTABLE_FILTERABLE = [
	"id",
	"name",
	"description",
	"modelType",
	"cloudId",
	"md5",
	"status",
	"permission",
	"embedded"
];
function writeExecutable(entity, id, defaultModelType) {
	const { id: _ignored, name, description, modelType, code, cloudId, embedded, uploader, createdAt, updatedAt, md5, status, permission, isOneTime: _isOneTime,...rest } = entity;
	return {
		record: {
			id,
			name: name || "",
			description: description || "",
			modelType: modelType || defaultModelType,
			code: code || null,
			cloudId: cloudId || null,
			embedded: embedded ? 1 : 0,
			uploader: stringifyJson(uploader),
			createdAt: createdAt || "",
			updatedAt: updatedAt || "",
			md5: md5 || "",
			status: status || "enabled",
			permission: permission || "public"
		},
		rest
	};
}
function readExecutable(record) {
	return {
		id: record.id,
		name: record.name,
		description: record.description,
		modelType: record.modelType,
		code: record.code,
		cloudId: record.cloudId,
		embedded: Boolean(record.embedded),
		uploader: parseJson(record.uploader, void 0),
		createdAt: record.createdAt,
		updatedAt: record.updatedAt,
		md5: record.md5,
		status: record.status,
		permission: record.permission,
		...parseJson(record.extraData, {})
	};
}
const toolsSpec = {
	table: TOOLS.table,
	columns: TOOLS.columns,
	indexes: [
		{
			columns: ["name"],
			name: "idx_tools_name"
		},
		{
			columns: ["status"],
			name: "idx_tools_status"
		},
		{
			columns: ["permission"],
			name: "idx_tools_permission"
		}
	],
	filterable: EXECUTABLE_FILTERABLE,
	boolean: ["embedded"],
	toRecord(tool, id) {
		const { record, rest } = writeExecutable(tool, id, "");
		return {
			...record,
			extraData: Object.keys(rest).length > 0 ? JSON.stringify(rest) : null
		};
	},
	fromRecord(record) {
		if (!record) return null;
		return new ToolDTO(readExecutable(record));
	}
};
const triggerSpec = {
	table: TRIGGERS.table,
	columns: TRIGGERS.columns,
	indexes: [{
		columns: ["name"],
		name: "idx_triggers_name"
	}, {
		columns: ["status"],
		name: "idx_triggers_status"
	}],
	filterable: [...EXECUTABLE_FILTERABLE, "isOneTime"],
	boolean: ["embedded", "isOneTime"],
	toRecord(trigger, id) {
		const { record, rest } = writeExecutable(trigger, id, "executable");
		return {
			...record,
			isOneTime: trigger.isOneTime ? 1 : 0,
			extraData: Object.keys(rest).length > 0 ? JSON.stringify(rest) : null
		};
	},
	fromRecord(record) {
		if (!record) return null;
		return new TriggerDTO({
			...readExecutable(record),
			isOneTime: Boolean(record.isOneTime)
		});
	}
};
var SqlToolsStorage = class extends SqlKvStorage {
	constructor(driver) {
		super(driver, toolsSpec);
	}
	getName() {
		return "SqlToolsStorage";
	}
	async setItem(id, tool) {
		stampTimestamps(tool);
		return super.setItem(id, tool);
	}
};
var SqlTriggerStorage = class extends SqlKvStorage {
	constructor(driver) {
		super(driver, triggerSpec);
	}
	getName() {
		return "SqlTriggerStorage";
	}
	async setItem(id, trigger) {
		stampTimestamps(trigger);
		return super.setItem(id, trigger);
	}
};

//#endregion
//#region src/storage/sql/processors_storage.ts
const spec$4 = {
	table: PROCESSORS.table,
	columns: PROCESSORS.columns,
	indexes: [{ columns: ["type"] }],
	filterable: [
		"id",
		"name",
		"description",
		"type",
		"cloudId",
		"md5",
		"embedded"
	],
	boolean: ["embedded"],
	toRecord(processor, id) {
		const { id: _ignored, name, description, type, code, cloudId, createdAt, updatedAt, md5, embedded, uploader,...rest } = processor;
		return {
			id,
			name: name || "",
			description: description || "",
			type: type || "",
			code: code || "",
			cloudId: cloudId || null,
			createdAt: createdAt || "",
			updatedAt: updatedAt || "",
			md5: md5 || "",
			embedded: embedded ? 1 : 0,
			uploader: stringifyJson(uploader),
			extraData: Object.keys(rest).length > 0 ? JSON.stringify(rest) : null
		};
	},
	fromRecord(record) {
		if (!record) return null;
		return new ProcessorDTO({
			id: record.id,
			name: record.name,
			description: record.description,
			type: record.type,
			code: record.code,
			cloudId: record.cloudId,
			createdAt: record.createdAt,
			updatedAt: record.updatedAt,
			md5: record.md5,
			embedded: Boolean(record.embedded),
			uploader: parseJson(record.uploader, void 0),
			...parseJson(record.extraData, {})
		});
	}
};
var SqlProcessorsStorage = class extends SqlKvStorage {
	constructor(driver) {
		super(driver, spec$4);
	}
	getName() {
		return "SqlProcessorsStorage";
	}
	async setItem(id, processor) {
		stampTimestamps(processor);
		return super.setItem(id, processor);
	}
};

//#endregion
//#region src/storage/sql/tool_groups_storage.ts
const spec$5 = {
	table: TOOLS_GROUPS.table,
	columns: TOOLS_GROUPS.columns,
	indexes: [{
		columns: ["name"],
		name: "idx_tools_groups_name"
	}],
	filterable: [
		"id",
		"name",
		"description",
		"isDefault"
	],
	boolean: ["isDefault"],
	toRecord(group, id) {
		const { name, description, toolIds, isDefault, createdAt, updatedAt } = group;
		return {
			id,
			name: name || "",
			description: description || "",
			toolIds: JSON.stringify(toolIds || []),
			isDefault: isDefault ? 1 : 0,
			createdAt: createdAt || "",
			updatedAt: updatedAt || ""
		};
	},
	fromRecord(record) {
		if (!record) return null;
		return new ToolsGroupDTO({
			id: record.id,
			name: record.name,
			description: record.description,
			toolIds: parseJson(record.toolIds, []),
			isDefault: Boolean(record.isDefault),
			createdAt: record.createdAt,
			updatedAt: record.updatedAt
		});
	}
};
var SqlToolsGroupStorage = class extends SqlKvStorage {
	constructor(driver) {
		super(driver, spec$5);
	}
	getName() {
		return "SqlToolsGroupStorage";
	}
	async setItem(id, group) {
		stampTimestamps(group);
		return super.setItem(id, group);
	}
};

//#endregion
//#region src/storage/sql/user_state_storage.ts
/**
* user_states 的业务主键是 userId，不是 id——id 只是个随机 UUID 代理键。
* 所以 keyColumn 指到 userId，并把 id 标成不可覆盖：同一个用户反复写入时
* 代理键不应该跟着变。
*/
const spec$6 = {
	table: USER_STATES.table,
	keyColumn: USER_STATES.keyColumn,
	immutableColumns: ["id"],
	columns: USER_STATES.columns,
	indexes: [{
		columns: ["userId"],
		name: "idx_user_states_userId"
	}],
	filterable: [
		"userId",
		"nickname",
		"card"
	],
	toRecord(userState, userId) {
		const { nickname, card, conversations, settings, current } = userState;
		return {
			id: crypto$1.randomUUID(),
			userId,
			nickname: nickname ?? null,
			card: card ?? null,
			conversations: JSON.stringify(conversations || []),
			settings: JSON.stringify(settings || {}),
			current: JSON.stringify(current || {}),
			updatedAt: Date.now()
		};
	},
	fromRecord(record) {
		if (!record) return null;
		return {
			userId: record.userId,
			nickname: record.nickname,
			card: record.card,
			conversations: parseJson(record.conversations, []),
			settings: parseJson(record.settings, {}),
			current: parseJson(record.current, {})
		};
	}
};
var SqlUserStateStorage = class extends SqlKvStorage {
	constructor(driver) {
		super(driver, spec$6);
	}
	getName() {
		return "SqlUserStateStorage";
	}
	/**
	* 在基类建表之外，还要保证 userId 上有唯一索引——ON CONFLICT(userId) 依赖它。
	*
	* 老库只有一个普通索引，而且改造前的写入是「先 SELECT 再 INSERT/UPDATE」，
	* 两个并发请求给同一个新用户写状态时可以各插一行。所以建唯一索引之前先去重，
	* 每个 userId 只留 updatedAt 最新的那行。
	*/
	async afterInitialize() {
		await this.driver.transaction(async (transaction) => {
			const table = this.q(this.table);
			const duplicates = await transaction.all(`SELECT ${this.q("userId")} AS "userId", COUNT(*) AS "count"
         FROM ${table} GROUP BY ${this.q("userId")} HAVING COUNT(*) > 1`, []);
			if (duplicates.length > 0) {
				const total = duplicates.reduce((sum, row) => sum + Number(row.count) - 1, 0);
				log().warn(`[Storage] user_states 有 ${duplicates.length} 个 userId 存在重复行，清理 ${total} 行后建立唯一索引（保留 updatedAt 最新的一行）`);
				await transaction.run(`DELETE FROM ${table} WHERE ${this.q("id")} NOT IN (
             SELECT ${this.q("id")} FROM (
               SELECT ${this.q("id")},
                      ROW_NUMBER() OVER (
                        PARTITION BY ${this.q("userId")}
                        ORDER BY COALESCE(${this.q("updatedAt")}, 0) DESC, ${this.q("id")} DESC
                      ) AS rn
               FROM ${table}
             ) ranked WHERE rn = 1
           )`, []);
			}
			await transaction.run(this.dialect.createIndex(this.table, ["userId"], {
				name: "uniq_user_states_userId",
				unique: true
			}), []);
		}, {
			priority: "high",
			label: "user_states unique index"
		});
	}
};

//#endregion
//#region src/storage/sql/mcp_server_storage.ts
/**
* MCP 连接配置。里面有凭据（headers 里的 Authorization、env 里的 API key），
* 所以整条记录只落本地库，不上传云端。
*/
const spec$2 = {
	table: MCP_SERVERS.table,
	columns: MCP_SERVERS.columns,
	indexes: [{
		columns: ["name"],
		name: "idx_mcp_servers_name"
	}],
	filterable: [
		"id",
		"name",
		"enabled"
	],
	boolean: ["enabled"],
	orderBy: "updatedAt DESC",
	toRecord(value, id) {
		return {
			id,
			name: value.name,
			enabled: value.enabled ? 1 : 0,
			updatedAt: value.updatedAt || Date.now(),
			payload: JSON.stringify(value)
		};
	},
	fromRecord(record) {
		if (!record) return null;
		return parseJson(record.payload, null);
	}
};
var SqlMcpServerStorage = class extends SqlKvStorage {
	constructor(driver) {
		super(driver, spec$2);
	}
	getName() {
		return "SqlMcpServerStorage";
	}
};

//#endregion
//#region src/storage/sql/operation_log_storage.ts
const spec$3 = {
	table: OPERATION_LOGS.table,
	columns: OPERATION_LOGS.columns,
	indexes: [
		{
			columns: [{
				column: "timestamp",
				order: "DESC"
			}],
			name: "idx_operation_logs_time"
		},
		{
			columns: ["userId", {
				column: "timestamp",
				order: "DESC"
			}],
			name: "idx_operation_logs_user"
		},
		{
			columns: ["groupId", {
				column: "timestamp",
				order: "DESC"
			}],
			name: "idx_operation_logs_group"
		},
		{
			columns: ["channelId", {
				column: "timestamp",
				order: "DESC"
			}],
			name: "idx_operation_logs_channel"
		},
		{
			columns: ["type", {
				column: "timestamp",
				order: "DESC"
			}],
			name: "idx_operation_logs_type"
		},
		{
			columns: [{
				column: "timestamp",
				order: "ASC"
			}, {
				column: "id",
				order: "ASC"
			}],
			name: "idx_operation_logs_retention"
		}
	],
	filterable: [
		"id",
		"timestamp",
		"type",
		"level",
		"userId",
		"groupId",
		"channelId",
		"model",
		"presetId"
	],
	numeric: ["timestamp"],
	orderBy: "timestamp DESC",
	toRecord(value, id) {
		return {
			id,
			timestamp: value.timestamp,
			type: value.type,
			level: value.level,
			userId: value.userId ?? null,
			groupId: value.groupId ?? null,
			channelId: value.channelId ?? null,
			model: value.model ?? null,
			presetId: value.presetId ?? null,
			payload: JSON.stringify(value)
		};
	},
	fromRecord(record) {
		if (!record) return null;
		return parseJson(record.payload, null);
	}
};
/**
* 操作日志。
*
* 和其他 storage 的区别是它有保留期：写入频率高、条数按万计，所以要按 maxEntries
* 滚动裁剪。裁剪分批进行并走低优先级队列，免得在低配机器上把实时对话的写入挤掉。
*/
var SqlOperationLogStorage = class extends SqlKvStorage {
	writeCount = 0;
	maxEntries;
	prunePromise = null;
	pruneBatchSize = 500;
	constructor(driver, maxEntries = 5e4) {
		super(driver, spec$3);
		this.maxEntries = normalizeLimit(maxEntries);
	}
	getName() {
		return "SqlOperationLogStorage";
	}
	async initialize() {
		if (this.initialized) return;
		await super.initialize();
		this.schedulePrune();
	}
	async setItem(id, value) {
		const key = await super.setItem(id, value);
		this.writeCount++;
		const pruneEvery = Math.min(200, Math.max(1, Math.floor(this.maxEntries / 10)));
		if (this.maxEntries > 0 && this.writeCount % pruneEvery === 0) this.schedulePrune();
		return key;
	}
	/** clear 也走分批，避免一次性删掉几十万行把写锁占满。 */
	async clear() {
		await this.ensureInitialized();
		for (;;) {
			if ((await this.driver.run(`DELETE FROM ${this.q(this.table)} WHERE ${this.q("id")} IN (
           SELECT ${this.q("id")} FROM ${this.q(this.table)}
           ORDER BY ${this.q("timestamp")} ASC, ${this.q("id")} ASC LIMIT ?
         )`, [this.pruneBatchSize], {
				priority: "low",
				label: "clear operation logs batch"
			})).changes < this.pruneBatchSize) return;
			await new Promise((resolve$1) => setImmediate(resolve$1));
		}
	}
	async setMaxEntries(maxEntries) {
		this.maxEntries = normalizeLimit(maxEntries);
		await (this.schedulePrune(true) || Promise.resolve());
	}
	schedulePrune(force = false) {
		if (this.prunePromise) return force ? this.prunePromise.then(() => this.schedulePrune(true) ?? void 0) : this.prunePromise;
		if (this.maxEntries <= 0) return null;
		const targetEntries = this.maxEntries;
		this.prunePromise = this.prune(targetEntries, force).catch((error) => log().warn(`[operation_logs] prune failed: ${error instanceof Error ? error.message : String(error)}`)).finally(() => {
			this.prunePromise = null;
		});
		return this.prunePromise;
	}
	async prune(targetEntries, force = false) {
		if (targetEntries <= 0) return;
		await this.ensureInitialized();
		const highWatermark = Math.max(targetEntries + 1, Math.ceil(targetEntries * 1.1));
		const row = await this.driver.get(`SELECT COUNT(*) AS "count" FROM ${this.q(this.table)}`, []);
		let remaining = Number(row?.count || 0);
		if (!force && remaining <= highWatermark) return;
		while (remaining > targetEntries && this.maxEntries > 0) {
			const batchSize = Math.min(this.pruneBatchSize, remaining - targetEntries);
			const startedAt = Date.now();
			const result = await this.driver.run(`DELETE FROM ${this.q(this.table)} WHERE ${this.q("id")} IN (
           SELECT ${this.q("id")} FROM ${this.q(this.table)}
           ORDER BY ${this.q("timestamp")} ASC, ${this.q("id")} ASC LIMIT ?
         )`, [batchSize], {
				priority: "low",
				label: "operation log retention batch"
			});
			remaining -= result.changes;
			log().debug(`[operation_logs] pruned ${result.changes} rows in ${Date.now() - startedAt}ms, remaining=${remaining}`);
			if (result.changes === 0) break;
			await new Promise((resolve$1) => setImmediate(resolve$1));
		}
	}
};
function normalizeLimit(value) {
	const limit = Number.parseInt(String(value), 10);
	return Number.isFinite(limit) && limit > 0 ? limit : 0;
}

//#endregion
//#region src/storage/sql/history_manager.ts
const MIME_EXTENSIONS = {
	"image/jpeg": ".jpg",
	"image/png": ".png",
	"image/gif": ".gif",
	"image/webp": ".webp",
	"image/svg+xml": ".svg"
};
const IMAGE_REF = /^\$image:([a-f0-9]+):(\.[a-z]+)$/;
/**
* 消息链回溯的深度上限。
*
* 正常会话远达不到这个数；设上限是为了让一条成环的 parentId 不至于把递归查询
* 拖死。超过上限会告警并截断。
*/
const MAX_CHAIN_DEPTH = 1e4;
/**
* 前缀的下一个字符串，用于把「以 prefix 开头」表达成范围比较。
*
* 用范围而不是 LIKE 'prefix%'：LIKE 能不能走索引取决于 case_sensitive_like
* 之类的设置，范围比较则一定能用上 conversationId 索引。
*/
function nextPrefix(prefix) {
	const last = prefix.charCodeAt(prefix.length - 1);
	return prefix.slice(0, -1) + String.fromCharCode(last + 1);
}
/**
* 基于 SQL 的对话历史。
*
* 和其他 storage 不同，它实现的是 AbstractHistoryManager 而不是 ChaiteStorage，
* 而且还要把消息里的 base64 图片落盘换成引用——历史库是最大的一张表，把几 MB 的
* 图片塞进行里会让它迅速膨胀到几百 MB。
*/
var SqlHistoryManager = class extends AbstractHistoryManager {
	name = "SqlHistoryManager";
	driver;
	imagesDir;
	table = "history";
	/**
	* 保留期清理按 createdAt 过滤，没有索引就是全表扫描。但在已经很大的历史表上
	* 建索引可能要好几秒，不该卡住升级后的第一条消息，所以放到后台用 low 优先级
	* 建——实时对话的写入会插在前面，建好之前清理只是慢一点，不影响正确性。
	* 暴露成 promise，便于测试和清理流程在需要时等待。
	*/
	createdAtIndexReady;
	initialized = false;
	initPromise = null;
	constructor(driver, imagesDir) {
		super();
		this.driver = driver;
		this.imagesDir = imagesDir;
	}
	q(name) {
		return this.driver.dialect.quoteId(name);
	}
	async initialize() {
		if (this.initialized) return;
		if (this.initPromise) return this.initPromise;
		this.initPromise = (async () => {
			const dialect = this.driver.dialect;
			fs$1.mkdirSync(this.imagesDir, { recursive: true });
			await this.driver.exec(dialect.createTable(this.table, HISTORY.columns));
			await this.driver.exec(dialect.createIndex(this.table, ["conversationId"], { name: "idx_history_conversation" }));
			await this.driver.exec(dialect.createIndex(this.table, ["parentId"], { name: "idx_history_parent" }));
			this.initialized = true;
			this.createdAtIndexReady = this.driver.exec(dialect.createIndex(this.table, ["createdAt"], { name: "idx_history_created" }), {
				priority: "low",
				label: "create createdAt index"
			}).catch((error) => {
				log().warn(`[History] failed to create createdAt index: ${error instanceof Error ? error.message : String(error)}`);
			});
		})().catch((error) => {
			this.initPromise = null;
			throw error;
		});
		return this.initPromise;
	}
	async ensureInitialized() {
		if (!this.initialized) await this.initialize();
	}
	getMd5(text) {
		return crypto.createHash("md5").update(text).digest("hex");
	}
	getMimeTypeFromBase64(base64, defaultMimeType = "image/jpeg") {
		if (base64 && base64.startsWith("data:image/")) {
			const match = base64.match(/^data:(image\/[a-zA-Z+]+);base64,/);
			if (match) return match[1];
		}
		return defaultMimeType;
	}
	getExtensionFromMimeType(mimeType) {
		return MIME_EXTENSIONS[mimeType] || ".png";
	}
	/** 把消息里的 base64 图片落盘，行里只留 `$image:md5:ext` 引用。 */
	processMessageImages(message) {
		if (!message.content || !Array.isArray(message.content)) return message;
		const processed = JSON.parse(JSON.stringify(message));
		processed.content = processed.content.map((item) => {
			if (item.type !== "image" || !item.image || !isBase64Image(item.image)) return item;
			let base64Data = item.image;
			let mimeType = item.mimeType || "image/jpeg";
			if (base64Data.startsWith("data:")) {
				const parts = base64Data.split(",");
				if (parts.length > 1) {
					base64Data = parts[1];
					mimeType = this.getMimeTypeFromBase64(item.image, mimeType);
				}
			}
			try {
				const md5 = this.getMd5(base64Data);
				const ext = this.getExtensionFromMimeType(mimeType);
				const filePath = path.join(this.imagesDir, `${md5}${ext}`);
				if (!fs$1.existsSync(filePath)) fs$1.writeFileSync(filePath, Buffer.from(base64Data, "base64"));
				item.image = `$image:${md5}:${ext}`;
				item._type = mimeType;
			} catch (error) {
				log().warn(`[History] 保存图片失败: ${error instanceof Error ? error.message : String(error)}`);
			}
			return item;
		});
		return processed;
	}
	/** 把 `$image:md5:ext` 引用读回 base64；文件没了就把这一项去掉并补上 [图片]。 */
	restoreMessageImages(message) {
		if (!message || !message.content || !Array.isArray(message.content)) return message;
		const restored = JSON.parse(JSON.stringify(message));
		let needImageText = true;
		let hasRemovedImage = false;
		restored.content = restored.content.filter((item) => {
			if (item.type === "image" && typeof item.image === "string") {
				const match = item.image.match(IMAGE_REF);
				if (match) {
					const filePath = path.join(this.imagesDir, `${match[1]}${match[2]}`);
					if (!fs$1.existsSync(filePath)) {
						hasRemovedImage = true;
						return false;
					}
					try {
						item.image = fs$1.readFileSync(filePath).toString("base64");
						return true;
					} catch (error) {
						log().warn(`[History] 读取图片文件失败 ${filePath}: ${error instanceof Error ? error.message : String(error)}`);
						hasRemovedImage = true;
						return false;
					}
				}
			}
			if (item.type === "text") needImageText = false;
			return true;
		});
		if (hasRemovedImage) {
			if (restored.content.length === 0) restored.content.push({
				type: "text",
				text: "[图片]"
			});
			else if (needImageText) {
				const textIndex = restored.content.findIndex((item) => item.type === "text");
				if (textIndex !== -1) restored.content[textIndex].text = `[图片] ${restored.content[textIndex].text}`;
				else restored.content.unshift({
					type: "text",
					text: "[图片]"
				});
			}
		}
		return restored;
	}
	messageToRecord(message, conversationId) {
		const processed = this.processMessageImages(message);
		const { id, parentId, role } = processed;
		return {
			id: id || "",
			parentId: parentId || null,
			conversationId: conversationId || "",
			role: role || "",
			messageData: JSON.stringify(processed),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
	}
	recordToMessage(record) {
		if (!record) return null;
		try {
			return this.restoreMessageImages(JSON.parse(String(record.messageData)));
		} catch {
			return {
				id: record.id,
				parentId: record.parentId,
				role: record.role,
				conversationId: record.conversationId,
				content: []
			};
		}
	}
	upsertSql() {
		return this.driver.dialect.upsert(this.table, [
			"id",
			"parentId",
			"conversationId",
			"role",
			"messageData",
			"createdAt"
		], "id");
	}
	recordValues(record) {
		return [
			record.id,
			record.parentId,
			record.conversationId,
			record.role,
			record.messageData,
			record.createdAt
		];
	}
	async saveHistory(message, conversationId) {
		await this.ensureInitialized();
		const record = this.messageToRecord(message, conversationId);
		await this.driver.run(this.upsertSql(), this.recordValues(record), {
			priority: "high",
			label: "save history message"
		});
	}
	/** 批量保存走一个事务，避免多条消息逐条 autocommit。 */
	async saveHistories(messages, conversationId) {
		await this.ensureInitialized();
		if (!messages || messages.length === 0) return;
		const records = messages.map((message) => this.messageToRecord(message, conversationId));
		const sql = this.upsertSql();
		await this.driver.transaction(async (transaction) => {
			for (const record of records) await transaction.run(sql, this.recordValues(record));
		}, {
			priority: "high",
			label: `save ${records.length} history messages`
		});
	}
	async getHistory(messageId, conversationId) {
		await this.ensureInitialized();
		if (messageId) return this.getMessageChain(messageId);
		if (conversationId) return this.getConversationMessages(conversationId);
		return [];
	}
	/**
	* 从指定消息沿 parentId 追溯到根。
	*
	* 用递归 CTE 一次查完，而不是每条消息发一次查询。原来那种逐条回溯是典型的
	* N+1：链有多长就要多少次往返。本机 SQLite 上一次往返约 0.022ms，一条 3000
	* 条的链就要 65ms；换成走网络的 Postgres，按单次往返 0.3ms 算会变成近 1 秒。
	* 而且这是每条消息进对话时都要做一次的事。
	*
	* 递归 CTE 两种方言都支持（SQLite 3.8.3+、Postgres 一直有）。
	*
	* depth 上限同时兼作防环措施：parentId 理论上不该成环，但一条坏数据就足以
	* 让递归停不下来。
	*/
	async getMessageChain(messageId) {
		const table = this.q(this.table);
		const id = this.q("id");
		const parentId = this.q("parentId");
		const rows = await this.driver.all(`WITH RECURSIVE ${this.q("chain")} AS (
         SELECT ${table}.*, 0 AS ${this.q("depth")} FROM ${table} WHERE ${id} = ?
         UNION ALL
         SELECT ${table}.*, ${this.q("chain")}.${this.q("depth")} + 1
         FROM ${table}
         JOIN ${this.q("chain")} ON ${table}.${id} = ${this.q("chain")}.${parentId}
         WHERE ${this.q("chain")}.${this.q("depth")} < ?
       )
       SELECT * FROM ${this.q("chain")} ORDER BY ${this.q("depth")} ASC`, [messageId, MAX_CHAIN_DEPTH]);
		const chain = [];
		const seen = /* @__PURE__ */ new Set();
		for (const row of rows) {
			const id$1 = String(row.id);
			if (seen.has(id$1)) {
				log().warn(`[History] detected a parentId cycle at ${id$1}, truncating the chain`);
				break;
			}
			seen.add(id$1);
			const message = this.recordToMessage(row);
			if (message) chain.push(message);
		}
		if (rows.length >= MAX_CHAIN_DEPTH) log().warn(`[History] chain from ${messageId} hit the depth cap (${MAX_CHAIN_DEPTH}) and was truncated`);
		return chain.reverse();
	}
	async getConversationMessages(conversationId) {
		return (await this.driver.all(`SELECT * FROM ${this.q(this.table)} WHERE ${this.q("conversationId")} = ? ORDER BY ${this.q("createdAt")}`, [conversationId])).map((row) => this.recordToMessage(row)).filter((m) => Boolean(m));
	}
	async deleteConversation(conversationId) {
		await this.ensureInitialized();
		await this.driver.run(`DELETE FROM ${this.q(this.table)} WHERE ${this.q("conversationId")} = ?`, [conversationId]);
	}
	/** 删一条消息但不断链：先把它的直接子节点改挂到它的父节点上。 */
	async removeHistory(messageId, conversationId) {
		await this.ensureInitialized();
		await this.driver.transaction(async (transaction) => {
			const row = await transaction.get(`SELECT ${this.q("parentId")} FROM ${this.q(this.table)}
           WHERE ${this.q("id")} = ? AND ${this.q("conversationId")} = ?`, [messageId, conversationId]);
			if (!row) return;
			await transaction.run(`UPDATE ${this.q(this.table)} SET ${this.q("parentId")} = ?
           WHERE ${this.q("conversationId")} = ? AND ${this.q("parentId")} = ?`, [
				row.parentId || null,
				conversationId,
				messageId
			]);
			await transaction.run(`DELETE FROM ${this.q(this.table)} WHERE ${this.q("id")} = ? AND ${this.q("conversationId")} = ?`, [messageId, conversationId]);
		}, {
			priority: "high",
			label: "remove history message"
		});
	}
	async getOneHistory(messageId, conversationId) {
		await this.ensureInitialized();
		const conditions = [];
		const params = [];
		if (messageId) {
			conditions.push(`${this.q("id")} = ?`);
			params.push(messageId);
		}
		if (conversationId) {
			conditions.push(`${this.q("conversationId")} = ?`);
			params.push(conversationId);
		}
		if (conditions.length === 0) return void 0;
		const row = await this.driver.get(`SELECT * FROM ${this.q(this.table)} WHERE ${conditions.join(" AND ")} LIMIT 1`, params);
		return this.recordToMessage(row) ?? void 0;
	}
	buildPruneFilter(before, conversationPrefix) {
		const conditions = [`${this.q("createdAt")} < ?`];
		const params = [before];
		if (conversationPrefix) {
			conditions.push(`${this.q("conversationId")} >= ?`, `${this.q("conversationId")} < ?`);
			params.push(conversationPrefix, nextPrefix(conversationPrefix));
		}
		return {
			where: conditions.join(" AND "),
			params
		};
	}
	async countHistoryBefore({ before, conversationPrefix = "" }) {
		await this.ensureInitialized();
		if (!before) return 0;
		const { where, params } = this.buildPruneFilter(before, conversationPrefix);
		const row = await this.driver.get(`SELECT COUNT(*) AS "count" FROM ${this.q(this.table)} WHERE ${where}`, params);
		return Number(row?.count || 0);
	}
	/**
	* 按保留期删除历史消息。
	*
	* 分批删而不是一条 DELETE 干掉几十万行：单条大 DELETE 会长时间占住写连接，
	* 期间所有对话的写入都要排队。批次走 low 优先级，让实时对话的写入插在前面。
	*/
	async pruneHistory({ before, conversationPrefix = "", batchSize = 2e3, maxBatches = 500 }) {
		await this.ensureInitialized();
		if (!before) return {
			deleted: 0,
			truncated: false
		};
		const { where, params } = this.buildPruneFilter(before, conversationPrefix);
		const sql = `DELETE FROM ${this.q(this.table)} WHERE ${this.q("id")} IN (
      SELECT ${this.q("id")} FROM ${this.q(this.table)} WHERE ${where} LIMIT ?
    )`;
		let deleted = 0;
		for (let batch = 0; batch < maxBatches; batch++) {
			const changes = (await this.driver.run(sql, [...params, batchSize], {
				priority: "low",
				label: "prune history"
			}))?.changes || 0;
			deleted += changes;
			if (changes < batchSize) return {
				deleted,
				truncated: false
			};
		}
		return {
			deleted,
			truncated: true
		};
	}
	/** 删掉已经没有任何消息引用的图片文件。 */
	async cleanupUnusedImages() {
		await this.ensureInitialized();
		const rows = await this.driver.all(`SELECT ${this.q("messageData")} FROM ${this.q(this.table)}`, []);
		const usedImageRefs = /* @__PURE__ */ new Set();
		for (const row of rows) try {
			const message = JSON.parse(row.messageData);
			if (!Array.isArray(message.content)) continue;
			for (const item of message.content) if (item.type === "image" && typeof item.image === "string") {
				const match = item.image.match(IMAGE_REF);
				if (match) usedImageRefs.add(`${match[1]}${match[2]}`);
			}
		} catch {}
		const files = fs$1.readdirSync(this.imagesDir);
		let deleted = 0;
		for (const file of files) if (!usedImageRefs.has(file)) {
			fs$1.unlinkSync(path.join(this.imagesDir, file));
			deleted++;
		}
		return {
			deleted,
			total: files.length
		};
	}
	/** 连接归 DriverRegistry 管，这里不关。 */
	async close() {}
};

//#endregion
//#region src/storage/migrate.ts
/**
* 默认要搬的表。定义在 sql/tables.ts 里，storage 和这里共用同一份。
*/
function getChaiteTables() {
	return CHAITE_TABLES.map((shape) => ({
		database: shape.database,
		table: shape.table,
		columns: shape.columns,
		keyColumn: shape.keyColumn,
		uniqueIndex: shape.uniqueIndex
	}));
}
/**
* 把一批表从源端复制到目标端。
*
* 目标表不存在会先按列定义建出来，所以可以直接对着一个空库跑。
*/
async function migrateSqlStorage(options) {
	const tables = options.tables || getChaiteTables();
	const batchSize = options.batchSize ?? 1e3;
	const results = [];
	for (const definition of tables) {
		const progress = await migrateTable(options.from(definition.database), options.to(definition.database), definition, batchSize);
		results.push(progress);
		options.onProgress?.(progress);
	}
	return {
		tables: results,
		total: results.reduce((sum, r) => sum + r.copied, 0)
	};
}
async function migrateTable(source, target, definition, batchSize) {
	const { table, columns, keyColumn } = definition;
	if (!await tableExists(source, table)) return {
		table,
		copied: 0,
		skipped: true,
		reason: "源端没有这张表"
	};
	await target.exec(target.dialect.createTable(table, columns));
	if (definition.uniqueIndex) await target.exec(target.dialect.createIndex(table, definition.uniqueIndex.columns, definition.uniqueIndex));
	const columnNames = Object.keys(columns);
	const sourceQ = (name) => source.dialect.quoteId(name);
	const cursorColumn = definition.cursorColumn || keyColumn;
	const available = await listColumns(source, table);
	const copyColumns = columnNames.filter((name) => available.has(name));
	if (copyColumns.length === 0) return {
		table,
		copied: 0,
		skipped: true,
		reason: "源端与目标端没有共同列"
	};
	const selectList = copyColumns.map(sourceQ).join(", ");
	const upsert = target.dialect.upsert(table, copyColumns, keyColumn);
	let copied = 0;
	let cursor = null;
	for (;;) {
		const where = cursor === null ? "" : ` WHERE ${sourceQ(cursorColumn)} > ?`;
		const params = cursor === null ? [] : [cursor];
		const rows = await source.all(`SELECT ${selectList} FROM ${sourceQ(table)}${where} ORDER BY ${sourceQ(cursorColumn)} ASC LIMIT ?`, [...params, batchSize]);
		if (rows.length === 0) break;
		await target.transaction(async (transaction) => {
			for (const row of rows) await transaction.run(upsert, copyColumns.map((name) => row[name] ?? null));
		}, {
			priority: "low",
			label: `migrate ${table}`
		});
		copied += rows.length;
		cursor = rows[rows.length - 1][cursorColumn];
		if (rows.length < batchSize) break;
	}
	log().info(`[Migrate] ${table}: 复制了 ${copied} 行`);
	return {
		table,
		copied,
		skipped: false
	};
}

//#endregion
//#region src/agent/skills/SkillRegistry.ts
/**
* Minimal YAML-subset parser for SKILL.md frontmatter.
* Handles: string, number, boolean, block arrays (- item), inline arrays ([a, b]).
* kebab-case keys are converted to camelCase.
*/
function parseFrontmatter(content) {
	const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
	if (!match) return {
		frontmatter: {},
		body: content
	};
	const yamlStr = match[1];
	const body = (match[2] ?? "").trimStart();
	const frontmatter = {};
	let pendingArrayKey = null;
	let pendingArray = null;
	const flush = () => {
		if (pendingArrayKey !== null && pendingArray !== null) {
			frontmatter[pendingArrayKey] = pendingArray;
			pendingArrayKey = null;
			pendingArray = null;
		}
	};
	for (const rawLine of yamlStr.split("\n")) {
		const line = rawLine.trimEnd();
		if (/^\s+-\s/.test(line) && pendingArrayKey !== null) {
			pendingArray.push(line.replace(/^\s+-\s+/, "").trim());
			continue;
		}
		flush();
		const kvMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_-]*):\s*(.*)$/);
		if (!kvMatch) continue;
		const camelKey = kvMatch[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase());
		const val = kvMatch[2].trim();
		if (val === "") {
			pendingArrayKey = camelKey;
			pendingArray = [];
		} else if (val.startsWith("[") && val.endsWith("]")) frontmatter[camelKey] = val.slice(1, -1).split(",").map((s) => s.trim().replace(/^['"]|['"]$/g, "")).filter(Boolean);
		else if (val === "true") frontmatter[camelKey] = true;
		else if (val === "false") frontmatter[camelKey] = false;
		else if (/^-?\d+(\.\d+)?$/.test(val)) frontmatter[camelKey] = Number(val);
		else frontmatter[camelKey] = val.replace(/^['"]|['"]$/g, "");
	}
	flush();
	return {
		frontmatter,
		body
	};
}
var SkillImpl = class {
	id;
	rootDir;
	frontmatter;
	skillMdPath;
	constructor(id, rootDir, frontmatter, skillMdPath) {
		this.id = id;
		this.rootDir = rootDir;
		this.frontmatter = frontmatter;
		this.skillMdPath = skillMdPath;
	}
	async loadInstructions() {
		const systemPromptPath = path$2.join(this.rootDir, "system-prompt.md");
		if (fs$2.existsSync(systemPromptPath)) return fs$2.promises.readFile(systemPromptPath, "utf-8");
		const { body } = parseFrontmatter(await fs$2.promises.readFile(this.skillMdPath, "utf-8"));
		return body.trim();
	}
	async readFile(relPath) {
		return fs$2.promises.readFile(path$2.join(this.rootDir, relPath));
	}
};
var SkillRegistry = class {
	skills = /* @__PURE__ */ new Map();
	skillsDir;
	constructor(skillsDir) {
		this.skillsDir = skillsDir;
	}
	async load() {
		this.skills.clear();
		if (!fs$2.existsSync(this.skillsDir)) return;
		const entries = await fs$2.promises.readdir(this.skillsDir, { withFileTypes: true });
		for (const entry of entries) {
			if (!entry.isDirectory()) continue;
			const skillDir = path$2.join(this.skillsDir, entry.name);
			const skillMdPath = path$2.join(skillDir, "SKILL.md");
			if (!fs$2.existsSync(skillMdPath)) continue;
			try {
				const { frontmatter } = parseFrontmatter(await fs$2.promises.readFile(skillMdPath, "utf-8"));
				const sf = frontmatter;
				if (!sf.name) sf.name = entry.name;
				const skill = new SkillImpl(sf.name, skillDir, sf, skillMdPath);
				this.skills.set(sf.name, skill);
			} catch (err) {
				console.warn(`[SkillRegistry] Failed to load skill at ${skillDir}:`, err);
			}
		}
	}
	listSkillMetas() {
		return Array.from(this.skills.values()).map((s) => ({
			id: s.id,
			rootDir: s.rootDir,
			frontmatter: s.frontmatter
		}));
	}
	getSkillByName(name) {
		return this.skills.get(name) ?? null;
	}
	getAllSkills() {
		return Array.from(this.skills.values());
	}
	getSkillsDir() {
		return this.skillsDir;
	}
	/**
	* Simple rule-based skill matcher.
	* Searches skill descriptions and names for keyword overlap with the user message.
	* Returns the best match, or null if no good match found.
	*/
	matchSkill(userMessage) {
		const lower = userMessage.toLowerCase();
		let best = null;
		let bestScore = 0;
		for (const skill of this.skills.values()) {
			const { name, description, keywords = [] } = skill.frontmatter;
			const candidate = `${name} ${description ?? ""} ${keywords.join(" ")}`.toLowerCase();
			const words = lower.split(/\W+/).filter((w) => w.length > 2);
			const phrases = [
				name,
				description ?? "",
				...keywords
			].map((value) => value.toLowerCase().trim()).filter((value) => value.length > 1);
			const score = words.filter((w) => candidate.includes(w)).length + phrases.filter((phrase) => lower.includes(phrase)).length * 2;
			if (score > bestScore) {
				bestScore = score;
				best = skill;
			}
		}
		return bestScore >= 1 ? best : null;
	}
};

//#endregion
//#region src/agent/tool-executors/local.ts
/**
* Default fallback executor: runs tools in-process via tool.run().
* Used when no remote/sandbox executor is configured.
*/
var LocalToolExecutor = class {
	constructor(getTools) {
		this.getTools = getTools;
	}
	async execute(call, _ctx) {
		const tool = this.getTools().find((t) => t.function.name === call.name);
		if (!tool) return {
			id: call.id,
			name: call.name,
			ok: false,
			outputText: "",
			error: {
				kind: "FATAL",
				message: `Tool "${call.name}" not found in local registry`
			}
		};
		try {
			const raw = await tool.run(call.arguments);
			const outputText = typeof raw === "string" ? raw : JSON.stringify(raw);
			return {
				id: call.id,
				name: call.name,
				ok: true,
				outputText
			};
		} catch (err) {
			return {
				id: call.id,
				name: call.name,
				ok: false,
				outputText: "",
				error: {
					kind: "RETRYABLE",
					message: err instanceof Error ? err.message : String(err),
					cause: err
				}
			};
		}
	}
	listAvailableTools(_ctx) {
		return Promise.resolve(this.getTools().map((t) => ({
			name: t.function.name,
			description: t.function.description,
			schema: t.function.parameters
		})));
	}
};

//#endregion
//#region src/agent/tool-executors/sandbox.ts
/**
* Runs a trusted tool module in a separate child process with a restricted
* environment and hard timeout.
*
* The tool entry file must accept a JSON string as its first CLI argument
* and print its result to stdout.
*
* NOTE: This is NOT a security sandbox for untrusted code — it provides
* resource isolation and timeout enforcement for trusted tool modules.
* For untrusted code, delegate to a container-based remote sandbox.
*/
var ChildProcessSandbox = class {
	async run(entry, argsJson, opts = {}) {
		const timeoutMs = opts.timeoutMs ?? 1e4;
		const env = opts.env ?? {};
		const maxBytes = opts.maxOutputBytes ?? 512 * 1024;
		return new Promise((resolve$1, reject) => {
			const child = spawn(process.execPath, [entry, argsJson], {
				stdio: [
					"ignore",
					"pipe",
					"pipe"
				],
				env: {
					...env,
					NODE_ENV: "production"
				}
			});
			let output = "";
			let timedOut = false;
			const timer = setTimeout(() => {
				timedOut = true;
				child.kill("SIGKILL");
			}, timeoutMs);
			const onData = (chunk) => {
				if (output.length < maxBytes) output += chunk.toString("utf8");
			};
			child.stdout.on("data", onData);
			child.stderr.on("data", onData);
			child.on("error", (err) => {
				clearTimeout(timer);
				reject(err);
			});
			child.on("exit", (code) => {
				clearTimeout(timer);
				resolve$1({
					output: output.trim(),
					exitCode: code ?? -1,
					timedOut
				});
			});
		});
	}
};
/**
* Delegates sandbox execution to a remote REST API.
* POST { entry, argsJson, opts } → { output, exitCode, timedOut }
*
* Use this when the process host is too resource-constrained to run
* certain tools locally, but a remote sandbox service is available.
*/
var RemoteSandboxExecutor = class {
	constructor(baseUrl, authHeader) {
		this.baseUrl = baseUrl;
		this.authHeader = authHeader;
	}
	async run(entry, argsJson, opts = {}) {
		const timeoutMs = (opts.timeoutMs ?? 15e3) + 2e3;
		const controller = new AbortController();
		const timer = setTimeout(() => controller.abort(), timeoutMs);
		try {
			const headers = { "content-type": "application/json" };
			if (this.authHeader) headers["authorization"] = this.authHeader;
			const res = await fetch(`${this.baseUrl}/execute`, {
				method: "POST",
				headers,
				body: JSON.stringify({
					entry,
					argsJson,
					opts
				}),
				signal: controller.signal
			});
			if (!res.ok) throw new Error(`Remote sandbox HTTP ${res.status}`);
			return await res.json();
		} finally {
			clearTimeout(timer);
		}
	}
};
/**
* ToolExecutor that runs tools via a SandboxExecutor.
* The tool must be a Node.js script that reads args from process.argv[2]
* and writes the result to stdout.
*
* Requires a resolver function that maps tool name → entry file path.
*/
var SandboxedToolExecutor = class {
	constructor(sandbox, resolveEntry, fallback) {
		this.sandbox = sandbox;
		this.resolveEntry = resolveEntry;
		this.fallback = fallback;
	}
	async execute(call, ctx) {
		const entry = this.resolveEntry(call.name);
		if (!entry) {
			if (this.fallback) return this.fallback.execute(call, ctx);
			return {
				id: call.id,
				name: call.name,
				ok: false,
				outputText: "",
				error: {
					kind: "FATAL",
					message: `No sandbox entry found for tool "${call.name}"`
				}
			};
		}
		try {
			const result = await this.sandbox.run(entry, JSON.stringify(call.arguments), { timeoutMs: ctx.timeoutMs });
			if (result.timedOut) return {
				id: call.id,
				name: call.name,
				ok: false,
				outputText: "",
				error: {
					kind: "RETRYABLE",
					message: `Tool "${call.name}" timed out`
				}
			};
			if (result.exitCode !== 0) return {
				id: call.id,
				name: call.name,
				ok: false,
				outputText: result.output,
				error: {
					kind: "FATAL",
					message: `Tool exited with code ${result.exitCode}`
				}
			};
			return {
				id: call.id,
				name: call.name,
				ok: true,
				outputText: result.output
			};
		} catch (err) {
			return {
				id: call.id,
				name: call.name,
				ok: false,
				outputText: "",
				error: {
					kind: "RETRYABLE",
					message: err instanceof Error ? err.message : String(err),
					cause: err
				}
			};
		}
	}
};

//#endregion
//#region src/agent/workflow/SimpleWorkflowRunner.ts
/**
* Lightweight workflow runner.
* Supports: sequential, conditional branching, parallel (Promise.all),
* background jobs, plan steps, and nested sub-workflows.
*/
var SimpleWorkflowRunner = class {
	async run(workflow, ctx) {
		const startedAt = Date.now();
		const stepResults = [];
		/** Map of stepId → string output for template interpolation */
		const outputs = {};
		try {
			await this.runSteps(workflow.steps, ctx, stepResults, outputs);
			const finalOutput = stepResults.length > 0 ? stepResults.at(-1)?.output ?? "" : "";
			return {
				workflowId: workflow.id,
				status: "done",
				stepResults,
				finalOutput,
				startedAt,
				completedAt: Date.now()
			};
		} catch (err) {
			return {
				workflowId: workflow.id,
				status: "failed",
				stepResults,
				error: err instanceof Error ? err.message : String(err),
				startedAt,
				completedAt: Date.now()
			};
		}
	}
	async runSteps(steps, ctx, results, outputs) {
		const remaining = [...steps];
		while (remaining.length > 0) {
			const ready = remaining.filter((s) => !s.dependsOn || s.dependsOn.every((dep) => dep in outputs));
			if (ready.length === 0) {
				const ids = remaining.map((s) => s.id).join(", ");
				throw new Error(`Workflow deadlock: unsatisfied dependencies for steps [${ids}]`);
			}
			for (const step of ready) {
				remaining.splice(remaining.indexOf(step), 1);
				const result = await this.runStep(step, ctx, outputs);
				results.push(result);
				if (result.status !== "skipped") outputs[step.id] = result.output ?? "";
				if (result.status === "failed" && step.onError === "abort") throw new Error(`Step "${step.id}" failed: ${result.error}`);
			}
		}
	}
	async runStep(step, ctx, outputs) {
		const startedAt = Date.now();
		const base = {
			stepId: step.id,
			startedAt,
			completedAt: 0
		};
		const retries = step.retryMax ?? 0;
		let lastErr;
		for (let attempt = 0; attempt <= retries; attempt++) try {
			const output = await this.executeStep(step, ctx, outputs);
			return {
				...base,
				status: "done",
				output,
				completedAt: Date.now()
			};
		} catch (err) {
			lastErr = err instanceof Error ? err : new Error(String(err));
			if (attempt < retries) ctx.logger.warn(`[Workflow] Step "${step.id}" failed (attempt ${attempt + 1}), retrying: ${lastErr.message}`);
		}
		if (step.onError === "skip") return {
			...base,
			status: "skipped",
			completedAt: Date.now()
		};
		return {
			...base,
			status: "failed",
			error: lastErr?.message ?? "Unknown error",
			completedAt: Date.now()
		};
	}
	interpolate(template, outputs) {
		return template.replace(/\{\{(\w+)\}\}/g, (_, id) => outputs[id] ?? "");
	}
	async executeStep(step, ctx, outputs) {
		switch (step.type) {
			case "llm": {
				const llmStep = step;
				const goal = this.interpolate(llmStep.goal, outputs);
				return (await ctx.sendMessage(goal, llmStep.model ? { model: llmStep.model } : void 0)).contents?.map((c) => "text" in c ? c.text : "").join("") ?? "";
			}
			case "tool": {
				const toolStep = step;
				if (!ctx.toolExecutor) throw new Error("No toolExecutor configured for tool step");
				const args = {};
				for (const [k, v] of Object.entries(toolStep.args ?? {})) args[k] = typeof v === "string" ? this.interpolate(v, outputs) : v;
				const result = await ctx.toolExecutor.execute({
					id: crypto$1.randomUUID(),
					name: toolStep.toolName,
					arguments: args
				}, {
					runId: crypto$1.randomUUID(),
					userId: "workflow"
				});
				if (!result.ok) throw new Error(result.error?.message ?? "Tool failed");
				return result.outputText;
			}
			case "condition": {
				const condStep = step;
				const branchId = new Function("outputs", `return (${condStep.expression})`)(outputs);
				const branchSteps = condStep.branches[branchId];
				if (!branchSteps) throw new Error(`Condition branch "${branchId}" not found`);
				const subResults = [];
				const subOutputs = { ...outputs };
				await this.runSteps(branchSteps, ctx, subResults, subOutputs);
				return subResults.at(-1)?.output ?? "";
			}
			case "parallel": {
				const parallelStep = step;
				return (await Promise.allSettled(parallelStep.steps.map(async (s) => {
					return (await this.runStep(s, ctx, outputs)).output ?? "";
				}))).map((r) => r.status === "fulfilled" ? r.value : `[ERROR: ${r.reason}]`).join("\n");
			}
			case "background": {
				const bgStep = step;
				if (!ctx.jobManager) throw new Error("No jobManager configured for background step");
				return await ctx.jobManager.createAndRun({
					description: bgStep.description,
					userId: "workflow",
					payload: bgStep.goal ? { goal: bgStep.goal } : { workflowDef: bgStep.workflowDef }
				});
			}
			case "plan": {
				const planStep = step;
				const goal = this.interpolate(planStep.goal, outputs);
				return (await ctx.sendMessage(goal, planStep.planningModel ? { model: planStep.planningModel } : void 0)).contents?.map((c) => "text" in c ? c.text : "").join("") ?? "";
			}
			case "subworkflow": {
				const subStep = step;
				const subResult = await this.run(subStep.workflowDef, ctx);
				if (subResult.status === "failed") throw new Error(subResult.error);
				return subResult.finalOutput ?? "";
			}
			default: {
				const _exhaustive = step;
				throw new Error(`Unknown workflow step type: ${_exhaustive.type}`);
			}
		}
	}
};

//#endregion
//#region src/agent/triggers/WorkflowTrigger.ts
/**
* A CronTrigger that runs a WorkflowDefinition when fired.
*
* Usage:
*   const trigger = new WorkflowTrigger({
*     name: 'daily-report',
*     cronExpression: '0 9 * * *',
*     workflowDef: myWorkflow,
*   })
*   await chaite.getTriggerManager().registerTrigger(trigger)
*/
var WorkflowTrigger = class extends CronTrigger {
	workflowDef;
	runAsUserId;
	runAsGroupId;
	constructor(params) {
		super({
			name: params.name,
			description: `Workflow trigger: ${params.name}`,
			cronExpression: params.cronExpression,
			isOneTime: params.isOneTime
		});
		this.workflowDef = params.workflowDef;
		this.runAsUserId = params.userId;
		this.runAsGroupId = params.groupId;
	}
	async execute(_context) {
		const chaite = Chaite.getInstance();
		const engine = chaite.getWorkflowEngine();
		if (!engine) {
			chaite.getLogger().warn(`[WorkflowTrigger] No WorkflowEngine configured, skipping trigger "${this.name}"`);
			return;
		}
		const ctx = chaite.buildAgentRunContext({
			skillName: this.name,
			userId: this.runAsUserId,
			groupId: this.runAsGroupId
		});
		try {
			const result = await engine.run(this.workflowDef, ctx);
			if (result.status === "failed") chaite.getLogger().error(`[WorkflowTrigger] "${this.name}" workflow failed: ${result.error}`);
		} catch (err) {
			chaite.getLogger().error(`[WorkflowTrigger] "${this.name}" threw: ${String(err)}`);
		}
	}
};
/**
* A CronTrigger that resolves and runs a named Skill's workflow when fired.
* The skill must have `executionMode: workflow` and a valid `workflowRef`.
*
* Usage:
*   const trigger = new SkillWorkflowTrigger({
*     name: 'daily-weather',
*     cronExpression: '0 17 * * *',
*     skillName: 'weather-report',
*   })
*/
var SkillWorkflowTrigger = class extends CronTrigger {
	skillName;
	runAsUserId;
	runAsGroupId;
	constructor(params) {
		super({
			name: params.name,
			description: `Skill workflow trigger for: ${params.skillName}`,
			cronExpression: params.cronExpression,
			isOneTime: params.isOneTime
		});
		this.skillName = params.skillName;
		this.runAsUserId = params.userId;
		this.runAsGroupId = params.groupId;
	}
	async execute(_context) {
		const chaite = Chaite.getInstance();
		const registry = chaite.getSkillRegistry();
		if (!registry) {
			chaite.getLogger().warn("[SkillWorkflowTrigger] No SkillRegistry configured");
			return;
		}
		const skill = registry.getSkillByName(this.skillName);
		if (!skill) {
			chaite.getLogger().warn(`[SkillWorkflowTrigger] Skill "${this.skillName}" not found`);
			return;
		}
		if (skill.frontmatter.executionMode !== "workflow" || !skill.frontmatter.workflowRef) {
			chaite.getLogger().warn(`[SkillWorkflowTrigger] Skill "${this.skillName}" is not a workflow skill (executionMode=${skill.frontmatter.executionMode}, workflowRef=${skill.frontmatter.workflowRef})`);
			return;
		}
		const engine = chaite.getWorkflowEngine();
		if (!engine) {
			chaite.getLogger().warn("[SkillWorkflowTrigger] No WorkflowEngine configured");
			return;
		}
		let workflowDef;
		try {
			const buf = await skill.readFile(skill.frontmatter.workflowRef);
			workflowDef = JSON.parse(buf.toString("utf-8"));
		} catch (err) {
			chaite.getLogger().error(`[SkillWorkflowTrigger] Failed to load workflowRef for skill "${this.skillName}": ${String(err)}`);
			return;
		}
		const ctx = chaite.buildAgentRunContext({
			skillName: this.skillName,
			userId: this.runAsUserId,
			groupId: this.runAsGroupId
		});
		try {
			const result = await engine.run(workflowDef, ctx);
			if (result.status === "failed") chaite.getLogger().error(`[SkillWorkflowTrigger] Skill "${this.skillName}" workflow failed: ${result.error}`);
		} catch (err) {
			chaite.getLogger().error(`[SkillWorkflowTrigger] Skill "${this.skillName}" threw: ${String(err)}`);
		}
	}
};

//#endregion
//#region src/agent/scheduler/DynamicScheduler.ts
const TASK_STORAGE_PREFIX = "scheduled_task:";
/**
* DynamicScheduler allows programmatic (LLM-driven) creation of scheduled tasks.
*
* Unlike the static CronTrigger (which requires a developer to write a .js file),
* DynamicScheduler tasks are created at runtime via the schedule_task tool and
* persisted in storage so they can be restored after restarts.
*
* At fire time:
*   1. Build AgentRunContext
*   2. Call runAgent(task, ctx) → the agent fetches data and returns output
*   3. Emit 'job:complete' with the output → consumed by QQ plugin → sends message
*/
var DynamicScheduler = class {
	jobs = /* @__PURE__ */ new Map();
	constructor(opts) {
		this.opts = opts;
	}
	/**
	* Schedule a new task. Returns the task id.
	* @param schedule ISO datetime OR cron expression
	* @param goal Agent goal to run when the task fires
	* @param oneShot If true, runs once and cancels
	*/
	async scheduleTask(params) {
		const taskId = crypto$1.randomUUID();
		const task = {
			id: taskId,
			description: params.description,
			schedule: params.schedule,
			goal: params.goal,
			oneShot: params.oneShot,
			userId: params.userId,
			groupId: params.groupId,
			skillName: params.skillName,
			status: "active",
			createdAt: Date.now()
		};
		const job = this.createJob(task);
		if (!job) throw new Error(`Invalid schedule expression: "${params.schedule}"`);
		task.nextFireAt = job.nextInvocation()?.toISOString() ?? void 0;
		await this.opts.storage.setItem(TASK_STORAGE_PREFIX + taskId, task);
		this.opts.logger.info(`[DynamicScheduler] Task "${task.description}" scheduled (${task.schedule}), next fire: ${task.nextFireAt}`);
		return task;
	}
	async cancelTask(taskId) {
		const task = await this.opts.storage.getItem(TASK_STORAGE_PREFIX + taskId);
		if (!task) return false;
		const job = this.jobs.get(taskId);
		if (job) {
			job.cancel();
			this.jobs.delete(taskId);
		}
		task.status = "cancelled";
		await this.opts.storage.setItem(TASK_STORAGE_PREFIX + taskId, task);
		this.opts.logger.info(`[DynamicScheduler] Task ${taskId} cancelled`);
		return true;
	}
	async getTask(taskId) {
		return this.opts.storage.getItem(TASK_STORAGE_PREFIX + taskId);
	}
	async listTasks(userId) {
		const all = await this.opts.storage.listItems();
		return userId ? all.filter((t) => t.userId === userId && t.status === "active") : all;
	}
	/**
	* Restore all active tasks from storage on startup.
	* Should be called once during initialization.
	*/
	async restoreFromStorage() {
		const tasks = await this.opts.storage.listItems();
		let restored = 0;
		for (const task of tasks) {
			if (task.status !== "active") continue;
			if (task.oneShot && this.isIsoDatetime(task.schedule)) {
				if (new Date(task.schedule) <= /* @__PURE__ */ new Date()) {
					task.status = "done";
					await this.opts.storage.setItem(TASK_STORAGE_PREFIX + task.id, task);
					continue;
				}
			}
			const job = this.createJob(task);
			if (job) {
				task.nextFireAt = job.nextInvocation()?.toISOString() ?? void 0;
				await this.opts.storage.setItem(TASK_STORAGE_PREFIX + task.id, task);
				restored++;
			}
		}
		if (restored > 0) this.opts.logger.info(`[DynamicScheduler] Restored ${restored} scheduled task(s)`);
	}
	createJob(task) {
		const scheduleExpr = this.isIsoDatetime(task.schedule) ? new Date(task.schedule) : task.schedule;
		const job = src_default.scheduleJob(scheduleExpr, () => {
			this.fire(task);
		});
		if (!job) return null;
		this.jobs.set(task.id, job);
		return job;
	}
	fire(task) {
		const ctx = this.opts.buildRunContext(task);
		const run = async () => {
			task.lastFiredAt = Date.now();
			this.opts.logger.info(`[DynamicScheduler] Firing task "${task.description}"`);
			try {
				const output = await this.opts.runAgent(task, ctx);
				this.opts.eventEmitter.emit("job:complete", {
					jobId: task.id,
					userId: task.userId,
					groupId: task.groupId,
					status: "done",
					result: output
				});
				this.opts.logger.info(`[DynamicScheduler] Task "${task.description}" completed`);
			} catch (err) {
				this.opts.logger.error(`[DynamicScheduler] Task "${task.description}" failed: ${String(err)}`);
				this.opts.eventEmitter.emit("job:failed", {
					jobId: task.id,
					userId: task.userId,
					groupId: task.groupId,
					status: "failed",
					error: String(err)
				});
			}
			if (task.oneShot) {
				task.status = "done";
				this.jobs.delete(task.id);
				await this.opts.storage.setItem(TASK_STORAGE_PREFIX + task.id, task);
				this.opts.logger.info(`[DynamicScheduler] One-shot task "${task.description}" done and removed`);
			} else {
				task.nextFireAt = this.jobs.get(task.id)?.nextInvocation()?.toISOString() ?? void 0;
				await this.opts.storage.setItem(TASK_STORAGE_PREFIX + task.id, task);
			}
		};
		run().catch((err) => {
			this.opts.logger.error(`[DynamicScheduler] Unexpected error in task ${task.id}: ${String(err)}`);
		});
	}
	isIsoDatetime(s) {
		return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s) || /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(s);
	}
};

//#endregion
//#region src/agent/mcp/McpServerConfig.ts
/**
* Manager for MCP server configurations.
* CRUD over BasicStorage — no cloud sharing (configs contain private credentials).
*
* These configs are used by Chaite.buildToolExecutor() to create McpToolExecutors
* and attach them to channels at startup.
*/
var McpServerManager = class {
	constructor(storage) {
		this.storage = storage;
	}
	async add(config) {
		const now = Date.now();
		const full = {
			...config,
			id: crypto$1.randomUUID(),
			createdAt: now,
			updatedAt: now
		};
		await this.storage.setItem(full.id, full);
		return full;
	}
	async update(id, patch) {
		const existing = await this.storage.getItem(id);
		if (!existing) return null;
		const updated = {
			...existing,
			...patch,
			id,
			updatedAt: Date.now()
		};
		await this.storage.setItem(id, updated);
		return updated;
	}
	async delete(id) {
		await this.storage.removeItem(id);
	}
	async get(id) {
		return this.storage.getItem(id);
	}
	async list() {
		return this.storage.listItems();
	}
	async listEnabled() {
		return (await this.list()).filter((c) => c.enabled);
	}
	async listEnabledForToolGroups(toolGroupIds) {
		const selected = new Set(toolGroupIds);
		return (await this.listEnabled()).filter((server) => (server.toolGroupIds ?? []).some((id) => selected.has(id)));
	}
};

//#endregion
//#region src/agent/planning/plan.types.ts
function getPlanProgress(plan) {
	const done = plan.steps.filter((s) => s.status === "done").length;
	const current = plan.steps.find((s) => s.status === "running" || s.status === "pending");
	return {
		planId: plan.id,
		goal: plan.goal,
		status: plan.status,
		totalSteps: plan.steps.length,
		doneSteps: done,
		currentStep: current ? {
			index: current.index,
			title: current.title,
			status: current.status
		} : void 0,
		revision: plan.revision
	};
}

//#endregion
//#region src/agent/planning/Planner.ts
/**
* Default LLM-based planner.
* Asks the LLM to produce a JSON plan with structured steps.
* If the LLM output cannot be parsed as structured JSON, falls back to
* a single-step plan with a direct LLM call.
*/
var LlmPlanner = class {
	constructor(planningModel) {
		this.planningModel = planningModel;
	}
	async createPlan(goal, ctx) {
		const systemPrompt = `You are a planning assistant. Given a user goal, produce a structured execution plan.

Respond with ONLY a valid JSON array of steps, no markdown, no explanation. Format:
[
  {
    "title": "Short step title",
    "description": "Detailed description of what this step does",
    "toolHint": "optional_tool_name_or_null",
    "dependsOn": []
  }
]

Rules:
- Break the goal into 2-8 concrete, actionable steps
- Each step should be independently executable
- Use toolHint when a specific tool is clearly needed
- dependsOn should list step titles (exactly as written) that must complete first
- Keep titles short (under 10 words)`;
		let rawJson = "";
		try {
			rawJson = (await ctx.sendMessage(`GOAL: ${goal}`, {
				model: this.planningModel,
				systemOverride: systemPrompt,
				disableHistorySave: true
			})).contents?.map((c) => "text" in c ? c.text : "").join("") ?? "";
		} catch (err) {
			ctx.logger.warn(`[Planner] LLM call failed, falling back to single-step plan: ${String(err)}`);
		}
		return this.parsePlanJson(rawJson, goal);
	}
	parsePlanJson(rawJson, goal) {
		const now = Date.now();
		const planId = crypto$1.randomUUID();
		let rawSteps = [];
		try {
			const jsonMatch = rawJson.match(/\[[\s\S]*\]/);
			if (jsonMatch) rawSteps = JSON.parse(jsonMatch[0]);
		} catch {}
		if (!Array.isArray(rawSteps) || rawSteps.length === 0) rawSteps = [{
			title: "Execute goal",
			description: goal
		}];
		const titleToId = /* @__PURE__ */ new Map();
		const steps = rawSteps.map((raw, i) => {
			const stepId = crypto$1.randomUUID();
			titleToId.set(raw.title, stepId);
			return {
				id: stepId,
				index: i + 1,
				title: raw.title ?? `Step ${i + 1}`,
				description: raw.description ?? "",
				toolHint: raw.toolHint ?? void 0,
				dependsOn: [],
				status: "pending",
				retryCount: 0
			};
		});
		rawSteps.forEach((raw, i) => {
			if (Array.isArray(raw.dependsOn)) steps[i].dependsOn = raw.dependsOn.map((title) => titleToId.get(title)).filter((id) => Boolean(id));
		});
		return {
			id: planId,
			goal,
			steps,
			status: "planning",
			revision: 0,
			createdAt: now,
			updatedAt: now
		};
	}
};

//#endregion
//#region src/agent/planning/PlanReviewer.ts
/**
* LLM-based plan reviewer.
* Asks the LLM whether the remaining steps should be revised given what was learned.
* Only triggers if the step result is significantly unexpected.
*/
var LlmPlanReviewer = class {
	constructor(model) {
		this.model = model;
	}
	async review(plan, completedStepId, ctx) {
		const completedStep = plan.steps.find((s) => s.id === completedStepId);
		if (!completedStep) return { shouldRevise: false };
		const pendingSteps = plan.steps.filter((s) => s.status === "pending" || s.status === "running");
		if (pendingSteps.length === 0) return { shouldRevise: false };
		const doneSteps = plan.steps.filter((s) => s.status === "done");
		const doneContext = doneSteps.map((s) => `[${s.index}] ${s.title}: ${(s.result ?? "").slice(0, 300)}`).join("\n");
		const pendingContext = pendingSteps.map((s) => `[${s.index}] ${s.title}: ${s.description}`).join("\n");
		const systemPrompt = `You are a plan reviewer. Evaluate whether a remaining execution plan needs revision based on what was just learned.

Respond with ONLY a JSON object:
{
  "shouldRevise": true/false,
  "reason": "Brief reason (optional)",
  "revisedSteps": [  // Only include if shouldRevise=true
    { "title": "...", "description": "...", "toolHint": "..." }
  ]
}`;
		const prompt = `GOAL: ${plan.goal}

COMPLETED STEPS:
${doneContext}

JUST COMPLETED: [${completedStep.index}] ${completedStep.title}
Result: ${(completedStep.result ?? "").slice(0, 500)}

REMAINING STEPS:
${pendingContext}

Should the remaining steps be revised?`;
		try {
			const jsonMatch = ((await ctx.sendMessage(prompt, {
				model: this.model,
				systemOverride: systemPrompt,
				disableHistorySave: true
			})).contents?.map((c) => "text" in c ? c.text : "").join("") ?? "").match(/\{[\s\S]*\}/);
			if (!jsonMatch) return { shouldRevise: false };
			const parsed = JSON.parse(jsonMatch[0]);
			if (!parsed.shouldRevise) return {
				shouldRevise: false,
				reason: parsed.reason
			};
			const startIndex = doneSteps.length + 1;
			return {
				shouldRevise: true,
				revisedSteps: (parsed.revisedSteps ?? []).map((raw, i) => ({
					id: crypto$1.randomUUID(),
					index: startIndex + i,
					title: raw.title,
					description: raw.description,
					toolHint: raw.toolHint,
					dependsOn: [],
					status: "pending",
					retryCount: 0
				})),
				reason: parsed.reason
			};
		} catch (err) {
			ctx.logger.warn(`[PlanReviewer] Review failed, keeping original plan: ${String(err)}`);
			return { shouldRevise: false };
		}
	}
};
/**
* No-op reviewer that never revises.
* Use when you want deterministic execution without LLM-based self-correction.
*/
var NoopPlanReviewer = class {
	review(_plan, _completedStepId, _ctx) {
		return Promise.resolve({ shouldRevise: false });
	}
};

//#endregion
//#region src/agent/planning/PlanExecutor.ts
const PLAN_STORAGE_PREFIX = "plan:";
/**
* Executes a Plan created by a Planner.
*
* Lifecycle:
*  1. planner.createPlan → structured Plan object
*  2. Persist plan to storage (planId queryable by check_plan_progress)
*  3. For each pending step (topological order):
*     a. Set status=running, persist
*     b. Execute step (LLM call or tool call based on toolHint)
*     c. Set status=done/failed, persist
*     d. Emit plan:step:end audit event (Chaite.emit job:progress)
*     e. Optional: reviewer.review → if shouldRevise, replace pending steps
*  4. Set plan.status=done/failed, persist
*  5. Return final output
*/
var PlanExecutor = class {
	storagePrefix;
	constructor(opts) {
		this.opts = opts;
		this.storagePrefix = opts.storagePrefix ?? PLAN_STORAGE_PREFIX;
	}
	async execute(goal, ctx, jobId) {
		const plan = await this.opts.planner.createPlan(goal, ctx);
		plan.jobId = jobId;
		plan.status = "executing";
		plan.updatedAt = Date.now();
		await this.savePlan(plan, ctx);
		ctx.emitAudit?.({
			type: "plan:start",
			timestamp: Date.now(),
			planId: plan.id,
			jobId,
			data: {
				goal,
				stepCount: plan.steps.length
			}
		});
		let output = "";
		try {
			output = await this.runPendingSteps(plan, ctx, jobId);
			plan.status = "done";
		} catch (err) {
			plan.status = "failed";
			plan.updatedAt = Date.now();
			await this.savePlan(plan, ctx);
			ctx.emitAudit?.({
				type: "plan:failed",
				timestamp: Date.now(),
				planId: plan.id,
				jobId,
				data: { error: err instanceof Error ? err.message : String(err) }
			});
			throw err;
		}
		plan.updatedAt = Date.now();
		await this.savePlan(plan, ctx);
		ctx.emitAudit?.({
			type: "plan:complete",
			timestamp: Date.now(),
			planId: plan.id,
			jobId,
			data: { output: output.slice(0, 200) }
		});
		return {
			plan,
			output
		};
	}
	async runPendingSteps(plan, ctx, jobId) {
		let lastOutput = "";
		while (true) {
			const nextStep = this.getNextReady(plan);
			if (!nextStep) break;
			nextStep.status = "running";
			nextStep.startedAt = Date.now();
			plan.updatedAt = Date.now();
			await this.savePlan(plan, ctx);
			ctx.emitAudit?.({
				type: "plan:step:start",
				timestamp: Date.now(),
				planId: plan.id,
				jobId,
				stepId: nextStep.id,
				data: {
					title: nextStep.title,
					index: nextStep.index
				}
			});
			ctx.emitAudit?.({
				type: "job:progress",
				timestamp: Date.now(),
				planId: plan.id,
				jobId,
				data: getPlanProgress(plan)
			});
			let stepOutput = "";
			let stepError;
			try {
				stepOutput = await this.executeStep(nextStep, plan, ctx);
				nextStep.status = "done";
				nextStep.result = stepOutput;
				lastOutput = stepOutput;
			} catch (err) {
				if (nextStep.retryCount < (this.opts.maxStepRetries ?? 1)) {
					nextStep.retryCount++;
					nextStep.status = "pending";
					ctx.logger.warn(`[PlanExecutor] Step "${nextStep.title}" failed, retrying (${nextStep.retryCount})`);
				} else {
					nextStep.status = "failed";
					stepError = err instanceof Error ? err.message : String(err);
					nextStep.result = stepError;
				}
			}
			nextStep.completedAt = Date.now();
			plan.updatedAt = Date.now();
			await this.savePlan(plan, ctx);
			ctx.emitAudit?.({
				type: "plan:step:end",
				timestamp: Date.now(),
				planId: plan.id,
				jobId,
				stepId: nextStep.id,
				data: {
					status: nextStep.status,
					title: nextStep.title,
					error: stepError
				}
			});
			if (nextStep.status === "failed") throw new Error(`Plan step "${nextStep.title}" failed: ${stepError}`);
			if (this.opts.reviewer && nextStep.status === "done") {
				plan.status = "reviewing";
				await this.savePlan(plan, ctx);
				const reviewResult = await this.opts.reviewer.review(plan, nextStep.id, ctx);
				if (reviewResult.shouldRevise && reviewResult.revisedSteps) {
					for (let i = plan.steps.length - 1; i >= 0; i--) if (plan.steps[i].status === "pending") plan.steps.splice(i, 1);
					plan.steps.push(...reviewResult.revisedSteps);
					plan.revision++;
					plan.updatedAt = Date.now();
					await this.savePlan(plan, ctx);
					ctx.emitAudit?.({
						type: "plan:step:revised",
						timestamp: Date.now(),
						planId: plan.id,
						jobId,
						data: {
							reason: reviewResult.reason,
							newStepCount: reviewResult.revisedSteps.length
						}
					});
					ctx.logger.info(`[PlanExecutor] Plan revised (revision ${plan.revision}): ${reviewResult.reason}`);
				}
				plan.status = "executing";
				await this.savePlan(plan, ctx);
			}
		}
		return lastOutput;
	}
	getNextReady(plan) {
		const doneIds = new Set(plan.steps.filter((s) => s.status === "done" || s.status === "skipped").map((s) => s.id));
		return plan.steps.find((s) => {
			if (s.status !== "pending") return false;
			return !s.dependsOn || s.dependsOn.every((depId) => doneIds.has(depId));
		}) ?? null;
	}
	async executeStep(step, plan, ctx) {
		const doneContext = plan.steps.filter((s) => s.status === "done" && s.result).map((s) => `[${s.index}] ${s.title}: ${(s.result ?? "").slice(0, 400)}`).join("\n");
		const contextPrefix = doneContext ? `Context from previous steps:\n${doneContext}\n\n` : "";
		if (step.toolHint && ctx.toolExecutor) {
			if ((await ctx.toolExecutor.listAvailableTools?.({
				runId: crypto$1.randomUUID(),
				userId: "planner",
				planId: plan.id
			}))?.some((t) => t.name === step.toolHint)) {
				const result = await ctx.toolExecutor.execute({
					id: crypto$1.randomUUID(),
					name: step.toolHint,
					arguments: {
						query: step.description,
						context: contextPrefix
					}
				}, {
					runId: crypto$1.randomUUID(),
					userId: "planner",
					planId: plan.id
				});
				if (result.ok) return result.outputText;
				ctx.logger.warn(`[PlanExecutor] Tool "${step.toolHint}" failed for step "${step.title}", falling back to LLM`);
			}
		}
		const prompt = `${contextPrefix}Task: ${step.title}\n\nDetails: ${step.description}\n\nGoal: ${plan.goal}`;
		return (await ctx.sendMessage(prompt)).contents?.map((c) => "text" in c ? c.text : "").join("") ?? "";
	}
	async getPlan(planId, ctx) {
		return ctx.storage.getItem(this.storagePrefix + planId);
	}
	async savePlan(plan, ctx) {
		await ctx.storage.setItem(this.storagePrefix + plan.id, plan);
	}
};

//#endregion
//#region src/agent/background/BackgroundJobManager.ts
const JOB_STORAGE_PREFIX = "job:";
/**
* BackgroundJobManager manages the full lifecycle of background jobs:
*   create → queue → run → complete/fail → emit events
*
* Consumers (e.g. karin-plugin-chaite) listen to Chaite EventEmitter:
*   chaite.on('job:complete', (payload: JobCompletePayload) => { ... send QQ message })
*   chaite.on('job:progress', (payload: JobProgressPayload) => { ... update status })
*
* System tools (spawn_background_task, check_job_status) interact with this manager
* via ChaiteContext.getChaite().getBackgroundJobManager().
*/
var BackgroundJobManager = class {
	runningCount = 0;
	maxConcurrent;
	queue = [];
	constructor(opts) {
		this.opts = opts;
		this.maxConcurrent = opts.maxConcurrent ?? 3;
	}
	/**
	* Create a job and schedule it for execution.
	* @returns jobId
	*/
	async createAndRun(spec$7, executor) {
		const jobId = crypto$1.randomUUID();
		const now = Date.now();
		const job = {
			id: jobId,
			description: spec$7.description,
			userId: spec$7.userId,
			groupId: spec$7.groupId,
			skillName: spec$7.skillName,
			conversationId: spec$7.conversationId,
			status: "queued",
			createdAt: now,
			updatedAt: now
		};
		await this.opts.storage.setItem(JOB_STORAGE_PREFIX + jobId, job);
		this.opts.eventEmitter.emit("job:queued", {
			jobId,
			userId: spec$7.userId,
			groupId: spec$7.groupId
		});
		const effectiveExecutor = executor ?? this.makeDefaultExecutor(spec$7);
		setImmediate(() => this.schedule(job, effectiveExecutor));
		return jobId;
	}
	async getJob(jobId) {
		return this.opts.storage.getItem(JOB_STORAGE_PREFIX + jobId);
	}
	async listJobs(userId) {
		const all = await this.opts.storage.listItems();
		return userId ? all.filter((j) => j.userId === userId) : all;
	}
	schedule(job, executor) {
		if (this.runningCount >= this.maxConcurrent) {
			this.queue.push({
				job,
				executor
			});
			this.opts.logger.info(`[BackgroundJobManager] Job ${job.id} queued (${this.queue.length} waiting)`);
			return;
		}
		this.start(job, executor);
	}
	start(job, executor) {
		this.runningCount++;
		const onProgress = (progress) => {
			const payload = {
				jobId: job.id,
				...progress
			};
			this.opts.eventEmitter.emit("job:progress", payload);
		};
		const run = async () => {
			job.status = "running";
			job.updatedAt = Date.now();
			await this.opts.storage.setItem(JOB_STORAGE_PREFIX + job.id, job);
			this.opts.eventEmitter.emit("job:start", {
				jobId: job.id,
				userId: job.userId,
				groupId: job.groupId
			});
			this.opts.logger.info(`[BackgroundJobManager] Job ${job.id} started: "${job.description}"`);
			let result;
			let error;
			try {
				result = await executor(job.id, onProgress);
				job.status = "done";
				job.result = result;
			} catch (err) {
				error = err instanceof Error ? err.message : String(err);
				job.status = "failed";
				job.error = error;
				this.opts.logger.error(`[BackgroundJobManager] Job ${job.id} failed: ${error}`);
			}
			job.updatedAt = Date.now();
			await this.opts.storage.setItem(JOB_STORAGE_PREFIX + job.id, job);
			const eventName = job.status === "done" ? "job:complete" : "job:failed";
			const payload = {
				jobId: job.id,
				userId: job.userId,
				groupId: job.groupId,
				status: job.status,
				result: job.result,
				error: job.error,
				planId: job.planId
			};
			this.opts.eventEmitter.emit(eventName, payload);
			this.opts.logger.info(`[BackgroundJobManager] Job ${job.id} ${job.status}`);
			this.runningCount--;
			this.drainQueue();
		};
		run().catch((err) => {
			this.opts.logger.error(`[BackgroundJobManager] Unexpected error in job ${job.id}: ${String(err)}`);
			this.runningCount--;
			this.drainQueue();
		});
	}
	drainQueue() {
		if (this.queue.length > 0 && this.runningCount < this.maxConcurrent) {
			const next = this.queue.shift();
			this.start(next.job, next.executor);
		}
	}
	/**
	* Default executor used when createAndRun is called without an explicit executor
	* (e.g. from the spawn_background_task tool).
	* Subclasses or factory patterns can override this to inject plan/workflow execution.
	*/
	makeDefaultExecutor(spec$7) {
		return async (jobId, _onProgress) => {
			this.opts.logger.info(`[BackgroundJobManager] Default executor for job ${jobId}: "${spec$7.description}"`);
			return `Job "${spec$7.description}" was queued but no executor was provided.`;
		};
	}
	/**
	* Build an executor that runs a full agent pipeline for a given goal.
	* Called by the Chaite composition root after wiring ctx.
	*/
	buildAgentExecutor(makeRunContext, planExecutor) {
		return async (jobId, onProgress) => {
			const ctx = makeRunContext(jobId);
			if (planExecutor) {
				const job = await this.getJob(jobId);
				const goal$1 = job?.description ?? "execute task";
				const origEmit = ctx.emitAudit;
				ctx.emitAudit = (event) => {
					origEmit?.(event);
					if (event.type === "job:progress" && event.data) onProgress({
						userId: job?.userId ?? "",
						groupId: job?.groupId,
						planId: event.planId,
						stepIndex: event.data.doneSteps,
						stepTotal: event.data.totalSteps,
						stepTitle: event.data.currentStep?.title
					});
				};
				const { output, plan } = await planExecutor.execute(goal$1, ctx, jobId);
				const storedJob = await this.getJob(jobId);
				if (storedJob) {
					storedJob.planId = plan.id;
					await this.opts.storage.setItem(JOB_STORAGE_PREFIX + jobId, storedJob);
				}
				return output;
			}
			const goal = (await this.getJob(jobId))?.description ?? "execute task";
			return (await ctx.sendMessage(goal)).contents?.map((c) => "text" in c ? c.text : "").join("") ?? "";
		};
	}
};

//#endregion
//#region src/agent/tools/system-tools.ts
/**
* Returns the set of built-in system tools to register with Chaite.
* These tools give the LLM the ability to spawn background tasks,
* check job status, and query plan progress — all backed by
* structured storage rather than LLM-narrated status.
*/
function createSystemTools(jobManager, planExecutor) {
	return [
		spawnBackgroundTaskTool(jobManager),
		checkJobStatusTool(jobManager),
		...planExecutor ? [checkPlanProgressTool(planExecutor)] : []
	];
}
function spawnBackgroundTaskTool(jobManager) {
	return {
		name: "spawn_background_task",
		type: "function",
		function: {
			name: "spawn_background_task",
			description: "Spawn a long-running task in the background. Returns a job ID immediately. The user will be notified when the task finishes. Use this when a task will take a long time or involves multiple steps.",
			parameters: {
				type: "object",
				properties: {
					description: {
						type: "string",
						description: "A clear description of the task goal"
					},
					skill_name: {
						type: "string",
						description: "Optional: the skill name to activate for this task"
					}
				},
				required: ["description"]
			}
		},
		async run(args, context) {
			const description = args["description"];
			const skillName = args["skill_name"];
			const event = context?.getEvent();
			const userId = String(event?.sender?.user_id ?? "unknown");
			const groupId = event?.group?.group_id ? String(event.group.group_id) : void 0;
			const jobId = await ((context?.getChaite())?.getBackgroundJobManager() ?? jobManager).createAndRun({
				description,
				userId,
				groupId,
				skillName
			});
			return JSON.stringify({
				jobId,
				message: `Task "${description}" has been started in the background (job: ${jobId}). I'll notify you when it's done.`
			});
		}
	};
}
function checkJobStatusTool(jobManager) {
	return {
		name: "check_job_status",
		type: "function",
		function: {
			name: "check_job_status",
			description: "Check the status of a background job by its job ID. Returns structured status data.",
			parameters: {
				type: "object",
				properties: { job_id: {
					type: "string",
					description: "The job ID returned by spawn_background_task"
				} },
				required: ["job_id"]
			}
		},
		async run(args, context) {
			const jobId = args["job_id"];
			const job = await ((context?.getChaite())?.getBackgroundJobManager() ?? jobManager).getJob(jobId);
			if (!job) return JSON.stringify({ error: `Job "${jobId}" not found` });
			return JSON.stringify({
				jobId: job.id,
				description: job.description,
				status: job.status,
				planId: job.planId,
				result: job.status === "done" ? job.result?.slice(0, 500) : void 0,
				error: job.status === "failed" ? job.error : void 0,
				createdAt: new Date(job.createdAt).toISOString(),
				updatedAt: new Date(job.updatedAt).toISOString()
			});
		}
	};
}
function checkPlanProgressTool(planExecutor) {
	return {
		name: "check_plan_progress",
		type: "function",
		function: {
			name: "check_plan_progress",
			description: "Check the detailed step-by-step progress of a plan by its plan ID. Returns structured progress data including each step status.",
			parameters: {
				type: "object",
				properties: { plan_id: {
					type: "string",
					description: "The plan ID (found in job status or returned by spawn_background_task)"
				} },
				required: ["plan_id"]
			}
		},
		async run(args, context) {
			const planId = args["plan_id"];
			const chaite = context?.getChaite();
			if (!chaite) return JSON.stringify({ error: "No chaite context available" });
			const storage = chaite.getAgentStorage();
			if (!storage) return JSON.stringify({ error: "Agent storage not configured" });
			const plan = await planExecutor.getPlan(planId, {
				sendMessage: () => Promise.reject(/* @__PURE__ */ new Error("not available")),
				storage,
				logger: chaite.getLogger()
			});
			if (!plan) return JSON.stringify({ error: `Plan "${planId}" not found` });
			const progress = getPlanProgress(plan);
			const stepsDetail = plan.steps.map((s) => ({
				index: s.index,
				title: s.title,
				status: s.status,
				result: s.status === "done" ? s.result?.slice(0, 200) : void 0,
				error: s.status === "failed" ? s.result : void 0
			}));
			return JSON.stringify({
				...progress,
				steps: stepsDetail,
				revision: plan.revision
			});
		}
	};
}

//#endregion
//#region src/agent/tools/schedule-tools.ts
/**
* System tools that let the LLM schedule, cancel, and list tasks.
*
* The LLM should:
* - Convert natural language times to ISO datetime or cron expressions
* - Call schedule_task with the structured time + goal description
*
* Example LLM call:
*   schedule_task({
*     schedule: "2024-01-15T17:00:00",
*     goal: "查询今日天气预报",
*     description: "下午五点天气提醒",
*     one_shot: true
*   })
*/
function createScheduleTools(scheduler) {
	return [
		scheduleTaskTool(scheduler),
		cancelScheduledTaskTool(scheduler),
		listScheduledTasksTool(scheduler)
	];
}
function scheduleTaskTool(scheduler) {
	return {
		name: "schedule_task",
		type: "function",
		function: {
			name: "schedule_task",
			description: `Schedule a future task that will run automatically at the specified time.
The system will execute the task and notify you (via QQ) when it's done.

For the 'schedule' parameter:
- One-time: use ISO datetime like "2024-01-15T17:00:00" (today at 5pm = compute current date + T17:00:00)
- Recurring: use cron expression like "0 17 * * *" (every day at 5pm)

Use this when the user asks to do something later, at a specific time, or repeatedly on a schedule.`,
			parameters: {
				type: "object",
				properties: {
					description: {
						type: "string",
						description: "Short human-readable description of the task (shown in notifications)"
					},
					goal: {
						type: "string",
						description: "The task goal — what the agent should do when the task fires. Be specific."
					},
					schedule: {
						type: "string",
						description: "ISO datetime (e.g. \"2024-01-15T17:00:00\") for one-time tasks, or cron expression (e.g. \"0 17 * * *\") for recurring tasks"
					},
					one_shot: {
						type: "boolean",
						description: "true = run once and stop, false = recurring (use cron expression)"
					},
					skill_name: {
						type: "string",
						description: "Optional: name of a Skill whose workflow/plan to execute at fire time. When provided, the task routes directly to that skill instead of running a plain LLM goal. Use this when the task should trigger a specific workflow."
					}
				},
				required: [
					"description",
					"goal",
					"schedule",
					"one_shot"
				]
			}
		},
		async run(args, context) {
			const description = args["description"];
			const goal = args["goal"];
			const scheduleExpr = args["schedule"];
			const oneShot = args["one_shot"];
			const skillName = args["skill_name"];
			const event = context?.getEvent();
			const userId = String(event?.sender?.user_id ?? "unknown");
			const groupId = event?.group?.group_id ? String(event.group.group_id) : void 0;
			try {
				const task = await scheduler.scheduleTask({
					description,
					goal,
					schedule: scheduleExpr,
					oneShot,
					userId,
					groupId,
					skillName
				});
				return JSON.stringify({
					taskId: task.id,
					description: task.description,
					schedule: task.schedule,
					nextFireAt: task.nextFireAt,
					oneShot: task.oneShot,
					skillName: task.skillName,
					message: `已安排任务"${description}"，将在 ${task.nextFireAt ?? task.schedule} 执行${task.skillName ? `，触发技能 "${task.skillName}"` : ""}，完成后会通知你。任务ID: ${task.id}`
				});
			} catch (err) {
				return JSON.stringify({
					error: err instanceof Error ? err.message : String(err),
					hint: "请检查 schedule 格式是否正确。ISO时间示例: \"2024-01-15T17:00:00\"，Cron示例: \"0 17 * * *\""
				});
			}
		}
	};
}
function cancelScheduledTaskTool(scheduler) {
	return {
		name: "cancel_scheduled_task",
		type: "function",
		function: {
			name: "cancel_scheduled_task",
			description: "Cancel a previously scheduled task by its task ID.",
			parameters: {
				type: "object",
				properties: { task_id: {
					type: "string",
					description: "The task ID returned by schedule_task"
				} },
				required: ["task_id"]
			}
		},
		async run(args) {
			const taskId = args["task_id"];
			const cancelled = await scheduler.cancelTask(taskId);
			return JSON.stringify({
				success: cancelled,
				message: cancelled ? `任务 ${taskId} 已取消` : `未找到任务 ${taskId}`
			});
		}
	};
}
function listScheduledTasksTool(scheduler) {
	return {
		name: "list_scheduled_tasks",
		type: "function",
		function: {
			name: "list_scheduled_tasks",
			description: "List all active scheduled tasks for the current user.",
			parameters: {
				type: "object",
				properties: {},
				required: []
			}
		},
		async run(args, context) {
			const event = context?.getEvent();
			const userId = String(event?.sender?.user_id ?? "unknown");
			const tasks = await scheduler.listTasks(userId);
			if (tasks.length === 0) return JSON.stringify({
				tasks: [],
				message: "当前没有已安排的任务"
			});
			return JSON.stringify({ tasks: tasks.map((t) => ({
				taskId: t.id,
				description: t.description,
				schedule: t.schedule,
				nextFireAt: t.nextFireAt,
				oneShot: t.oneShot
			})) });
		}
	};
}

//#endregion
//#region src/index.ts
setStorageLoggerResolver(getLogger);

//#endregion
export { AbstractClient, AbstractHistoryManager, AbstractShareable, AbstractUserModeSelector, AbstractVectorDatabase, BackgroundJobManager, BaseClientOptions, BaseTrigger, CHANNEL_STATUS_MAP, Chaite, ChaiteContext, ChaiteResponse, ChaiteStorage, Channel, ChannelStatistics, ChannelsManager, ChatPreset, ChatPresetManager, ChildProcessSandbox, ClaudeClient, CloudAPI, CronTrigger, CustomTool, DEFAULT_HOST, DEFAULT_PORT, DefaultChannelLoadBalancer, DefaultCloudService, DefaultLogger, DocumentFileParser, DocumentPathParser, DocxBufferParser, DocxFileParser, DriverRegistry, DynamicScheduler, EventTrigger, ExecutableShareableManager, FrontEndAuthHandler, GeminiClient, GlobalConfig, HttpClient, InMemoryHistoryManager, KVHistoryManager, LlmPlanReviewer, LlmPlanner, LocalToolExecutor, McpCapabilityManager, McpServerManager, McpToolExecutor, McpToolProxy, MultipleKeyStrategyChoice, NonExecutableShareableManager, NoopPlanReviewer, OpenAIClient, OperationLogManager, PROCESSOR_TYPE_MAP, PdfBufferParser, PdfFileParser, PlanExecutor, PostProcessor, PostgresDriver, PreProcessor, ProcessorDTO, ProcessorsManager, PureTextBufferParser, PureTextFileParser, RAGManager, RemoteSandboxExecutor, SHAREABLE_COLUMNS, SandboxedToolExecutor, SendMessageOption, SimpleWorkflowRunner, SkillRegistry, SkillWorkflowTrigger, SqlChannelStorage, SqlChatPresetStorage, SqlHistoryManager, SqlKvStorage, SqlMcpServerStorage, SqlOperationLogStorage, SqlProcessorsStorage, SqlToolsGroupStorage, SqlToolsStorage, SqlTriggerStorage, SqlUserStateStorage, SqliteDriver, TextProcessor, ToolDTO, ToolManager, ToolsGroupDTO, ToolsGroupManager, TriggerDTO, TriggerManager, VERSION, VectorizerImpl, WorkflowTrigger, asyncLocalStorage, spec as channelSpec, spec$1 as chatPresetSpec, countPlaceholders, createApp, createClient, createDialect, createHttpClient, createMcpCapabilityTools, createMcpManagementTools, createPostgresDriver, createScheduleTools, createSelfTools, createSystemTools, drivers, extractClassName, getChaiteTables, getKey, getLogger, getPlanProgress, isBase64Image, spec$2 as mcpServerSpec, migrateSqlStorage, spec$3 as operationLogSpec, parseJson, spec$4 as processorsSpec, readShareable, runServer, saveAndLoadModule, stampTimestamps, stringifyJson, toDollarPlaceholders, spec$5 as toolsGroupSpec, toolsSpec, triggerSpec, useEvent, spec$6 as userStateSpec, writeShareable };