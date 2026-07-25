Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
//#region \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
			key = keys[i];
			if (!__hasOwnProp.call(to, key) && key !== except) {
				__defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
		}
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));

//#endregion
let _vue_shared = require("@vue/shared");
let magic_string = require("magic-string");
magic_string = __toESM(magic_string);
let oxc_parser = require("oxc-parser");
let node_path = require("node:path");
node_path = __toESM(node_path);
let node_fs = require("node:fs");
let minimatch = require("minimatch");
let vue_compiler_sfc = require("vue/compiler-sfc");
let lru_cache = require("lru-cache");
let _vue_compiler_dom = require("@vue/compiler-dom");

//#region src/oxcCompat.ts
function mapToOxcLang(lang) {
	switch (lang) {
		case "tsx":
		case "mtsx": return "tsx";
		case "jsx": return "jsx";
		case "ts":
		case "mts":
		case "cts":
		case "mcts": return "ts";
		default: return "js";
	}
}
function parseOxcProgram(filename, source, lang) {
	const { program, comments, errors } = (0, oxc_parser.parseSync)(filename, source, {
		lang: mapToOxcLang(lang),
		sourceType: "module"
	});
	if (errors.length) {
		const first = errors[0];
		const err = new Error(first.message);
		err.pos = first.labels?.[0]?.start ?? 0;
		throw err;
	}
	normalizeOxcAst(program);
	attachLeadingComments(program, comments, source);
	return program;
}
function normalizeOxcAst(root) {
	const seen = /* @__PURE__ */ new WeakSet();
	const queue = [root];
	while (queue.length) {
		const node = queue.pop();
		if (!node || typeof node !== "object") continue;
		if (seen.has(node)) continue;
		seen.add(node);
		normalizeNode(node);
		for (const value of Object.values(node)) if (Array.isArray(value)) {
			for (const item of value) if (item && typeof item === "object") queue.push(item);
		} else if (value && typeof value === "object") queue.push(value);
	}
}
function normalizeNode(node) {
	if (node.typeArguments && !node.typeParameters) node.typeParameters = node.typeArguments;
	if (node.params && !node.parameters && (node.type === "TSFunctionType" || node.type === "TSMethodSignature" || node.type === "TSCallSignatureDeclaration" || node.type === "TSConstructSignatureDeclaration" || node.type === "TSDeclareFunction")) node.parameters = node.params;
	if (node.returnType && !node.typeAnnotation && (node.type === "TSFunctionType" || node.type === "TSMethodSignature" || node.type === "TSCallSignatureDeclaration" || node.type === "TSConstructSignatureDeclaration")) node.typeAnnotation = node.returnType;
	switch (node.type) {
		case "TSTypeParameter":
			if (node.name && typeof node.name === "object" && node.name.type === "Identifier") node.name = node.name.name;
			break;
		case "Literal":
			if (typeof node.value === "string") node.type = "StringLiteral";
			else if (typeof node.value === "number") node.type = "NumericLiteral";
			else if (typeof node.value === "boolean") node.type = "BooleanLiteral";
			else if (node.value === null) node.type = "NullLiteral";
			break;
		case "Property":
			if (node.method || node.kind === "get" || node.kind === "set") {
				const fn = node.value || {};
				node.type = "ObjectMethod";
				node.kind = node.kind === "get" || node.kind === "set" ? node.kind : "method";
				node.params = fn.params || [];
				node.body = fn.body;
				node.async = !!fn.async;
				node.generator = !!fn.generator;
				node.returnType = fn.returnType ?? null;
				node.typeParameters = fn.typeParameters ?? null;
			} else node.type = "ObjectProperty";
			break;
		case "PropertyDefinition":
			node.type = "ClassProperty";
			break;
		case "MethodDefinition": {
			const fn = node.value || {};
			node.type = "ClassMethod";
			node.params = fn.params || [];
			node.body = fn.body;
			node.async = !!fn.async;
			node.generator = !!fn.generator;
			node.returnType = fn.returnType ?? null;
			node.typeParameters = fn.typeParameters ?? null;
			break;
		}
		case "TSInterfaceHeritage":
			node.type = "TSExpressionWithTypeArguments";
			if (node.typeArguments && !node.typeParameters) node.typeParameters = node.typeArguments;
			break;
		case "TSMappedType":
			if (!node.typeParameter) node.typeParameter = {
				type: "TSTypeParameter",
				name: node.key?.name,
				constraint: node.constraint,
				start: node.key?.start ?? node.start,
				end: node.constraint?.end ?? node.key?.end ?? node.end
			};
			break;
		case "TSTypeOperator":
			if (node.operator === "readonly" && (node.typeAnnotation?.type === "TSArrayType" || node.typeAnnotation?.type === "TSTupleType")) {
				const inner = node.typeAnnotation;
				node.type = inner.type;
				for (const [key, value] of Object.entries(inner)) node[key] = value;
			}
			break;
		case "TSEnumDeclaration":
			if (!node.members && node.body?.members) node.members = node.body.members;
			break;
	}
}
function attachLeadingComments(root, comments, source) {
	if (!comments?.length) return;
	const nodes = [];
	const seen = /* @__PURE__ */ new WeakSet();
	const queue = [root];
	while (queue.length) {
		const node = queue.pop();
		if (!node || typeof node !== "object") continue;
		if (seen.has(node)) continue;
		seen.add(node);
		if (typeof node.type === "string" && typeof node.start === "number") nodes.push(node);
		for (const value of Object.values(node)) if (Array.isArray(value)) {
			for (const item of value) if (item && typeof item === "object") queue.push(item);
		} else if (value && typeof value === "object") queue.push(value);
	}
	nodes.sort((a, b) => (a.start ?? 0) - (b.start ?? 0));
	const normalizedComments = comments.filter((c) => typeof c.start === "number" && typeof c.end === "number").map((c) => {
		return {
			type: c.type === "Line" ? "CommentLine" : "CommentBlock",
			value: c.value,
			start: c.start,
			end: c.end
		};
	}).sort((a, b) => a.end - b.end);
	let ci = 0;
	for (const node of nodes) {
		const attached = [];
		while (ci < normalizedComments.length) {
			const comment = normalizedComments[ci];
			if (comment.end > node.start) break;
			const between = source.slice(comment.end, node.start);
			if (/^[\s,]*$/.test(between)) {
				attached.push(comment);
				ci += 1;
			} else ci += 1;
		}
		if (attached.length) node.leadingComments = (node.leadingComments || []).concat(attached);
	}
}

//#endregion
//#region src/utils.ts
const UNKNOWN_TYPE = "Unknown";
function resolveObjectKey(node, computed) {
	switch (node.type) {
		case "StringLiteral":
		case "NumericLiteral":
		case "Literal": return String(node.value);
		case "Identifier": if (!computed) return node.name;
	}
}
function concatStrings(strs) {
	return strs.filter((s) => !!s).join(", ");
}
function isLiteralNode(node) {
	return node.type.endsWith("Literal");
}
function toRuntimeTypeString(types) {
	return types.length > 1 ? `[${types.join(", ")}]` : types[0];
}
function getImportedName(specifier) {
	if (specifier.type === "ImportSpecifier") return specifier.imported.type === "Identifier" ? specifier.imported.name : specifier.imported.value;
	else if (specifier.type === "ImportNamespaceSpecifier") return "*";
	return "default";
}
function getId(node) {
	return node.type === "Identifier" ? node.name : node.type === "StringLiteral" ? node.value : null;
}
function getStringLiteralKey(node) {
	return node.computed ? node.key.type === "TemplateLiteral" && !node.key.expressions.length ? node.key.quasis.map((q) => q.value.cooked).join("") : null : node.key.type === "Identifier" ? node.key.name : node.key.type === "StringLiteral" ? node.key.value : node.key.type === "NumericLiteral" ? String(node.key.value) : node.key.type === "Literal" ? typeof node.key.value === "string" || typeof node.key.value === "number" ? String(node.key.value) : null : null;
}
const identity = (str) => str;
const fileNameLowerCaseRegExp = /[^\u0130\u0131\u00DFa-z0-9\\/:\-_. ]+/g;
const toLowerCase = (str) => str.toLowerCase();
function toFileNameLowerCase(x) {
	return fileNameLowerCaseRegExp.test(x) ? x.replace(fileNameLowerCaseRegExp, toLowerCase) : x;
}
/**
* We need `getCanonicalFileName` when creating ts module resolution cache,
* but TS does not expose it directly. This implementation is repllicated from
* the TS source code.
*/
function createGetCanonicalFileName(useCaseSensitiveFileNames) {
	return useCaseSensitiveFileNames ? identity : toFileNameLowerCase;
}
const normalize = (node_path.default.posix || node_path.default).normalize;
const windowsSlashRE = /\\/g;
function normalizePath(p) {
	return normalize(p.replace(windowsSlashRE, "/"));
}
const joinPaths = (node_path.default.posix || node_path.default).join;
/**
* key may contain symbols
* e.g. onUpdate:modelValue -> "onUpdate:modelValue"
*/
const propNameEscapeSymbolsRE = /[ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~\-]/;
function getEscapedPropName(key) {
	return propNameEscapeSymbolsRE.test(key) ? JSON.stringify(key) : key;
}
function isJS(...langs) {
	return langs.some((lang) => lang === "js" || lang === "jsx");
}
function isTS(...langs) {
	return langs.some((lang) => lang === "ts" || lang === "tsx");
}

//#endregion
//#region src/context.ts
var ScriptCompileContext = class {
	isJS;
	isTS;
	isCE = false;
	scriptAst;
	scriptSetupAst;
	source;
	filename;
	s;
	startOffset;
	endOffset;
	scope;
	globalScopes;
	userImports = Object.create(null);
	hasDefinePropsCall = false;
	hasDefineEmitCall = false;
	hasDefineExposeCall = false;
	hasDefaultExportName = false;
	hasDefaultExportRender = false;
	hasDefineOptionsCall = false;
	hasDefineSlotsCall = false;
	hasDefineModelCall = false;
	propsCall;
	propsDecl;
	propsRuntimeDecl;
	propsTypeDecl;
	propsDestructureDecl;
	propsDestructuredBindings = Object.create(null);
	propsDestructureRestId;
	propsRuntimeDefaults;
	emitsRuntimeDecl;
	emitsTypeDecl;
	emitDecl;
	emitsCall;
	modelDecls = Object.create(null);
	optionsRuntimeDecl;
	bindingMetadata = {};
	helperImports = /* @__PURE__ */ new Set();
	helper(key) {
		this.helperImports.add(key);
		return `_${key}`;
	}
	/**
	* to be exposed on compiled script block for HMR cache busting
	*/
	deps;
	/**
	* cache for resolved fs
	*/
	fs;
	descriptor;
	options;
	constructor(descriptor, options) {
		this.descriptor = descriptor;
		this.options = options;
		this.source = descriptor.source;
		this.filename = descriptor.filename;
		this.s = new magic_string.default(this.source);
		this.startOffset = descriptor.scriptSetup?.loc.start.offset;
		this.endOffset = descriptor.scriptSetup?.loc.end.offset;
		const { script, scriptSetup } = descriptor;
		const scriptLang = script && script.lang;
		const scriptSetupLang = scriptSetup && scriptSetup.lang;
		this.isJS = isJS(scriptLang, scriptSetupLang);
		this.isTS = isTS(scriptLang, scriptSetupLang);
		const customElement = options.customElement;
		const filename = this.descriptor.filename;
		if (customElement) this.isCE = typeof customElement === "boolean" ? customElement : customElement(filename);
		function parse(input, offset) {
			try {
				return parseOxcProgram(descriptor.filename, input, scriptLang || scriptSetupLang);
			} catch (e) {
				e.message = `[vue/compiler-sfc] ${e.message}\n\n${descriptor.filename}\n${(0, _vue_shared.generateCodeFrame)(descriptor.source, e.pos + offset, e.pos + offset + 1)}`;
				throw e;
			}
		}
		this.scriptAst = descriptor.script && parse(descriptor.script.content, descriptor.script.loc.start.offset);
		this.scriptSetupAst = descriptor.scriptSetup && parse(descriptor.scriptSetup.content, this.startOffset);
	}
	getString(node, scriptSetup = true) {
		return (scriptSetup ? this.descriptor.scriptSetup : this.descriptor.script).content.slice(node.start, node.end);
	}
	warn(msg, node, scope) {
		console.warn(generateError(msg, node, this, scope));
	}
	error(msg, node, scope) {
		throw new Error(`[@vue/compiler-sfc] ${generateError(msg, node, this, scope)}`);
	}
};
function generateError(msg, node, ctx, scope) {
	const offset = scope ? scope.offset : ctx.startOffset;
	return `${msg}\n\n${(scope || ctx.descriptor).filename}\n${(0, _vue_shared.generateCodeFrame)((scope || ctx.descriptor).source, node.start + offset, node.end + offset)}`;
}

//#endregion
//#region src/cache.ts
function createCache(max = 500) {
	/* v8 ignore next 3 */
	if (globalThis.__GLOBAL__ || globalThis.__ESM_BROWSER__) return /* @__PURE__ */ new Map();
	return new lru_cache.LRUCache({ max });
}

//#endregion
//#region src/resolveType.ts
function resolveClassMembers(node, scope, typeParameters) {
	const res = { props: {} };
	if (node.body && node.body.body) {
		for (const e of node.body.body) if (e.type === "ClassProperty" || e.type === "ClassMethod") {
			if (e.static) continue;
			if (e.accessibility === "private" || e.accessibility === "protected") continue;
			if (typeParameters) {
				scope = createChildScope(scope);
				scope.isGenericScope = true;
				Object.assign(scope.types, typeParameters);
			}
			e._ownerScope = scope;
			const name = getStringLiteralKey(e);
			if (name !== null) {
				const typeNode = e.type === "ClassProperty" && e.typeAnnotation && e.typeAnnotation.type === "TSTypeAnnotation" ? e.typeAnnotation.typeAnnotation : { type: "TSAnyKeyword" };
				res.props[name] = createProperty(e.key, typeNode, scope, !!e.optional);
			}
		}
	}
	if (node.superClass) {}
	return res;
}
const SupportedBuiltinsSet = new Set([
	"Partial",
	"Required",
	"Record",
	"Readonly",
	"Pick",
	"Omit",
	"FlatArray",
	"Extract",
	"Exclude",
	"InstanceType",
	"Awaited",
	"Parameters"
]);
var TypeScope = class {
	filename;
	source;
	offset;
	imports;
	types;
	declares;
	constructor(filename, source, offset = 0, imports = Object.create(null), types = Object.create(null), declares = Object.create(null)) {
		this.filename = filename;
		this.source = source;
		this.offset = offset;
		this.imports = imports;
		this.types = types;
		this.declares = declares;
	}
	isGenericScope = false;
	resolvedImportSources = Object.create(null);
	exportedTypes = Object.create(null);
	exportedDeclares = Object.create(null);
};
/**
* Resolve arbitrary type node to a list of type elements that can be then
* mapped to runtime props or emits.
*/
function resolveTypeElements(ctx, node, scope, typeParameters) {
	const canCache = !typeParameters;
	if (canCache && node._resolvedElements) return node._resolvedElements;
	const resolved = innerResolveTypeElements(ctx, node, node._ownerScope || scope || ctxToScope(ctx), typeParameters);
	return canCache ? node._resolvedElements = resolved : resolved;
}
function innerResolveTypeElements(ctx, node, scope, typeParameters) {
	if (node.leadingComments && node.leadingComments.some((c) => c.value.includes("@vue-ignore"))) return { props: {} };
	switch (node.type) {
		case "TSTypeLiteral": return typeElementsToMap(ctx, node.members, scope, typeParameters);
		case "TSInterfaceDeclaration": return resolveInterfaceMembers(ctx, node, scope, typeParameters);
		case "ClassDeclaration": return resolveClassMembers(node, scope, typeParameters);
		case "TSTypeAliasDeclaration":
		case "TSTypeAnnotation":
		case "TSParenthesizedType": return resolveTypeElements(ctx, node.typeAnnotation, scope, typeParameters);
		case "TSNeverKeyword": return { props: {} };
		case "TSFunctionType": return {
			props: {},
			calls: [node]
		};
		case "TSTupleType": {
			const res = { props: {} };
			node.elementTypes.forEach((type, index) => {
				const elementType = type.type === "TSNamedTupleMember" ? type.elementType : type;
				res.props[String(index)] = createProperty({
					type: "NumericLiteral",
					value: index
				}, elementType, scope, type.type === "TSNamedTupleMember" ? !!type.optional : false);
			});
			return res;
		}
		case "TSUnionType":
		case "TSIntersectionType": return mergeElements(node.types.map((t) => resolveTypeElements(ctx, t, scope, typeParameters)), node.type);
		case "TSMappedType": return resolveMappedType(ctx, node, scope, typeParameters);
		case "TSIndexedAccessType": return mergeElements(resolveIndexType(ctx, node, scope, typeParameters).map((t) => resolveTypeElements(ctx, t, t._ownerScope, typeParameters)), "TSUnionType");
		case "TSConditionalType": return resolveConditionalType(ctx, node, scope, typeParameters);
		case "TSInterfaceHeritage": return resolveTypeElements(ctx, {
			...node,
			type: "TSExpressionWithTypeArguments",
			typeParameters: node.typeParameters ?? node.typeArguments ?? null
		}, scope, typeParameters);
		case "TSExpressionWithTypeArguments":
		case "TSTypeReference": {
			const nodeTypeParams = getTypeParamInstantiation(node);
			const typeName = getReferenceName(node);
			if ((typeName === "ExtractPropTypes" || typeName === "ExtractPublicPropTypes") && nodeTypeParams && scope.imports[typeName]?.source === "vue") return resolveExtractPropTypes(resolveTypeElements(ctx, nodeTypeParams.params[0], scope, typeParameters), scope);
			const resolved = resolveTypeReference(ctx, node, scope);
			if (resolved) {
				let typeParams;
				if ((resolved.type === "TSTypeAliasDeclaration" || resolved.type === "TSInterfaceDeclaration" || resolved.type === "ClassDeclaration") && resolved.typeParameters && resolved.typeParameters.type !== "Noop" && nodeTypeParams) {
					typeParams = Object.create(null);
					resolved.typeParameters.params.forEach((p, i) => {
						let param = typeParameters && typeParameters[p.name];
						if (!param) param = nodeTypeParams.params[i];
						typeParams[p.name] = param;
					});
				}
				return resolveTypeElements(ctx, resolved, resolved._ownerScope, typeParams);
			} else {
				if (typeof typeName === "string") {
					if (typeParameters && typeParameters[typeName]) return resolveTypeElements(ctx, typeParameters[typeName], scope, typeParameters);
					if (SupportedBuiltinsSet.has(typeName)) return resolveBuiltin(ctx, node, typeName, scope, typeParameters);
					else if (typeName === "ReturnType" && nodeTypeParams) {
						const ret = resolveReturnType(ctx, nodeTypeParams.params[0], scope, typeParameters);
						if (ret) return resolveTypeElements(ctx, ret, scope);
					}
				}
				return ctx.error(`Unresolvable type reference or unsupported built-in utility type`, node, scope);
			}
		}
		case "TSImportType": {
			const nodeTypeParams = getTypeParamInstantiation(node);
			const importArg = node.argument ?? node.source;
			const importSource = importArg?.value;
			if (importArg && getId(importArg) === "vue" && node.qualifier?.type === "Identifier" && node.qualifier.name === "ExtractPropTypes" && nodeTypeParams) return resolveExtractPropTypes(resolveTypeElements(ctx, nodeTypeParams.params[0], scope), scope);
			const resolved = resolveTypeReference(ctx, node, importSourceToScope(ctx, importArg, scope, importSource));
			if (resolved) {
				let typeParams;
				if ((resolved.type === "TSTypeAliasDeclaration" || resolved.type === "TSInterfaceDeclaration" || resolved.type === "ClassDeclaration") && resolved.typeParameters && resolved.typeParameters.type !== "Noop" && nodeTypeParams) {
					typeParams = Object.create(null);
					resolved.typeParameters.params.forEach((p, i) => {
						typeParams[p.name] = nodeTypeParams.params[i];
					});
				}
				return resolveTypeElements(ctx, resolved, resolved._ownerScope, typeParams);
			}
			break;
		}
		case "TSTypeQuery":
			{
				const resolved = resolveTypeReference(ctx, node, scope);
				if (resolved) return resolveTypeElements(ctx, resolved, resolved._ownerScope);
			}
			break;
		case "TSAsExpression":
		case "TSTypeAssertion": return resolveTypeElements(ctx, node.expression, scope, typeParameters);
		case "ObjectExpression": return resolveObjectExpression(ctx, node, scope);
		case "VariableDeclarator":
			if (node.init) return resolveTypeElements(ctx, node.init, scope, typeParameters);
			break;
	}
	return ctx.error(`Unresolvable type: ${node.type}`, node, scope);
}
function typeElementsToMap(ctx, elements, scope = ctxToScope(ctx), typeParameters) {
	const res = { props: {} };
	for (const e of elements) if (e.type === "TSPropertySignature" || e.type === "TSMethodSignature") {
		if (typeParameters) {
			scope = createChildScope(scope);
			scope.isGenericScope = true;
			Object.assign(scope.types, typeParameters);
		}
		e._ownerScope = scope;
		const name = getStringLiteralKey(e);
		if (name !== null) res.props[name] = e;
		else ctx.error(`Unsupported computed key in type referenced by a macro`, e.key, scope);
	} else if (e.type === "TSCallSignatureDeclaration") (res.calls || (res.calls = [])).push(e);
	return res;
}
function mergeElements(maps, type) {
	if (maps.length === 1) return maps[0];
	const res = { props: {} };
	const { props: baseProps } = res;
	for (const { props, calls } of maps) {
		for (const key in props) if (!(0, _vue_shared.hasOwn)(baseProps, key)) baseProps[key] = props[key];
		else baseProps[key] = createProperty(baseProps[key].key, {
			type,
			types: [baseProps[key], props[key]]
		}, baseProps[key]._ownerScope, baseProps[key].optional || props[key].optional);
		if (calls) (res.calls || (res.calls = [])).push(...calls);
	}
	return res;
}
function createProperty(key, typeAnnotation, scope, optional) {
	return {
		type: "TSPropertySignature",
		key,
		kind: "get",
		optional,
		typeAnnotation: {
			type: "TSTypeAnnotation",
			typeAnnotation
		},
		_ownerScope: scope
	};
}
function resolveInterfaceMembers(ctx, node, scope, typeParameters) {
	const base = typeElementsToMap(ctx, node.body.body, node._ownerScope, typeParameters);
	if (node.extends) for (const ext of node.extends) try {
		const { props, calls } = resolveTypeElements(ctx, ext, scope, typeParameters);
		for (const key in props) if (!(0, _vue_shared.hasOwn)(base.props, key)) base.props[key] = props[key];
		if (calls) (base.calls || (base.calls = [])).push(...calls);
	} catch (e) {
		if (e instanceof Error && e.message.includes("TypeScript is required")) throw e;
		ctx.error("Failed to resolve extends base type.\nIf this previously worked in 3.2, you can instruct the compiler to ignore this extend by adding /* @vue-ignore */ before it, for example:\n\ninterface Props extends /* @vue-ignore */ Base {}\n\nNote: both in 3.2 or with the ignore, the properties in the base type are treated as fallthrough attrs at runtime.", ext, scope);
	}
	return base;
}
function resolveMappedType(ctx, node, scope, typeParameters) {
	const res = { props: {} };
	let keys;
	if (node.nameType) {
		const { name, constraint } = node.typeParameter;
		scope = createChildScope(scope);
		Object.assign(scope.types, { [name]: constraint });
		keys = resolveStringType(ctx, node.nameType, scope, typeParameters);
	} else keys = resolveStringType(ctx, node.typeParameter.constraint, scope, typeParameters);
	let propScope = scope;
	if (typeParameters) {
		propScope = createChildScope(scope);
		propScope.isGenericScope = true;
		Object.assign(propScope.types, typeParameters);
	}
	for (const key of keys) {
		let perPropScope = propScope;
		if (node.typeParameter.name) {
			perPropScope = createChildScope(propScope);
			Object.assign(perPropScope.types, { [node.typeParameter.name]: {
				type: "TSLiteralType",
				literal: {
					type: "StringLiteral",
					value: key
				}
			} });
		}
		const typeAnnotation = { ...node.typeAnnotation };
		if (typeAnnotation.type === "TSIndexedAccessType") typeAnnotation.indexType = { ...typeAnnotation.indexType };
		const optional = node.optional === "+" || node.optional === true || node.optional !== "-" && !!node.optional;
		res.props[key] = createProperty({
			type: "Identifier",
			name: key
		}, typeAnnotation, perPropScope, optional);
	}
	return res;
}
function resolveIndexType(ctx, node, scope, typeParameters) {
	if (node.indexType.type === "TSNumberKeyword") return resolveArrayElementType(ctx, node.objectType, scope, typeParameters);
	const { indexType, objectType } = node;
	const types = [];
	let keys;
	let resolved;
	if (indexType.type === "TSStringKeyword") {
		resolved = resolveTypeElements(ctx, objectType, scope, typeParameters);
		keys = Object.keys(resolved.props);
	} else {
		keys = resolveStringType(ctx, indexType, scope, typeParameters);
		resolved = resolveTypeElements(ctx, objectType, scope, typeParameters);
	}
	for (const key of keys) {
		const targetType = resolved.props[key]?.typeAnnotation?.typeAnnotation;
		if (targetType) {
			targetType._ownerScope = resolved.props[key]._ownerScope;
			types.push(targetType);
		}
	}
	return types;
}
function resolveArrayElementType(ctx, node, scope, typeParameters) {
	if (node.type === "TSArrayType") return [node.elementType];
	if (node.type === "TSTupleType") return node.elementTypes.map((t) => t.type === "TSNamedTupleMember" ? t.elementType : t);
	if (node.type === "TSTypeReference") if (getReferenceName(node) === "Array" && node.typeParameters) return node.typeParameters.params;
	else {
		const name = getReferenceName(node);
		if (typeof name === "string" && typeParameters && typeParameters[name]) return resolveArrayElementType(ctx, typeParameters[name], scope, typeParameters);
		const resolved = resolveTypeReference(ctx, node, scope);
		if (resolved) return resolveArrayElementType(ctx, resolved, scope, typeParameters);
	}
	if (node.type === "TSTypeQuery") {
		const resolved = resolveTypeReference(ctx, node, scope);
		if (resolved) return resolveArrayElementType(ctx, resolved, scope, typeParameters);
	}
	if (node.type === "TSParenthesizedType") return resolveArrayElementType(ctx, node.typeAnnotation, scope, typeParameters);
	if (node.type === "ArrayExpression") return node.elements.map((e) => e ? inferTypeFromExpression(ctx, e, scope) : { type: "TSAnyKeyword" });
	if (node.type === "TSAsExpression" || node.type === "TSTypeAssertion") return resolveArrayElementType(ctx, node.expression, scope, typeParameters);
	if (node.type === "VariableDeclarator" && node.init) {
		let init = node.init;
		while (init.type === "TSAsExpression" || init.type === "TSTypeAssertion") init = init.expression;
		if (init.type === "ArrayExpression") return init.elements.map((e) => e ? inferTypeFromExpression(ctx, e, scope) : { type: "TSAnyKeyword" });
	}
	return ctx.error("Failed to resolve element type from target type", node, scope);
}
function resolveStringType(ctx, node, scope, typeParameters) {
	switch (node.type) {
		case "Literal":
			if (typeof node.value === "string" || typeof node.value === "number") return [String(node.value)];
			break;
		case "StringLiteral": return [node.value];
		case "NumericLiteral": return [String(node.value)];
		case "TSIntrinsicKeyword": return [];
		case "TSNeverKeyword": return [];
		case "TSStringKeyword": return null;
		case "TSLiteralType": return resolveStringType(ctx, node.literal, scope, typeParameters);
		case "TSUnionType":
		case "TSIntersectionType": {
			if (node.type === "TSUnionType") return node.types.map((t) => resolveStringType(ctx, t, scope, typeParameters)).flat();
			let res = null;
			for (const t of node.types) {
				if (t.type === "TSStringKeyword") continue;
				const keys = resolveStringType(ctx, t, scope, typeParameters);
				if (res === null) res = keys;
				else res = res.filter((k) => keys.includes(k));
			}
			return res || [];
		}
		case "TemplateLiteral": return resolveTemplateKeys(ctx, node, scope, typeParameters);
		case "TSTemplateLiteralType": return resolveTSTemplateLiteralType(ctx, node, scope, typeParameters);
		case "TSTypeReference": {
			const resolved = resolveTypeReference(ctx, node, scope);
			if (resolved) {
				if (resolved.type === "TSTypeAliasDeclaration") {
					if (node.typeParameters) {
						const typeParams = Object.create(null);
						if (resolved.typeParameters) resolved.typeParameters.params.forEach((p, i) => {
							typeParams[p.name] = node.typeParameters.params[i];
						});
						return resolveStringType(ctx, resolved.typeAnnotation, resolved._ownerScope, typeParams);
					}
					return resolveStringType(ctx, resolved.typeAnnotation, resolved._ownerScope, typeParameters);
				}
				return resolveStringType(ctx, resolved, scope, typeParameters);
			}
			if (node.typeName.type === "Identifier") {
				const name = node.typeName.name;
				if (typeParameters && typeParameters[name]) return resolveStringType(ctx, typeParameters[name], scope, typeParameters);
				const getParam = (index = 0) => resolveStringType(ctx, node.typeParameters.params[index], scope, typeParameters);
				switch (name) {
					case "Exclude": {
						const excluded = getParam(1);
						return getParam(0).filter((s) => !excluded.includes(s));
					}
					case "Extract": {
						const extracted = getParam(1);
						return getParam(0).filter((s) => extracted.includes(s));
					}
					case "Uppercase": return getParam().map((s) => s.toUpperCase());
					case "Lowercase": return getParam().map((s) => s.toLowerCase());
					case "Capitalize": return getParam().map(_vue_shared.capitalize);
					case "Uncapitalize": return getParam().map((s) => s[0].toLowerCase() + s.slice(1));
				}
			}
			break;
		}
		case "TSConditionalType": {
			const checkType = node.checkType;
			const extendsType = node.extendsType;
			const resolvedCheckType = resolveCheckType(ctx, checkType, scope, typeParameters);
			if (resolvedCheckType.type === "TSUnionType") return resolvedCheckType.types.flatMap((t) => {
				let currentTypeParameters = typeParameters;
				if (checkType.type === "TSTypeReference" && checkType.typeName.type === "Identifier") currentTypeParameters = {
					...typeParameters,
					[checkType.typeName.name]: t
				};
				if (checkAssignability(ctx, t, extendsType, scope, currentTypeParameters)) return resolveStringType(ctx, node.trueType, scope, currentTypeParameters);
				else return resolveStringType(ctx, node.falseType, scope, currentTypeParameters);
			});
			if (checkAssignability(ctx, resolvedCheckType, extendsType, scope, typeParameters)) return resolveStringType(ctx, node.trueType, scope, typeParameters);
			else return resolveStringType(ctx, node.falseType, scope, typeParameters);
		}
		case "TSTypeOperator":
			if (node.operator === "keyof") {
				const resolved = resolveTypeElements(ctx, node.typeAnnotation, scope, typeParameters);
				return Object.keys(resolved.props);
			}
			break;
		case "TSIndexedAccessType": return resolveIndexType(ctx, node, scope, typeParameters).flatMap((t) => resolveStringType(ctx, t, t._ownerScope || scope, typeParameters));
	}
	return ctx.error("Failed to resolve index type into finite keys", node, scope);
}
function resolveTSTemplateLiteralType(ctx, node, scope, typeParameters) {
	return resolveTemplateKeys(ctx, {
		type: "TemplateLiteral",
		quasis: node.quasis,
		expressions: node.types,
		loc: node.loc,
		start: node.start,
		end: node.end
	}, scope, typeParameters);
}
function resolveTemplateKeys(ctx, node, scope, typeParameters) {
	if (!node.expressions.length) return [node.quasis[0].value.raw];
	const res = [];
	const e = node.expressions[0];
	const q = node.quasis[0];
	const leading = q ? q.value.raw : ``;
	const resolved = resolveStringType(ctx, e, scope, typeParameters);
	const restResolved = resolveTemplateKeys(ctx, {
		...node,
		expressions: node.expressions.slice(1),
		quasis: q ? node.quasis.slice(1) : node.quasis
	}, scope, typeParameters);
	for (const r of resolved) for (const rr of restResolved) res.push(leading + r + rr);
	return res;
}
function resolveBuiltin(ctx, node, name, scope, typeParameters) {
	const typeParamNodes = (node.typeParameters ?? node.typeArguments)?.params;
	const resolveT = () => resolveTypeElements(ctx, typeParamNodes[0], scope, typeParameters);
	switch (name) {
		case "Partial": {
			let t;
			try {
				t = resolveT();
			} catch {
				return { props: {} };
			}
			const res = {
				props: {},
				calls: t.calls
			};
			Object.keys(t.props).forEach((key) => {
				res.props[key] = {
					...t.props[key],
					optional: true
				};
			});
			return res;
		}
		case "Required": {
			let t;
			try {
				t = resolveT();
			} catch {
				return { props: {} };
			}
			const res = {
				props: {},
				calls: t.calls
			};
			Object.keys(t.props).forEach((key) => {
				res.props[key] = {
					...t.props[key],
					optional: false
				};
			});
			return res;
		}
		case "Readonly": try {
			return resolveT();
		} catch {
			return { props: {} };
		}
		case "Pick": {
			let t;
			try {
				t = resolveT();
			} catch {
				return { props: {} };
			}
			const picked = resolveStringType(ctx, typeParamNodes[1], scope, typeParameters);
			const res = {
				props: {},
				calls: t.calls
			};
			for (const key of picked) res.props[key] = t.props[key];
			return res;
		}
		case "Omit": {
			let t;
			try {
				t = resolveT();
			} catch {
				return { props: {} };
			}
			const omitted = resolveStringType(ctx, typeParamNodes[1], scope, typeParameters);
			const res = {
				props: {},
				calls: t.calls
			};
			for (const key in t.props) if (!omitted.includes(key)) res.props[key] = t.props[key];
			return res;
		}
		case "Record": {
			const keysParam = typeParamNodes[0];
			const valueType = typeParamNodes[1];
			if (keysParam.type === "TSStringKeyword") return { props: {} };
			const keys = resolveStringType(ctx, keysParam, scope, typeParameters);
			const res = { props: {} };
			for (const key of keys) res.props[key] = createProperty({
				type: "Identifier",
				name: key
			}, valueType, scope, false);
			return res;
		}
		case "Extract":
		case "Exclude": {
			const t = typeParamNodes[0];
			const u = typeParamNodes[1];
			const members = resolveUnionMembers(ctx, t, scope, typeParameters);
			const filtered = [];
			for (const member of members) {
				const isAssignable = checkAssignability(ctx, member, u, scope, typeParameters);
				if (name === "Extract" ? isAssignable : !isAssignable) filtered.push(member);
			}
			return mergeElements(filtered.map((m) => resolveTypeElements(ctx, m, scope, typeParameters)), "TSUnionType");
		}
		case "InstanceType": {
			const t = typeParamNodes[0];
			if (t.type !== "TSTypeReference" && t.type !== "TSImportType" && t.type !== "TSExpressionWithTypeArguments" && t.type !== "TSTypeQuery") return { props: {} };
			const resolved = resolveTypeReference(ctx, t, scope);
			if (resolved) {
				if (resolved.type === "ClassDeclaration") return resolveTypeElements(ctx, resolved, resolved._ownerScope);
			}
			return { props: {} };
		}
		case "Awaited": {
			const t = typeParamNodes[0];
			return resolveTypeElements(ctx, resolveAwaitedType(ctx, t, scope, typeParameters), scope, typeParameters);
		}
		case "Parameters": return { props: {} };
	}
	return { props: {} };
}
function resolveAwaitedType(ctx, node, scope, typeParameters) {
	if (node.type === "TSTypeReference") {
		if (getReferenceName(node) === "Promise" && node.typeParameters) return resolveAwaitedType(ctx, node.typeParameters.params[0], scope, typeParameters);
		const resolved = resolveTypeReference(ctx, node, scope);
		if (resolved) return resolveAwaitedType(ctx, resolved, resolved._ownerScope);
	} else if (node.type === "TSTypeAliasDeclaration") return resolveAwaitedType(ctx, node.typeAnnotation, scope, typeParameters);
	return node;
}
function resolveUnionMembers(ctx, node, scope, typeParameters) {
	switch (node.type) {
		case "TSUnionType": return node.types.flatMap((t) => resolveUnionMembers(ctx, t, scope, typeParameters));
		case "TSTypeReference": {
			const resolved = resolveTypeReference(ctx, node, scope);
			if (resolved) {
				if (resolved.type === "TSUnionType" || resolved.type === "TSTypeAliasDeclaration") return resolveUnionMembers(ctx, resolved, resolved._ownerScope);
				return [node];
			}
			if (node.typeName.type === "Identifier" && typeParameters && typeParameters[node.typeName.name]) return resolveUnionMembers(ctx, typeParameters[node.typeName.name], scope, typeParameters);
			break;
		}
		case "TSTypeAliasDeclaration": return resolveUnionMembers(ctx, node.typeAnnotation, scope, typeParameters);
		case "TSParenthesizedType": return resolveUnionMembers(ctx, node.typeAnnotation, scope, typeParameters);
	}
	return [node];
}
function checkAssignability(ctx, t, u, scope, typeParameters) {
	if (t === u) return true;
	if (t.type === "TSLiteralType") t = t.literal;
	if (u.type === "TSLiteralType") u = u.literal;
	if (t.type === "TSTypeReference") {
		const resolved = resolveTypeReference(ctx, t, scope);
		if (resolved) return checkAssignability(ctx, resolved, u, scope, typeParameters);
		if (t.typeName.type === "Identifier" && typeParameters && typeParameters[t.typeName.name]) return checkAssignability(ctx, typeParameters[t.typeName.name], u, scope, typeParameters);
	}
	if (u.type === "TSTypeReference") {
		const resolved = resolveTypeReference(ctx, u, scope);
		if (resolved) return checkAssignability(ctx, t, resolved, scope, typeParameters);
		if (u.typeName.type === "Identifier" && typeParameters && typeParameters[u.typeName.name]) return checkAssignability(ctx, t, typeParameters[u.typeName.name], scope, typeParameters);
	}
	if (t.type === u.type) {
		if (t.type === "StringLiteral" || t.type === "NumericLiteral" || t.type === "BooleanLiteral") {
			const match = t.value === u.value;
			if (!match) console.error("checkAssignability literal mismatch:", t.value, u.value);
			return match;
		}
		if (t.type === "TSStringKeyword" || t.type === "TSNumberKeyword" || t.type === "TSBooleanKeyword" || t.type === "TSAnyKeyword") return true;
	}
	if (t.type === "StringLiteral" && u.type === "TSStringKeyword") return true;
	if (t.type === "NumericLiteral" && u.type === "TSNumberKeyword") return true;
	if (t.type === "BooleanLiteral" && u.type === "TSBooleanKeyword") return true;
	if (t.type === "TSTypeReference" && u.type === "TSTypeReference") {
		const tName = getReferenceName(t);
		const uName = getReferenceName(u);
		if (tName === uName) {
			const tResolved = resolveTypeReference(ctx, t, scope);
			const uResolved = resolveTypeReference(ctx, u, scope);
			if (tResolved && uResolved && tResolved === uResolved) return true;
			if (typeParameters && typeof tName === "string" && typeof uName === "string" && typeParameters[tName] && typeParameters[uName]) return true;
		}
	}
	if (u.type === "TSObjectKeyword") {
		if (t.type === "TSTypeLiteral" || t.type === "TSInterfaceDeclaration" || t.type === "ClassDeclaration" || t.type === "TSObjectKeyword") return true;
	}
	if (t.type === "TSTypeLiteral" && u.type === "TSTypeLiteral") {
		for (const uMember of u.members) if (uMember.type === "TSPropertySignature" && uMember.key.type === "Identifier") {
			const key = uMember.key.name;
			const tMember = t.members.find((m) => m.type === "TSPropertySignature" && m.key.type === "Identifier" && m.key.name === key);
			if (!tMember) return false;
			if (tMember.typeAnnotation && uMember.typeAnnotation) {
				const tType = tMember.typeAnnotation.typeAnnotation;
				const uType = uMember.typeAnnotation.typeAnnotation;
				if (!checkAssignability(ctx, tType, uType, scope, typeParameters)) return false;
			}
		}
		return true;
	}
	return false;
}
function resolveTypeReference(ctx, node, scope, name, onlyExported = false) {
	const canCache = !scope?.isGenericScope;
	if (canCache && node._resolvedReference) return node._resolvedReference;
	const resolved = innerResolveTypeReference(ctx, scope || ctxToScope(ctx), name || getReferenceName(node), node, onlyExported);
	return canCache ? node._resolvedReference = resolved : resolved;
}
function innerResolveTypeReference(ctx, scope, name, node, onlyExported) {
	if (typeof name === "string") if (scope.imports[name]) return resolveTypeFromImport(ctx, node, name, scope);
	else {
		const lookupSource = node.type === "TSTypeQuery" ? onlyExported ? scope.exportedDeclares : scope.declares : onlyExported ? scope.exportedTypes : scope.types;
		if (lookupSource[name]) return lookupSource[name];
		else {
			const globalScopes = resolveGlobalScope(ctx);
			if (globalScopes) for (const s of globalScopes) {
				const src = node.type === "TSTypeQuery" ? s.declares : s.types;
				if (src[name]) {
					(ctx.deps || (ctx.deps = /* @__PURE__ */ new Set())).add(s.filename);
					return src[name];
				}
			}
		}
	}
	else {
		let ns = innerResolveTypeReference(ctx, scope, name[0], node, onlyExported);
		if (ns) {
			if (ns.type !== "TSModuleDeclaration") ns = ns._ns;
			if (ns) return innerResolveTypeReference(ctx, moduleDeclToScope(ctx, ns, ns._ownerScope || scope), name.length > 2 ? name.slice(1) : name[name.length - 1], node, !ns.declare);
		}
	}
}
function getReferenceName(node) {
	const ref = node.type === "TSTypeReference" ? node.typeName : node.type === "TSExpressionWithTypeArguments" ? node.expression : node.type === "TSImportType" ? node.qualifier : node.exprName;
	if (ref?.type === "Identifier") return ref.name;
	else if (ref?.type === "TSQualifiedName") return qualifiedNameToPath(ref);
	else return "default";
}
function getTypeParamInstantiation(node) {
	if (node?.typeParameters && node.typeParameters.type !== "Noop") return node.typeParameters;
	if (node?.typeArguments) return node.typeArguments;
}
function qualifiedNameToPath(node) {
	if (node.type === "Identifier") return [node.name];
	else return [...qualifiedNameToPath(node.left), node.right.name];
}
function resolveGlobalScope(ctx) {
	if (ctx.options.globalTypeFiles) {
		if (!resolveFS(ctx)) throw new Error("[vue/compiler-sfc] globalTypeFiles requires fs access.");
		return ctx.options.globalTypeFiles.map((file) => fileToScope(ctx, normalizePath(file), true));
	}
}
let ts;
let loadTS;
/**
* @private
*/
function registerTS(_loadTS) {
	loadTS = _loadTS;
	ts = void 0;
}
function resolveFS(ctx) {
	if (ctx.fs) return ctx.fs;
	if (!ts && loadTS) try {
		ts = loadTS();
	} catch (err) {
		if (typeof err.message === "string" && err.message.includes("Cannot find module")) throw new Error("Failed to load TypeScript, which is required for resolving imported types. Please make sure \"TypeScript\" is installed as a project dependency.");
		else throw new Error("Failed to load TypeScript for resolving imported types.");
	}
	const fs = ctx.options.fs || ts?.sys;
	if (!fs) return;
	return ctx.fs = {
		fileExists(file) {
			if (file.endsWith(".vue") && !file.endsWith(".d.vue")) file = file.replace(/\.ts$/, "");
			return fs.fileExists(file);
		},
		readFile(file) {
			if (file.endsWith(".vue") && !file.endsWith(".d.vue")) file = file.replace(/\.ts$/, "");
			return fs.readFile(file);
		},
		realpath: fs.realpath
	};
}
function resolveTypeFromImport(ctx, node, name, scope) {
	const { source, imported } = scope.imports[name];
	return innerResolveTypeReference(ctx, importSourceToScope(ctx, node, scope, source), imported, node, true);
}
function importSourceToScope(ctx, node, scope, source) {
	let fs;
	try {
		fs = resolveFS(ctx);
	} catch (err) {
		return ctx.error(err.message, node, scope);
	}
	if (!fs) return ctx.error("No fs option provided to `compileScript` in non-Node environment. File system access is required for resolving imported types.", node, scope);
	let resolved = scope.resolvedImportSources[source];
	if (!resolved) {
		if (source.startsWith(".")) resolved = resolveExt((0, node_path.join)((0, node_path.dirname)(scope.filename), source), fs);
		else if ((0, node_path.isAbsolute)(source)) resolved = resolveExt(source, fs);
		else {
			if (!ts) {
				if (loadTS) ts = loadTS();
				if (!ts) return ctx.error(`Failed to resolve import source ${JSON.stringify(source)}. TypeScript is required as a peer dep for vue in order to support resolving types from module imports.`, node, scope);
			}
			resolved = resolveWithTS(scope.filename, source, ts, fs);
		}
		if (resolved) resolved = scope.resolvedImportSources[source] = normalizePath(resolved);
	}
	if (resolved) {
		(ctx.deps || (ctx.deps = /* @__PURE__ */ new Set())).add(resolved);
		return fileToScope(ctx, resolved);
	} else return ctx.error(`Failed to resolve import source ${JSON.stringify(source)}.`, node, scope);
}
function resolveExt(filename, fs) {
	filename = filename.replace(/\.js$/, "");
	const tryResolve = (filename) => {
		if (fs.fileExists(filename)) return filename;
	};
	return tryResolve(`${filename}.ts`) || tryResolve(`${filename}.tsx`) || tryResolve(`${filename}.d.ts`) || tryResolve(`${filename}.mts`) || tryResolve(`${filename}.cts`) || tryResolve(`${filename}.d.mts`) || tryResolve(`${filename}.d.cts`) || tryResolve(joinPaths(filename, `index.ts`)) || tryResolve(joinPaths(filename, `index.tsx`)) || tryResolve(joinPaths(filename, `index.d.ts`)) || tryResolve(joinPaths(filename, `index.mts`)) || tryResolve(joinPaths(filename, `index.cts`)) || tryResolve(joinPaths(filename, `index.d.mts`)) || tryResolve(joinPaths(filename, `index.d.cts`)) || tryResolve(filename);
}
function resolveObjectExpression(ctx, node, scope) {
	const res = { props: {} };
	for (const prop of node.properties) if (prop.type === "ObjectProperty" && prop.key.type === "Identifier") {
		const name = prop.key.name;
		res.props[name] = createProperty(prop.key, inferTypeFromExpression(ctx, prop.value, scope), scope, false);
	}
	return res;
}
function inferTypeFromExpression(ctx, node, scope) {
	switch (node.type) {
		case "ObjectExpression": return {
			type: "TSTypeLiteral",
			members: node.properties.map((p) => {
				if (p.type === "ObjectProperty" && p.key.type === "Identifier") return createProperty(p.key, inferTypeFromExpression(ctx, p.value, scope), scope, false);
			}).filter(Boolean)
		};
		case "ArrayExpression": return {
			type: "TSTupleType",
			elementTypes: node.elements.map((e) => e ? inferTypeFromExpression(ctx, e, scope) : { type: "TSAnyKeyword" })
		};
		case "Identifier":
			if ([
				"String",
				"Number",
				"Boolean",
				"Array",
				"Object",
				"Function",
				"Symbol",
				"Error",
				"Date",
				"Promise",
				"RegExp",
				"Map",
				"Set",
				"WeakMap",
				"WeakSet"
			].includes(node.name)) return {
				type: "TSTypeReference",
				typeName: {
					type: "Identifier",
					name: `${node.name}Constructor`
				}
			};
			return { type: "TSAnyKeyword" };
		case "StringLiteral":
		case "NumericLiteral":
		case "BooleanLiteral": return {
			type: "TSLiteralType",
			literal: node
		};
		case "TSAsExpression":
		case "TSTypeAssertion": return node.typeAnnotation;
	}
	return { type: "TSAnyKeyword" };
}
const tsConfigCache = createCache();
const tsConfigRefMap = /* @__PURE__ */ new Map();
function resolveWithTS(containingFile, source, ts, fs) {
	if (!(0, node_path.isAbsolute)(containingFile)) containingFile = (0, node_path.resolve)(process.cwd(), containingFile);
	try {
		containingFile = (0, node_fs.realpathSync)(containingFile);
	} catch (e) {}
	const configPath = ts.findConfigFile(containingFile, fs.fileExists);
	let tsCompilerOptions;
	let tsResolveCache;
	if (configPath) {
		let configs;
		const normalizedConfigPath = normalizePath(configPath);
		const cached = tsConfigCache.get(normalizedConfigPath);
		if (!cached) {
			configs = loadTSConfig(configPath, ts, fs).map((config) => ({ config }));
			tsConfigCache.set(normalizedConfigPath, configs);
		} else configs = cached;
		let matchedConfig;
		if (configs.length === 1) matchedConfig = configs[0];
		else {
			const [major, minor] = ts.versionMajorMinor.split(".").map(Number);
			const getPattern = (base, p) => {
				const supportsConfigDir = major > 5 || major === 5 && minor >= 5;
				return p.startsWith("${configDir}") && supportsConfigDir ? normalizePath(p.replace("${configDir}", (0, node_path.dirname)(configPath))) : joinPaths(base, p);
			};
			for (const c of configs) {
				const base = normalizePath(c.config.options.pathsBasePath || (0, node_path.dirname)(c.config.options.configFilePath));
				const included = c.config.raw?.include;
				const excluded = c.config.raw?.exclude;
				if (!included && (!base || containingFile.startsWith(base)) || included?.some((p) => (0, minimatch.minimatch)(containingFile, getPattern(base, p)))) {
					if (excluded && excluded.some((p) => (0, minimatch.minimatch)(containingFile, getPattern(base, p)))) continue;
					matchedConfig = c;
					break;
				}
			}
			if (!matchedConfig) matchedConfig = configs[configs.length - 1];
		}
		tsCompilerOptions = matchedConfig.config.options;
		tsResolveCache = matchedConfig.cache || (matchedConfig.cache = ts.createModuleResolutionCache(process.cwd(), createGetCanonicalFileName(ts.sys.useCaseSensitiveFileNames), tsCompilerOptions));
	} else tsCompilerOptions = {};
	const res = ts.resolveModuleName(source, containingFile, tsCompilerOptions, fs, tsResolveCache);
	if (res.resolvedModule) {
		let filename = res.resolvedModule.resolvedFileName;
		if (filename.endsWith(".vue") && !filename.endsWith(".d.vue")) filename = filename.replace(/\.ts$/, "");
		return fs.realpath ? fs.realpath(filename) : filename;
	}
}
function loadTSConfig(configPath, ts, fs, visited = /* @__PURE__ */ new Set()) {
	const parseConfigHost = globalThis.__TEST__ ? {
		...fs,
		useCaseSensitiveFileNames: true,
		readDirectory: () => []
	} : ts.sys;
	const config = ts.parseJsonConfigFileContent(ts.readConfigFile(configPath, fs.readFile).config, parseConfigHost, (0, node_path.dirname)(configPath), void 0, configPath);
	const res = [config];
	visited.add(configPath);
	if (config.projectReferences) for (const ref of config.projectReferences) {
		const refPath = ts.resolveProjectReferencePath(ref);
		if (visited.has(refPath) || !fs.fileExists(refPath)) continue;
		tsConfigRefMap.set(refPath, configPath);
		res.unshift(...loadTSConfig(refPath, ts, fs, visited));
	}
	return res;
}
const fileToScopeCache = createCache();
/**
* @private
*/
function invalidateTypeCache(filename) {
	filename = normalizePath(filename);
	fileToScopeCache.delete(filename);
	tsConfigCache.delete(filename);
	const affectedConfig = tsConfigRefMap.get(filename);
	if (affectedConfig) tsConfigCache.delete(affectedConfig);
}
function fileToScope(ctx, filename, asGlobal = false) {
	const cached = fileToScopeCache.get(filename);
	if (cached) return cached;
	const fs = resolveFS(ctx);
	const source = fs.readFile(filename) || "";
	const body = parseFile(filename, source, fs);
	const scope = new TypeScope(filename, source, 0, recordImports(body));
	recordTypes(ctx, body, scope, asGlobal);
	fileToScopeCache.set(filename, scope);
	return scope;
}
function parseFile(filename, content, fs) {
	const ext = (0, node_path.extname)(filename);
	if (ext === "" || ext === ".mts" || ext === ".tsx" || ext === ".mtsx" || ext === ".cts" || ext === ".mcts") return parseOxcProgram(filename, content, ext.slice(1)).body;
	const isUnknownTypeSource = !/\.[cm]?[tj]sx?$/.test(filename);
	const arbitraryTypeSource = `${filename.slice(0, -ext.length)}.d${ext}.ts`;
	if (isUnknownTypeSource && fs.fileExists(arbitraryTypeSource)) return parseOxcProgram(arbitraryTypeSource, fs.readFile(arbitraryTypeSource), "ts").body;
	if (ext === ".vue") {
		const { descriptor: { script, scriptSetup } } = (0, vue_compiler_sfc.parse)(content);
		if (!script && !scriptSetup) return [];
		const scriptOffset = script ? script.loc.start.offset : Infinity;
		const scriptSetupOffset = scriptSetup ? scriptSetup.loc.start.offset : Infinity;
		const firstBlock = scriptOffset < scriptSetupOffset ? script : scriptSetup;
		const secondBlock = scriptOffset < scriptSetupOffset ? scriptSetup : script;
		let scriptContent = " ".repeat(Math.min(scriptOffset, scriptSetupOffset)) + firstBlock.content;
		if (secondBlock) scriptContent += " ".repeat(secondBlock.loc.start.offset - script.loc.end.offset) + secondBlock.content;
		const lang = script?.lang || scriptSetup?.lang;
		return parseOxcProgram(filename, scriptContent, lang).body;
	}
	return parseOxcProgram(filename, content, ext.slice(1)).body;
}
function ctxToScope(ctx) {
	if (ctx.scope) return ctx.scope;
	const body = "ast" in ctx ? ctx.ast : ctx.scriptAst ? [...ctx.scriptAst.body, ...ctx.scriptSetupAst.body] : ctx.scriptSetupAst.body;
	const scope = new TypeScope(ctx.filename, ctx.source, "startOffset" in ctx ? ctx.startOffset : 0, "userImports" in ctx ? Object.create(ctx.userImports) : recordImports(body));
	recordTypes(ctx, body, scope);
	return ctx.scope = scope;
}
function moduleDeclToScope(ctx, node, parentScope) {
	if (node._resolvedChildScope) return node._resolvedChildScope;
	const scope = createChildScope(parentScope);
	if (node.body.type === "TSModuleDeclaration") {
		const decl = node.body;
		decl._ownerScope = scope;
		const id = getId(decl.id);
		scope.types[id] = scope.exportedTypes[id] = decl;
	} else recordTypes(ctx, node.body.body, scope);
	return node._resolvedChildScope = scope;
}
function createChildScope(parentScope) {
	return new TypeScope(parentScope.filename, parentScope.source, parentScope.offset, Object.create(parentScope.imports), Object.create(parentScope.types), Object.create(parentScope.declares));
}
const importExportRE = /^Import|^Export/;
function recordTypes(ctx, body, scope, asGlobal = false) {
	const { types, declares, exportedTypes, exportedDeclares, imports } = scope;
	const isAmbient = asGlobal ? !body.some((s) => importExportRE.test(s.type)) : false;
	for (const stmt of body) if (asGlobal) {
		if (isAmbient) {
			if (stmt.declare) recordType(stmt, types, declares);
		} else if (stmt.type === "TSModuleDeclaration" && stmt.global) for (const s of stmt.body.body) if (s.type === "ExportNamedDeclaration" && s.declaration) recordType(s.declaration, types, declares);
		else recordType(s, types, declares);
	} else recordType(stmt, types, declares);
	if (!asGlobal) {
		for (const stmt of body) if (stmt.type === "ExportNamedDeclaration") {
			if (stmt.declaration) {
				recordType(stmt.declaration, types, declares);
				recordType(stmt.declaration, exportedTypes, exportedDeclares);
			} else for (const spec of stmt.specifiers) if (spec.type === "ExportSpecifier") {
				const local = spec.local.name;
				const exported = getId(spec.exported);
				if (stmt.source) {
					imports[exported] = {
						source: stmt.source.value,
						imported: local
					};
					exportedTypes[exported] = {
						type: "TSTypeReference",
						typeName: {
							type: "Identifier",
							name: local
						},
						_ownerScope: scope
					};
				} else if (types[local]) exportedTypes[exported] = types[local];
			}
		} else if (stmt.type === "ExportAllDeclaration") {
			const sourceScope = importSourceToScope(ctx, stmt.source, scope, stmt.source.value);
			Object.assign(scope.exportedTypes, sourceScope.exportedTypes);
			Object.assign(scope.exportedDeclares, sourceScope.exportedDeclares);
		} else if (stmt.type === "ExportDefaultDeclaration" && stmt.declaration) {
			if (stmt.declaration.type !== "Identifier") {
				recordType(stmt.declaration, types, declares, "default");
				recordType(stmt.declaration, exportedTypes, exportedDeclares, "default");
			} else if (types[stmt.declaration.name]) exportedTypes.default = types[stmt.declaration.name];
		}
	}
	for (const key of Object.keys(types)) {
		const node = types[key];
		node._ownerScope = scope;
		if (node._ns) node._ns._ownerScope = scope;
	}
	for (const key of Object.keys(declares)) declares[key]._ownerScope = scope;
}
function recordType(node, types, declares, overwriteId) {
	switch (node.type) {
		case "TSInterfaceDeclaration":
		case "TSEnumDeclaration":
		case "TSModuleDeclaration": {
			const id = overwriteId || getId(node.id);
			const existing = types[id];
			if (existing) {
				if (node.type === "TSModuleDeclaration") {
					if (existing.type === "TSModuleDeclaration") mergeNamespaces(existing, node);
					else attachNamespace(existing, node);
					break;
				}
				if (existing.type === "TSModuleDeclaration") {
					types[id] = node;
					attachNamespace(node, existing);
					break;
				}
				if (existing.type !== node.type) break;
				if (node.type === "TSInterfaceDeclaration") existing.body.body.push(...node.body.body);
				else existing.members.push(...node.members);
			} else types[id] = node;
			break;
		}
		case "ClassDeclaration":
			if (overwriteId || node.id) {
				const name = overwriteId || getId(node.id);
				types[name] = node;
				declares[name] = node;
			}
			break;
		case "TSTypeAliasDeclaration":
			types[node.id.name] = node.typeParameters ? node : node.typeAnnotation;
			break;
		case "TSDeclareFunction":
			if (node.id) declares[node.id.name] = node;
			break;
		case "VariableDeclaration":
			if (node.declare) {
				for (const decl of node.declarations) if (decl.id.type === "Identifier" && decl.id.typeAnnotation) declares[decl.id.name] = decl.id.typeAnnotation.typeAnnotation;
			} else for (const decl of node.declarations) if (decl.id.type === "Identifier" && decl.init) declares[decl.id.name] = decl.init;
			break;
	}
}
function mergeNamespaces(to, from) {
	const toBody = to.body;
	const fromBody = from.body;
	if (toBody.type === "TSModuleDeclaration") if (fromBody.type === "TSModuleDeclaration") mergeNamespaces(toBody, fromBody);
	else fromBody.body.push({
		type: "ExportNamedDeclaration",
		declaration: toBody,
		exportKind: "type",
		specifiers: []
	});
	else if (fromBody.type === "TSModuleDeclaration") toBody.body.push({
		type: "ExportNamedDeclaration",
		declaration: fromBody,
		exportKind: "type",
		specifiers: []
	});
	else toBody.body.push(...fromBody.body);
}
function attachNamespace(to, ns) {
	if (!to._ns) to._ns = ns;
	else mergeNamespaces(to._ns, ns);
}
function recordImports(body) {
	const imports = Object.create(null);
	for (const s of body) recordImport(s, imports);
	return imports;
}
function recordImport(node, imports) {
	if (node.type !== "ImportDeclaration") return;
	for (const s of node.specifiers) imports[s.local.name] = {
		imported: getImportedName(s),
		source: node.source.value
	};
}
function inferRuntimeType(ctx, node, scope = node._ownerScope || ctxToScope(ctx), isKeyOf = false, typeParameters) {
	if (node.leadingComments && node.leadingComments.some((c) => c.value.includes("@vue-ignore"))) return [UNKNOWN_TYPE];
	try {
		switch (node.type) {
			case "TSStringKeyword": return ["String"];
			case "TSNumberKeyword": return ["Number"];
			case "TSBooleanKeyword": return ["Boolean"];
			case "TSObjectKeyword": return ["Object"];
			case "TSNullKeyword":
			case "TSUndefinedKeyword":
			case "TSVoidKeyword": return ["null"];
			case "TSTypeAliasDeclaration": return inferRuntimeType(ctx, node.typeAnnotation, scope, isKeyOf, typeParameters);
			case "TSTypeLiteral":
			case "TSInterfaceDeclaration": {
				const types = /* @__PURE__ */ new Set();
				const members = node.type === "TSTypeLiteral" ? node.members : node.body.body;
				for (const m of members) if (isKeyOf) if (m.type === "TSPropertySignature" && m.key.type === "NumericLiteral") types.add("Number");
				else if (m.type === "TSIndexSignature") {
					const annotation = m.parameters[0].typeAnnotation;
					if (annotation && annotation.type !== "Noop") {
						const type = inferRuntimeType(ctx, annotation.typeAnnotation, scope)[0];
						if (type === UNKNOWN_TYPE) return [UNKNOWN_TYPE];
						types.add(type);
					}
				} else types.add("String");
				else if (m.type === "TSCallSignatureDeclaration" || m.type === "TSConstructSignatureDeclaration") types.add("Function");
				else types.add("Object");
				return types.size ? Array.from(types) : [isKeyOf ? UNKNOWN_TYPE : "Object"];
			}
			case "TSPropertySignature":
				if (node.typeAnnotation) return inferRuntimeType(ctx, node.typeAnnotation.typeAnnotation, scope);
				break;
			case "TSMethodSignature":
			case "TSFunctionType": return ["Function"];
			case "TSArrayType":
			case "TSTupleType": return ["Array"];
			case "TSConditionalType": {
				const resolvedCheckType = resolveCheckType(ctx, node.checkType, scope, typeParameters);
				if (resolvedCheckType.type === "TSUnionType") return ["Object"];
				return inferRuntimeType(ctx, checkAssignability(ctx, resolvedCheckType, node.extendsType, scope, typeParameters) ? node.trueType : node.falseType, scope, isKeyOf, typeParameters);
			}
			case "TSLiteralType": switch (node.literal.type) {
				case "StringLiteral": return ["String"];
				case "BooleanLiteral": return ["Boolean"];
				case "NumericLiteral":
				case "BigIntLiteral": return ["Number"];
				default: return [UNKNOWN_TYPE];
			}
			case "TSTypeReference": {
				const resolved = resolveTypeReference(ctx, node, scope);
				if (resolved) {
					if (resolved.type === "TSTypeAliasDeclaration") {
						if (resolved.typeAnnotation.type === "TSFunctionType") return ["Function"];
						if (node.typeParameters) {
							const typeParams = Object.create(null);
							if (resolved.typeParameters) resolved.typeParameters.params.forEach((p, i) => {
								typeParams[p.name] = node.typeParameters.params[i];
							});
							return inferRuntimeType(ctx, resolved.typeAnnotation, resolved._ownerScope, isKeyOf, typeParams);
						}
					}
					return inferRuntimeType(ctx, resolved, resolved._ownerScope, isKeyOf);
				}
				if (node.typeName.type === "Identifier") {
					if (typeParameters && typeParameters[node.typeName.name]) return inferRuntimeType(ctx, typeParameters[node.typeName.name], scope, isKeyOf, typeParameters);
					if (isKeyOf) switch (node.typeName.name) {
						case "String":
						case "Array":
						case "ArrayLike":
						case "Parameters":
						case "ConstructorParameters":
						case "ReadonlyArray": return ["String", "Number"];
						case "Record":
						case "Partial":
						case "Required":
						case "Readonly":
							if (node.typeParameters && node.typeParameters.params[0]) return inferRuntimeType(ctx, node.typeParameters.params[0], scope, true);
							break;
						case "Pick":
						case "Extract":
							if (node.typeParameters && node.typeParameters.params[1]) return inferRuntimeType(ctx, node.typeParameters.params[1], scope);
							break;
						case "Function":
						case "Object":
						case "Set":
						case "Map":
						case "WeakSet":
						case "WeakMap":
						case "Date":
						case "Promise":
						case "Error":
						case "Uppercase":
						case "Lowercase":
						case "Capitalize":
						case "Uncapitalize":
						case "ReadonlyMap":
						case "ReadonlySet": return ["String"];
					}
					else switch (node.typeName.name) {
						case "Array":
						case "Function":
						case "Object":
						case "Set":
						case "Map":
						case "WeakSet":
						case "WeakMap":
						case "Date":
						case "Promise":
						case "Error": return [node.typeName.name];
						case "Partial":
						case "Required":
						case "Readonly":
						case "Record":
						case "Pick":
						case "Omit":
						case "InstanceType": return ["Object"];
						case "Uppercase":
						case "Lowercase":
						case "Capitalize":
						case "Uncapitalize": return ["String"];
						case "Parameters":
						case "ConstructorParameters":
						case "ReadonlyArray": return ["Array"];
						case "ReadonlyMap": return ["Map"];
						case "ReadonlySet": return ["Set"];
						case "NonNullable":
							if (node.typeParameters && node.typeParameters.params[0]) return inferRuntimeType(ctx, node.typeParameters.params[0], scope).filter((t) => t !== "null");
							break;
						case "Extract":
							if (node.typeParameters && node.typeParameters.params[1]) return inferRuntimeType(ctx, node.typeParameters.params[1], scope);
							break;
						case "Exclude":
						case "OmitThisParameter":
							if (node.typeParameters && node.typeParameters.params[0]) return inferRuntimeType(ctx, node.typeParameters.params[0], scope);
							break;
					}
				}
				break;
			}
			case "TSParenthesizedType": return inferRuntimeType(ctx, node.typeAnnotation, scope);
			case "TSUnionType": return flattenTypes(ctx, node.types, scope, isKeyOf, typeParameters);
			case "TSIntersectionType": return flattenTypes(ctx, node.types, scope, isKeyOf, typeParameters).filter((t) => t !== UNKNOWN_TYPE);
			case "TSIndexedAccessType": return flattenTypes(ctx, resolveIndexType(ctx, node, scope, typeParameters), scope, isKeyOf, typeParameters);
			case "TSMappedType": {
				const { typeAnnotation, typeParameter } = node;
				if (typeAnnotation && typeAnnotation.type === "TSIndexedAccessType" && typeParameter && typeParameter.constraint && typeParameters) {
					const constraint = typeParameter.constraint;
					if (constraint.type === "TSTypeOperator" && constraint.operator === "keyof" && constraint.typeAnnotation && constraint.typeAnnotation.type === "TSTypeReference" && constraint.typeAnnotation.typeName.type === "Identifier") {
						const typeName = constraint.typeAnnotation.typeName.name;
						const index = typeAnnotation.indexType;
						const obj = typeAnnotation.objectType;
						if (obj && obj.type === "TSTypeReference" && obj.typeName.type === "Identifier" && obj.typeName.name === typeName && index && index.type === "TSTypeReference" && index.typeName.type === "Identifier" && index.typeName.name === typeParameter.name) {
							const targetType = typeParameters[typeName];
							if (targetType) return inferRuntimeType(ctx, targetType, scope);
						}
					}
				}
				return ["Object"];
			}
			case "TSEnumDeclaration": return inferEnumType(node);
			case "TSSymbolKeyword": return ["Symbol"];
			case "ClassDeclaration": return ["Object"];
			case "TSImportType": {
				const resolved = resolveTypeReference(ctx, node, importSourceToScope(ctx, node.argument, scope, node.argument.value));
				if (resolved) return inferRuntimeType(ctx, resolved, resolved._ownerScope);
				break;
			}
			case "TSTypeQuery": {
				const id = node.exprName;
				if (id.type === "Identifier") {
					const matched = scope.declares[id.name];
					if (matched) return inferRuntimeType(ctx, matched, matched._ownerScope, isKeyOf);
				}
				break;
			}
			case "TSTypeOperator": return inferRuntimeType(ctx, node.typeAnnotation, scope, node.operator === "keyof");
			case "TSAnyKeyword":
				if (isKeyOf) return [
					"String",
					"Number",
					"Symbol"
				];
				break;
		}
	} catch {}
	return [UNKNOWN_TYPE];
}
function flattenTypes(ctx, types, scope, isKeyOf = false, typeParameters = void 0) {
	if (types.length === 1) return inferRuntimeType(ctx, types[0], scope, isKeyOf, typeParameters);
	return [...new Set([].concat(...types.map((t) => inferRuntimeType(ctx, t, scope, isKeyOf, typeParameters))))];
}
function inferEnumType(node) {
	const types = /* @__PURE__ */ new Set();
	for (const m of node.members) if (m.initializer) switch (m.initializer.type) {
		case "StringLiteral":
			types.add("String");
			break;
		case "NumericLiteral":
			types.add("Number");
			break;
	}
	return types.size ? [...types] : ["Number"];
}
/**
* support for the `ExtractPropTypes` helper - it's non-exhaustive, mostly
* tailored towards popular component libs like element-plus and antd-vue.
*/
function resolveExtractPropTypes({ props }, scope) {
	const res = { props: {} };
	for (const key in props) {
		const raw = props[key];
		res.props[key] = reverseInferType(raw.key, raw.typeAnnotation.typeAnnotation, scope);
	}
	return res;
}
function reverseInferType(key, node, scope, optional = true, checkObjectSyntax = true) {
	if (checkObjectSyntax && node.type === "TSTypeLiteral") {
		const typeType = findStaticPropertyType(node, "type");
		if (typeType) {
			const requiredType = findStaticPropertyType(node, "required");
			return reverseInferType(key, typeType, scope, requiredType && requiredType.type === "TSLiteralType" && requiredType.literal.type === "BooleanLiteral" ? !requiredType.literal.value : true, false);
		}
	} else if (node.type === "TSTypeReference" && node.typeName.type === "Identifier") {
		if (node.typeName.name.endsWith("Constructor")) return createProperty(key, ctorToType(node.typeName.name), scope, optional);
		else if (node.typeName.name === "PropType" && node.typeParameters) return createProperty(key, node.typeParameters.params[0], scope, optional);
	}
	if ((node.type === "TSTypeReference" || node.type === "TSImportType") && node.typeParameters) for (const t of node.typeParameters.params) {
		const inferred = reverseInferType(key, t, scope, optional);
		if (inferred) return inferred;
	}
	return createProperty(key, { type: `TSNullKeyword` }, scope, optional);
}
function ctorToType(ctorType) {
	const ctor = ctorType.slice(0, -11);
	switch (ctor) {
		case "String":
		case "Number":
		case "Boolean": return { type: `TS${ctor}Keyword` };
		case "Array":
		case "Function":
		case "Object":
		case "Set":
		case "Map":
		case "WeakSet":
		case "WeakMap":
		case "Date":
		case "Promise": return {
			type: "TSTypeReference",
			typeName: {
				type: "Identifier",
				name: ctor
			}
		};
	}
	return { type: `TSNullKeyword` };
}
function findStaticPropertyType(node, key) {
	const prop = node.members.find((m) => m.type === "TSPropertySignature" && getStringLiteralKey(m) === key && m.typeAnnotation);
	return prop && prop.typeAnnotation.typeAnnotation;
}
function resolveReturnType(ctx, arg, scope, typeParameters) {
	if (typeParameters) {
		scope = createChildScope(scope);
		scope.isGenericScope = true;
		Object.assign(scope.types, typeParameters);
	}
	let resolved = arg;
	if (arg.type === "TSTypeReference" || arg.type === "TSTypeQuery" || arg.type === "TSImportType") resolved = resolveTypeReference(ctx, arg, scope);
	if (!resolved) return;
	if (resolved.type === "TSFunctionType") return resolved.typeAnnotation?.typeAnnotation;
	if (resolved.type === "TSDeclareFunction") return resolved.returnType;
	if (resolved.type === "TSTypeAliasDeclaration") return resolveReturnType(ctx, resolved.typeAnnotation, scope, typeParameters);
}
function resolveUnionType(ctx, node, scope) {
	if (node.type === "TSTypeReference") {
		const resolved = resolveTypeReference(ctx, node, scope);
		if (resolved) node = resolved;
	}
	if (node.type === "TSTypeAliasDeclaration") return resolveUnionType(ctx, node.typeAnnotation, scope);
	let types;
	if (node.type === "TSUnionType") types = node.types.flatMap((node) => resolveUnionType(ctx, node, scope));
	else types = [node];
	return types;
}
function resolveCheckType(ctx, checkType, scope, typeParameters) {
	let resolvedCheckType = checkType;
	while (resolvedCheckType.type === "TSTypeReference") {
		const resolved = resolveTypeReference(ctx, resolvedCheckType, scope);
		if (resolved) if (resolved.type === "TSTypeAliasDeclaration") resolvedCheckType = resolved.typeAnnotation;
		else {
			resolvedCheckType = resolved;
			break;
		}
		else if (resolvedCheckType.typeName.type === "Identifier" && typeParameters && typeParameters[resolvedCheckType.typeName.name]) resolvedCheckType = typeParameters[resolvedCheckType.typeName.name];
		else break;
	}
	return resolvedCheckType;
}
function resolveConditionalType(ctx, node, scope, typeParameters) {
	const checkType = node.checkType;
	const extendsType = node.extendsType;
	const resolvedCheckType = resolveCheckType(ctx, checkType, scope, typeParameters);
	if (resolvedCheckType.type === "TSUnionType") return mergeElements(resolvedCheckType.types.map((t) => {
		let currentTypeParameters = typeParameters;
		if (checkType.type === "TSTypeReference" && checkType.typeName.type === "Identifier") currentTypeParameters = {
			...typeParameters,
			[checkType.typeName.name]: t
		};
		if (checkAssignability(ctx, t, extendsType, scope, currentTypeParameters)) return resolveTypeElements(ctx, node.trueType, scope, currentTypeParameters);
		else return resolveTypeElements(ctx, node.falseType, scope, currentTypeParameters);
	}), "TSUnionType");
	if (checkAssignability(ctx, resolvedCheckType, extendsType, scope, typeParameters)) return resolveTypeElements(ctx, node.trueType, scope, typeParameters);
	else return resolveTypeElements(ctx, node.falseType, scope, typeParameters);
}

//#endregion
//#region src/defineEmits.ts
function extractRuntimeEmits(ctx) {
	const emits = /* @__PURE__ */ new Set();
	const node = ctx.emitsTypeDecl;
	if (node.type === "TSFunctionType") {
		extractEventNames(ctx, node.parameters[0], emits);
		return emits;
	}
	const { props, calls } = resolveTypeElements(ctx, node);
	let hasProperty = false;
	for (const key in props) {
		emits.add(key);
		hasProperty = true;
	}
	if (calls) {
		if (hasProperty) ctx.error(`defineEmits() type cannot mixed call signature and property syntax.`, node);
		for (const call of calls) extractEventNames(ctx, call.parameters[0], emits);
	}
	return emits;
}
function extractEventNames(ctx, eventName, emits) {
	if (eventName.type === "Identifier" && eventName.typeAnnotation && eventName.typeAnnotation.type === "TSTypeAnnotation") {
		const types = resolveUnionType(ctx, eventName.typeAnnotation.typeAnnotation);
		for (const type of types) if (type.type === "TSLiteralType") {
			if (type.literal.type !== "UnaryExpression" && type.literal.type !== "TemplateLiteral") emits.add(String(type.literal.value));
		}
	}
}

//#endregion
//#region src/defineProps.ts
function extractRuntimeProps(ctx) {
	const props = resolveRuntimePropsFromType(ctx, ctx.propsTypeDecl);
	if (!props.length) return;
	const propStrings = [];
	const hasStaticDefaults = hasStaticWithDefaults(ctx);
	for (const prop of props) {
		propStrings.push(genRuntimePropFromType(ctx, prop, hasStaticDefaults));
		if ("bindingMetadata" in ctx && !(prop.key in ctx.bindingMetadata)) ctx.bindingMetadata[prop.key] = _vue_compiler_dom.BindingTypes.PROPS;
	}
	let propsDecls = `{
    ${propStrings.join(",\n    ")}\n  }`;
	if (ctx.propsRuntimeDefaults && !hasStaticDefaults) propsDecls = `/*@__PURE__*/${ctx.helper("mergeDefaults")}(${propsDecls}, ${ctx.getString(ctx.propsRuntimeDefaults)})`;
	return propsDecls;
}
function resolveRuntimePropsFromType(ctx, node) {
	const props = [];
	const elements = resolveTypeElements(ctx, node);
	for (const key in elements.props) {
		const e = elements.props[key];
		let type = inferRuntimeType(ctx, e);
		let skipCheck = false;
		if (type.includes(UNKNOWN_TYPE)) if (type.includes("Boolean") || type.includes("Function")) {
			type = type.filter((t) => t !== UNKNOWN_TYPE);
			skipCheck = true;
		} else type = ["null"];
		props.push({
			key,
			required: !e.optional,
			type: type || [`null`],
			skipCheck
		});
	}
	return props;
}
function genRuntimePropFromType(ctx, { key, required, type, skipCheck }, hasStaticDefaults) {
	let defaultString;
	const destructured = genDestructuredDefaultValue(ctx, key, type);
	if (destructured) defaultString = `default: ${destructured.valueString}${destructured.needSkipFactory ? `, skipFactory: true` : ``}`;
	else if (hasStaticDefaults) {
		const prop = ctx.propsRuntimeDefaults.properties.find((node) => {
			if (node.type === "SpreadElement") return false;
			return resolveObjectKey(node.key, node.computed) === key;
		});
		if (prop) if (prop.type === "ObjectProperty" || prop.type === "Property") defaultString = `default: ${ctx.getString(prop.value)}`;
		else {
			const body = prop.body ?? prop.value?.body;
			defaultString = `${prop.async ? "async " : ""}${prop.kind !== "method" ? `${prop.kind} ` : ""}default() ${ctx.getString(body)}`;
		}
	}
	const finalKey = getEscapedPropName(key);
	if (!ctx.options.isProd) return `${finalKey}: { ${concatStrings([
		!(type.length === 1 && type[0] === "null") && `type: ${toRuntimeTypeString(type)}`,
		`required: ${required}`,
		skipCheck && "skipCheck: true",
		defaultString
	])} }`;
	else if (type.some((el) => el === "Boolean" || (!hasStaticDefaults || defaultString) && el === "Function")) return `${finalKey}: { ${concatStrings([`type: ${toRuntimeTypeString(type)}`, defaultString])} }`;
	else {
		if (ctx.isCE) if (defaultString) return `${finalKey}: ${`{ ${defaultString}, type: ${toRuntimeTypeString(type)} }`}`;
		else return `${finalKey}: {type: ${toRuntimeTypeString(type)}}`;
		return `${finalKey}: ${defaultString ? `{ ${defaultString} }` : `{}`}`;
	}
}
/**
* check defaults. If the default object is an object literal with only
* static properties, we can directly generate more optimized default
* declarations. Otherwise we will have to fallback to runtime merging.
*/
function hasStaticWithDefaults(ctx) {
	return !!(ctx.propsRuntimeDefaults && ctx.propsRuntimeDefaults.type === "ObjectExpression" && ctx.propsRuntimeDefaults.properties.every((node) => node.type !== "SpreadElement" && (!node.computed || node.key.type.endsWith("Literal"))));
}
function genDestructuredDefaultValue(ctx, key, inferredType) {
	const destructured = ctx.propsDestructuredBindings[key];
	const defaultVal = destructured && destructured.default;
	if (defaultVal) {
		const value = ctx.getString(defaultVal);
		const unwrapped = (0, _vue_compiler_dom.unwrapTSNode)(defaultVal);
		if (inferredType && inferredType.length && !inferredType.includes("null")) {
			const valueType = inferValueType(unwrapped);
			if (valueType && !inferredType.includes(valueType)) ctx.error(`Default value of prop "${key}" does not match declared type.`, unwrapped);
		}
		const needSkipFactory = !inferredType && ((0, _vue_compiler_dom.isFunctionType)(unwrapped) || unwrapped.type === "Identifier");
		return {
			valueString: !needSkipFactory && !isLiteralNode(unwrapped) && !inferredType?.includes("Function") ? `() => (${value})` : value,
			needSkipFactory
		};
	}
}
function inferValueType(node) {
	switch (node.type) {
		case "StringLiteral": return "String";
		case "NumericLiteral": return "Number";
		case "BooleanLiteral": return "Boolean";
		case "ObjectExpression": return "Object";
		case "ArrayExpression": return "Array";
		case "FunctionExpression":
		case "ArrowFunctionExpression": return "Function";
	}
}

//#endregion
exports.ScriptCompileContext = ScriptCompileContext;
exports.extractRuntimeEmits = extractRuntimeEmits;
exports.extractRuntimeProps = extractRuntimeProps;
exports.inferRuntimeType = inferRuntimeType;
exports.invalidateTypeCache = invalidateTypeCache;
exports.registerTS = registerTS;
exports.resolveTypeElements = resolveTypeElements;