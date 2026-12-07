var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  default: () => src_default,
  tsxResolveTypes: () => tsxResolveTypes
});
module.exports = __toCommonJS(src_exports);
var import_typescript = __toESM(require("typescript"), 1);
var import_resolve_types4 = require("../vendor/resolve-types/index.cjs");

// src/utils/invalidate.ts
var import_resolve_types = require("../vendor/resolve-types/index.cjs");
function invalidateTypeCacheId(file) {
  (0, import_resolve_types.invalidateTypeCache)(file);
}

// src/utils/graphContext.ts
var GraphContext = class {
  constructor() {
    this.mapFile = /* @__PURE__ */ new Map();
    this.graph = /* @__PURE__ */ new Map();
  }
  mapFile;
  graph;
  add(fileName, id) {
    if (this.mapFile.has(fileName)) {
      const arr = this.mapFile.get(fileName);
      if (!arr?.includes(id))
        arr.push(id);
    } else {
      this.mapFile.set(fileName, [id]);
    }
  }
  addGraph(fileName, id) {
    if (this.graph.has(fileName)) {
      const arr = this.graph.get(fileName);
      if (!arr?.includes(id))
        arr.push(id);
    } else {
      this.graph.set(fileName, [id]);
    }
  }
  removeCache(fileName) {
    if (this.graph.has(fileName)) {
      const arr = this.graph.get(fileName);
      if (arr) {
        for (const id of arr)
          invalidateTypeCacheId(id);
      }
    }
  }
  get(fileName) {
    return this.mapFile.get(fileName);
  }
  getId(fileName, id) {
    const files = this.mapFile.get(fileName);
    if (files)
      return files.find((item) => item === id);
  }
  has(fileName) {
    return this.mapFile.has(fileName);
  }
  hasId(fileName, id) {
    const files = this.mapFile.get(fileName);
    if (files)
      return files.includes(id);
    return false;
  }
};

// src/utils/depModules.ts
function getDepModules(id, mapFile, moduleGraph, seen = /* @__PURE__ */ new Set()) {
  if (seen.has(id))
    return [];
  seen.add(id);
  const modules = [];
  if (mapFile.has(id)) {
    invalidateTypeCacheId(id);
    const ids = mapFile.get(id);
    if (ids && ids.length) {
      for (const id2 of ids) {
        const mod2 = moduleGraph.getModuleById(id2);
        if (mod2) {
          modules.push(mod2);
          modules.push(...getDepModules(id2, mapFile, moduleGraph, seen));
        }
      }
    }
  }
  const mod = moduleGraph.getModuleById(id);
  if (mod)
    modules.push(mod);
  return [...modules];
}

// src/utils/context.ts
var import_node_fs = __toESM(require("fs"), 1);
var import_magic_string = __toESM(require("magic-string"), 1);

// src/utils/ast.ts
var import_node_module = require("module");
var import_oxc_parser = require("oxc-parser");
var oxcProgramMap = /* @__PURE__ */ new WeakMap();
function getCurrentModuleRef() {
  if (typeof __filename === "string")
    return __filename;
  const ErrorCtor = Error;
  const oldPrepareStackTrace = ErrorCtor.prepareStackTrace;
  try {
    ErrorCtor.prepareStackTrace = (_, stack2) => stack2;
    const err = new Error();
    const stack = err.stack;
    for (const site of stack || []) {
      const fileName = site?.getFileName?.();
      if (!fileName || typeof fileName !== "string" || fileName.startsWith("node:"))
        continue;
      return fileName;
    }
  } finally {
    ErrorCtor.prepareStackTrace = oldPrepareStackTrace;
  }
  return `${process.cwd().replace(/\\/g, "/")}/index.js`;
}
var nodeRequire = typeof module !== "undefined" && typeof module.require === "function" ? module.require.bind(module) : (0, import_node_module.createRequire)(getCurrentModuleRef());
var babelParser;
function getBabelParser() {
  babelParser ??= nodeRequire("@babel/parser");
  return babelParser;
}
function createOxcProgram(code, jsx = true) {
  return (0, import_oxc_parser.parseSync)(jsx ? "input.tsx" : "input.ts", code, {
    lang: jsx ? "tsx" : "ts",
    sourceType: "module",
    astType: "ts"
  }).program;
}
function createAst(code, jsx = true) {
  const { parse } = getBabelParser();
  const ast = !jsx ? parse(code, {
    sourceType: "module",
    plugins: ["typescript"]
  }) : parse(code, {
    sourceType: "module",
    plugins: ["typescript", "jsx"]
  });
  try {
    oxcProgramMap.set(ast, createOxcProgram(code, jsx));
  } catch {
  }
  return ast;
}
function getOxcProgram(ast) {
  return oxcProgramMap.get(ast);
}
function createExpressionAst(code) {
  const ast = createAst(`const __tsxResolveTypesExpr__ = ${code}`, false);
  const statement = ast.program.body[0];
  if (!statement || statement.type !== "VariableDeclaration")
    throw new Error("[tsx-resolve-types] Failed to parse expression");
  const declaration = statement.declarations[0];
  const expression = declaration?.init;
  if (!expression)
    throw new Error("[tsx-resolve-types] Failed to parse expression");
  return expression;
}

// src/utils/context.ts
function getRangeKey(start, end) {
  return `${start}:${end}`;
}
function getCallPatchState(ctx, call) {
  const key = getRangeKey(call.start, call.end);
  let state = ctx.componentPatches.get(key);
  if (!state) {
    state = {
      overwrites: [],
      objectInserts: /* @__PURE__ */ new Map(),
      syntheticOptionsFields: [],
      flushed: false
    };
    ctx.componentPatches.set(key, state);
  }
  return state;
}
function getObjectInsertState(state, objectNode) {
  const key = getRangeKey(objectNode.start, objectNode.end);
  let objectState = state.objectInserts.get(key);
  if (!objectState) {
    objectState = {
      insertAt: (objectNode.start ?? 0) + 1,
      hasExistingProperties: objectNode.properties.length > 0,
      fields: []
    };
    state.objectInserts.set(key, objectState);
  }
  return objectState;
}
function queueComponentOverwrite(ctx, call, start, end, text) {
  if (typeof start !== "number" || typeof end !== "number" || start > end)
    return;
  const state = getCallPatchState(ctx, call);
  state.overwrites.push({ start, end, text });
}
function queueComponentOptionField(ctx, call, key, valueCode, objectNode) {
  const state = getCallPatchState(ctx, call);
  state.flushed = false;
  const fieldCode = `${key}: ${valueCode}`;
  if (objectNode) {
    const objectState = getObjectInsertState(state, objectNode);
    objectState.fields.push(fieldCode);
    return;
  }
  state.syntheticOptionsFields.push(fieldCode);
}
function hasCallTrailingComma(ctx, call) {
  const args = call.arguments || [];
  const lastArg = args[args.length - 1];
  if (!lastArg || typeof lastArg.end !== "number" || typeof call.end !== "number")
    return false;
  const tail = ctx.source.slice(lastArg.end, call.end - 1);
  return /,\s*(?:\/\*[\s\S]*?\*\/\s*|\/\/[^\n]*\s*)*$/.test(tail);
}
function flushComponentPatch(ctx, call) {
  const state = ctx.componentPatches.get(getRangeKey(call.start, call.end));
  if (!state || state.flushed)
    return;
  const objectInserts = Array.from(state.objectInserts.values()).filter((v) => v.fields.length > 0).sort((a, b) => b.insertAt - a.insertAt);
  for (const insert of objectInserts) {
    const content = insert.fields.join(", ");
    const text = insert.hasExistingProperties ? `${content}, ` : content;
    ctx.s.appendLeft(insert.insertAt, text);
  }
  if (state.syntheticOptionsFields.length > 0 && typeof call.end === "number") {
    const hasArgs = Array.isArray(call.arguments) && call.arguments.length > 0;
    const prefix = !hasArgs ? "" : hasCallTrailingComma(ctx, call) ? " " : ", ";
    ctx.s.appendLeft(call.end - 1, `${prefix}{ ${state.syntheticOptionsFields.join(", ")} }`);
  }
  const overwrites = state.overwrites.slice().sort((a, b) => b.start - a.start);
  for (const overwrite of overwrites)
    ctx.s.overwrite(overwrite.start, overwrite.end, overwrite.text);
  state.flushed = true;
}
function ensureBabelAst(ctx) {
  if (ctx.ast)
    return ctx.ast;
  const ast = createAst(ctx.source);
  ctx.ast = ast;
  ctx.oxcProgram ||= getOxcProgram(ast);
  ctx.ctx.ast = ast.program.body;
  return ast;
}
function createContext(code, id, graphCtx, options = {}) {
  const astWriteback = options.astWriteback ?? true;
  const ast = astWriteback ? createAst(code) : void 0;
  let oxcProgram;
  if (ast) {
    oxcProgram = getOxcProgram(ast);
  } else {
    try {
      oxcProgram = createOxcProgram(code);
    } catch {
    }
  }
  const helper = /* @__PURE__ */ new Set();
  return {
    ast,
    oxcProgram,
    filepath: id,
    source: code,
    s: new import_magic_string.default(code),
    astWriteback,
    importMergeDefaults: false,
    componentPatches: /* @__PURE__ */ new Map(),
    ctx: {
      filename: id,
      source: code,
      ast: ast?.program.body ?? [],
      error(msg) {
        throw new Error(`[tsx-resolve-types] ${msg}`);
      },
      helper(key) {
        helper.add(key);
        return `_${key}`;
      },
      getString(node) {
        return code.slice(node.start, node.end);
      },
      propsTypeDecl: void 0,
      propsRuntimeDefaults: void 0,
      propsDestructuredBindings: /* @__PURE__ */ Object.create(null),
      emitsTypeDecl: void 0,
      isCE: false,
      options: {
        fs: {
          fileExists(_file) {
            try {
              const stat = import_node_fs.default.statSync(_file);
              if (stat.isFile()) {
                if (!/node_modules/.test(_file)) {
                  graphCtx?.add(_file, id);
                  graphCtx?.addGraph(id, _file);
                }
                return true;
              }
              return false;
            } catch (e) {
              return false;
            }
          },
          readFile(_file) {
            return import_node_fs.default.readFileSync(_file, "utf-8");
          }
        }
      }
    }
  };
}

// src/parser/findComponents.ts
var import_oxc_walker = require("oxc-walker");

// src/utils/traverse.ts
var import_types = require("@babel/types");
function isNode(value) {
  return !!value && typeof value === "object" && typeof value.type === "string";
}
function walkNode(node, parent, visitor) {
  if (!isNode(node))
    return;
  visitor[node.type]?.({ node, parent });
  const keys = import_types.VISITOR_KEYS[node.type];
  if (!keys)
    return;
  for (const key of keys) {
    const value = node[key];
    if (Array.isArray(value)) {
      for (const child of value)
        walkNode(child, node, visitor);
    } else {
      walkNode(value, node, visitor);
    }
  }
}
function traverse(ast, visitor) {
  walkNode(ast, null, visitor);
}

// src/parser/findComponents.ts
function checkIsDefineComponent(node) {
  return node.callee && node.callee?.name === "defineComponent";
}
function fallbackFindComponents(ast) {
  const componentsAst = [];
  traverse(ast, {
    CallExpression({ node }) {
      if (checkIsDefineComponent(node))
        componentsAst.push(node);
    }
  });
  return componentsAst;
}
function findComponents(ast) {
  const oxcProgram = getOxcProgram(ast);
  if (!oxcProgram)
    return fallbackFindComponents(ast);
  const ranges = [];
  (0, import_oxc_walker.walk)(oxcProgram, {
    enter(node) {
      if (node.type !== "CallExpression")
        return;
      if (node.callee.type === "Identifier" && node.callee.name === "defineComponent")
        ranges.push({ start: node.start, end: node.end });
    }
  });
  if (!ranges.length)
    return [];
  const rangeKeySet = new Set(ranges.map((range) => `${range.start}:${range.end}`));
  const nodeByRange = /* @__PURE__ */ new Map();
  traverse(ast, {
    CallExpression({ node }) {
      const key = `${node.start}:${node.end}`;
      if (rangeKeySet.has(key) && checkIsDefineComponent(node))
        nodeByRange.set(key, node);
    }
  });
  return ranges.map((range) => nodeByRange.get(`${range.start}:${range.end}`)).filter((node) => !!node);
}
function findComponentsOxc(program) {
  const components = [];
  (0, import_oxc_walker.walk)(program, {
    enter(node) {
      if (node.type !== "CallExpression")
        return;
      if (node.callee.type === "Identifier" && node.callee.name === "defineComponent")
        components.push(node);
    }
  });
  return components;
}

// src/resolves/props.ts
var import_magic_string2 = __toESM(require("magic-string"), 1);
var import_oxc_parser2 = require("oxc-parser");
var import_types2 = require("@babel/types");
var import_resolve_types2 = require("../vendor/resolve-types/index.cjs");
function getPropKeyName(node) {
  const key = node?.key;
  if (!key)
    return void 0;
  if (key.type === "Identifier")
    return key.name;
  if (key.type === "StringLiteral" || key.type === "Literal")
    return key.value;
}
function isObjectPropertyLike(node) {
  return !!node && (node.type === "ObjectProperty" || node.type === "Property");
}
function isObjectMethodLike(node) {
  if (!node)
    return false;
  if (node.type === "ObjectMethod")
    return true;
  return node.type === "Property" && (node.method === true || node.value?.type === "FunctionExpression" || node.value?.type === "ArrowFunctionExpression");
}
function getMethodLikeParams(node) {
  if (!node)
    return void 0;
  if (node.type === "ObjectMethod")
    return node.params;
  if (node.type === "Property" && node.value && "params" in node.value)
    return node.value.params;
}
function getTypeAnnotation(node) {
  if (node.typeAnnotation && "typeAnnotation" in node.typeAnnotation)
    return node.typeAnnotation;
}
function addTypes(prop, ctx, call) {
  if (prop && (0, import_types2.isAssignmentPattern)(prop)) {
    if (call && prop.left && typeof prop.start === "number" && typeof prop.end === "number")
      queueComponentOverwrite(ctx, call, prop.start, prop.end, ctx.ctx.getString(prop.left));
    if ((0, import_types2.isIdentifier)(prop.left) && !ctx.ctx.propsTypeDecl) {
      const type = getTypeAnnotation(prop.left);
      if (type)
        ctx.ctx.propsTypeDecl = type;
    }
    if (prop.right)
      ctx.ctx.propsRuntimeDefaults = prop.right;
    return prop.left;
  } else if (prop && (0, import_types2.isIdentifier)(prop)) {
    const type = getTypeAnnotation(prop);
    if (type)
      ctx.ctx.propsTypeDecl = type;
  }
}
function getObjectSetup(expression, ctx, call) {
  const properties = expression.properties;
  const setup = properties.find((property) => {
    return isObjectMethodLike(property) && getPropKeyName(property) === "setup";
  });
  if (setup && isObjectMethodLike(setup)) {
    const params = getMethodLikeParams(setup);
    if (!params)
      return;
    const prop = params[0];
    const leftAst = addTypes(prop, ctx, call);
    if (leftAst)
      params[0] = leftAst;
  }
}
function getPropsTypeToDefine(exp, ctx) {
  if (exp.typeParameters) {
    const params = exp.typeParameters?.params;
    if (params) {
      const prop = params[0];
      if (prop)
        ctx.ctx.propsTypeDecl = prop;
    }
    return;
  }
  const typeArgs = exp.typeArguments?.params;
  if (typeArgs) {
    const prop = typeArgs[0];
    if (prop)
      ctx.ctx.propsTypeDecl = prop;
  }
}
function getFuncType(exp, ctx, call) {
  const params = exp.params;
  const prop = params[0];
  const left = addTypes(prop, ctx, call);
  if (left)
    params[0] = left;
}
function addDefaultToProps(ast, option) {
  const props = ast.properties;
  props.forEach((prop) => {
    if ((0, import_types2.isObjectProperty)(prop)) {
      const value = prop.value;
      if ((0, import_types2.isObjectExpression)(value)) {
        if (shouldAddUndefinedDefaultToPropObject(value, option))
          value.properties.push((0, import_types2.objectProperty)((0, import_types2.identifier)("default"), (0, import_types2.identifier)("undefined")));
      }
    }
  });
}
function isPropObjectMember(node) {
  return !!node && (node.type === "Property" || (0, import_types2.isObjectProperty)(node));
}
function getObjectMemberByName(objectNode, name) {
  if (!objectNode?.properties)
    return void 0;
  return objectNode.properties.find((p) => isPropObjectMember(p) && getPropKeyName(p) === name);
}
function isTrueLiteral(node) {
  return node?.type === "BooleanLiteral" && node.value === true || node?.type === "Literal" && node.value === true;
}
function collectTypeNames(typeNode, names = /* @__PURE__ */ new Set()) {
  if (!typeNode)
    return names;
  if (typeNode.type === "Identifier" && typeof typeNode.name === "string") {
    names.add(typeNode.name);
    return names;
  }
  if (typeNode.type === "ArrayExpression" && Array.isArray(typeNode.elements)) {
    for (const el of typeNode.elements)
      collectTypeNames(el, names);
    return names;
  }
  if (typeNode.type === "TSAsExpression" || typeNode.type === "AsExpression")
    return collectTypeNames(typeNode.expression, names);
  return names;
}
function matchesDefaultUndefinedTypeFilter(propObject, option) {
  if (option === true)
    return true;
  if (!Array.isArray(option) || option.length === 0)
    return false;
  const typeField = getObjectMemberByName(propObject, "type");
  const typeNames = collectTypeNames(typeField?.value);
  if (typeNames.size === 0)
    return false;
  return option.some((t) => typeNames.has(t));
}
function shouldAddUndefinedDefaultToPropObject(propObject, option) {
  const hasDefault = !!getObjectMemberByName(propObject, "default");
  if (hasDefault)
    return false;
  const requiredField = getObjectMemberByName(propObject, "required");
  if (requiredField && isTrueLiteral(requiredField.value))
    return false;
  return matchesDefaultUndefinedTypeFilter(propObject, option);
}
function addUndefinedToProps(ast, ctx) {
  if (ctx.setDefaultUndefined) {
    if ((0, import_types2.isCallExpression)(ast)) {
      const arg1 = ast.arguments[0];
      if (arg1 && (0, import_types2.isObjectExpression)(arg1))
        addDefaultToProps(arg1, ctx.setDefaultUndefined);
    } else if ((0, import_types2.isObjectExpression)(ast)) {
      addDefaultToProps(ast, ctx.setDefaultUndefined);
    }
  }
}
function addUndefinedToPropsCode(code, option) {
  const prefix = "const __tsxResolveTypesExpr__ = ";
  const wrapped = `${prefix}${code}`;
  let statement;
  try {
    const result = (0, import_oxc_parser2.parseSync)("props-runtime.ts", wrapped, {
      lang: "ts",
      sourceType: "module",
      astType: "ts"
    });
    statement = result.program.body[0];
  } catch {
    return code;
  }
  if (!statement || statement.type !== "VariableDeclaration")
    return code;
  const declaration = statement.declarations[0];
  const init = declaration?.init;
  if (!init)
    return code;
  let propsObject;
  if ((0, import_types2.isCallExpression)(init)) {
    const arg1 = init.arguments[0];
    if (arg1 && (0, import_types2.isObjectExpression)(arg1))
      propsObject = arg1;
  } else if (init.type === "ObjectExpression") {
    propsObject = init;
  }
  if (!propsObject)
    return code;
  const s = new import_magic_string2.default(wrapped);
  const inserts = [];
  for (const prop of propsObject.properties) {
    if (!(prop.type === "Property" || (0, import_types2.isObjectProperty)(prop)))
      continue;
    const value = prop.value;
    if (!value || value.type !== "ObjectExpression" || typeof value.end !== "number")
      continue;
    if (!shouldAddUndefinedDefaultToPropObject(value, option))
      continue;
    const insertText = value.properties.length ? ", default: undefined" : "default: undefined";
    inserts.push({ pos: value.end - 1, text: insertText });
  }
  for (const insert of inserts.sort((a, b) => b.pos - a.pos))
    s.appendLeft(insert.pos, insert.text);
  return s.toString().slice(prefix.length);
}
function getPropsRuntime(ctx) {
  if (ctx.ctx.propsTypeDecl) {
    let propStr = (0, import_resolve_types2.extractRuntimeProps)(ctx.ctx);
    ctx.ctx.propsTypeDecl = void 0;
    ctx.ctx.propsRuntimeDefaults = void 0;
    if (propStr) {
      if (!ctx.importMergeDefaults)
        (propStr.includes("/*#__PURE__*/_mergeDefaults") || propStr.includes("/*@__PURE__*/_mergeDefaults") || propStr.includes("_mergeDefaults")) && (ctx.importMergeDefaults = true);
      if (ctx.setDefaultUndefined)
        propStr = addUndefinedToPropsCode(propStr, ctx.setDefaultUndefined);
      if (!ctx.astWriteback)
        return { code: propStr };
      const ast = createExpressionAst(propStr);
      addUndefinedToProps(ast, ctx);
      return { ast, code: propStr };
    }
  }
}
function addPropsToFunc(exp, ast) {
  const arg1 = exp.arguments[1];
  if (arg1) {
    if ((0, import_types2.isObjectExpression)(arg1)) {
      const propsProperty = arg1.properties.find((p) => isObjectPropertyLike(p) && getPropKeyName(p) === "props");
      if (!propsProperty)
        arg1.properties.unshift((0, import_types2.objectProperty)((0, import_types2.identifier)("props"), ast));
    }
  } else {
    const obj = (0, import_types2.objectExpression)([(0, import_types2.objectProperty)((0, import_types2.identifier)("props"), ast)]);
    exp.arguments.push(obj);
  }
}
function resolveProps(expression, ctx) {
  const props = expression.arguments[0];
  if (!props)
    return;
  getPropsTypeToDefine(expression, ctx);
  if ((0, import_types2.isFunctionExpression)(props) || (0, import_types2.isArrowFunctionExpression)(props)) {
    getFuncType(props, ctx, expression);
    const propRuntime = getPropsRuntime(ctx);
    if (propRuntime) {
      const optionsArg = expression.arguments[1];
      if (optionsArg && (0, import_types2.isObjectExpression)(optionsArg)) {
        const hasProps = optionsArg.properties.find((p) => isObjectPropertyLike(p) && getPropKeyName(p) === "props");
        if (!hasProps)
          queueComponentOptionField(ctx, expression, "props", propRuntime.code, optionsArg);
      } else if (!optionsArg) {
        queueComponentOptionField(ctx, expression, "props", propRuntime.code);
      }
      if ("ast" in propRuntime && propRuntime.ast)
        addPropsToFunc(expression, propRuntime.ast);
    }
  } else if (props.type === "ObjectExpression") {
    const propsProperty = props.properties.find((p) => isObjectPropertyLike(p) && getPropKeyName(p) === "props");
    if (!propsProperty) {
      getObjectSetup(props, ctx, expression);
      const propRuntime = getPropsRuntime(ctx);
      if (propRuntime) {
        queueComponentOptionField(ctx, expression, "props", propRuntime.code, props);
        if ("ast" in propRuntime && propRuntime.ast)
          props.properties.unshift((0, import_types2.objectProperty)((0, import_types2.identifier)("props"), propRuntime.ast));
      }
    }
  }
}

// src/resolves/emits.ts
var import_types3 = require("@babel/types");
var import_resolve_types3 = require("../vendor/resolve-types/index.cjs");
function getPropKeyName2(node) {
  const key = node?.key;
  if (!key)
    return void 0;
  if (key.type === "Identifier")
    return key.name;
  if (key.type === "StringLiteral" || key.type === "Literal")
    return key.value;
}
function isObjectPropertyLike2(node) {
  return !!node && (node.type === "ObjectProperty" || node.type === "Property");
}
function isSetupMethodLike(node) {
  if (!node)
    return false;
  if (node.type === "ObjectMethod")
    return true;
  return node.type === "Property" && getPropKeyName2(node) === "setup" && (node.value?.type === "FunctionExpression" || node.value?.type === "ArrowFunctionExpression");
}
function getMethodLikeParams2(node) {
  if (!node)
    return void 0;
  if (node.type === "ObjectMethod")
    return node.params;
  if (node.type === "Property" && node.value && "params" in node.value)
    return node.value.params;
}
function addEmitsType(exp, ctx) {
  if ((0, import_types3.isObjectPattern)(exp) || (0, import_types3.isIdentifier)(exp)) {
    const typeAnnotation = exp.typeAnnotation;
    if (typeAnnotation && "typeAnnotation" in typeAnnotation) {
      const node = typeAnnotation.typeAnnotation;
      if ((0, import_types3.isTSTypeReference)(node) && node.typeName && "name" in node.typeName && node.typeName.name === "SetupContext") {
        const typeParameters = node.typeParameters ?? node.typeArguments;
        if (typeParameters && typeParameters.params) {
          const params = typeParameters.params;
          const prop = params[0];
          if (prop)
            ctx.ctx.emitsTypeDecl = prop;
        }
      }
    }
  }
}
function addEmitsToFunc(exp, ast) {
  const arg1 = exp.arguments[1];
  if (arg1) {
    if ((0, import_types3.isObjectExpression)(arg1)) {
      const propsProperty = arg1.properties.find((p) => (0, import_types3.isObjectProperty)(p) && "name" in p.key && p.key.name === "emits");
      if (!propsProperty)
        arg1.properties.unshift((0, import_types3.objectProperty)((0, import_types3.identifier)("emits"), ast));
    }
  } else {
    const obj = (0, import_types3.objectExpression)([(0, import_types3.objectProperty)((0, import_types3.identifier)("emits"), ast)]);
    exp.arguments.push(obj);
  }
}
function getSetupContext(expression, ctx) {
  const properties = expression.properties;
  const setup = properties.find((property) => {
    return isSetupMethodLike(property);
  });
  if (setup && ((0, import_types3.isObjectMethod)(setup) || isSetupMethodLike(setup))) {
    const params = getMethodLikeParams2(setup);
    if (!params)
      return;
    const setupCtx = params[1];
    if (setupCtx) {
      addEmitsType(setupCtx, ctx);
    }
  }
}
function getEmitsRuntime(ctx) {
  if (ctx.ctx.emitsTypeDecl) {
    const emits = (0, import_resolve_types3.extractRuntimeEmits)(ctx.ctx);
    ctx.ctx.emitsTypeDecl = void 0;
    if (emits && emits.size) {
      const values = Array.from(emits);
      const code = `[${values.map((v) => JSON.stringify(v)).join(", ")}]`;
      if (!ctx.astWriteback)
        return { code };
      const keys = values.map((v) => {
        return (0, import_types3.stringLiteral)(v);
      });
      return {
        code,
        ast: (0, import_types3.arrayExpression)(keys)
      };
    }
  }
}
function resolveEmits(expression, ctx) {
  const argument = expression.arguments[0];
  if (!argument)
    return;
  if ((0, import_types3.isFunctionExpression)(argument) || (0, import_types3.isArrowFunctionExpression)(argument)) {
    const params = argument.params;
    const genericParams = expression.typeParameters?.params ?? expression.typeArguments?.params;
    if (genericParams && genericParams[1]) {
      const types = genericParams[1];
      ctx.ctx.emitsTypeDecl = types;
      const emitRuntime = getEmitsRuntime(ctx);
      if (emitRuntime) {
        const optionsArg = expression.arguments[1];
        if (optionsArg && (0, import_types3.isObjectExpression)(optionsArg)) {
          const hasEmits = optionsArg.properties.find((p) => isObjectPropertyLike2(p) && getPropKeyName2(p) === "emits");
          if (!hasEmits)
            queueComponentOptionField(ctx, expression, "emits", emitRuntime.code, optionsArg);
        } else if (!optionsArg) {
          queueComponentOptionField(ctx, expression, "emits", emitRuntime.code);
        }
        if ("ast" in emitRuntime && emitRuntime.ast)
          addEmitsToFunc(expression, emitRuntime.ast);
      }
    } else if (params.length) {
      const emits = params[1];
      if (emits)
        addEmitsType(emits, ctx);
      const emitRuntime = getEmitsRuntime(ctx);
      if (emitRuntime) {
        const optionsArg = expression.arguments[1];
        if (optionsArg && (0, import_types3.isObjectExpression)(optionsArg)) {
          const hasEmits = optionsArg.properties.find((p) => isObjectPropertyLike2(p) && getPropKeyName2(p) === "emits");
          if (!hasEmits)
            queueComponentOptionField(ctx, expression, "emits", emitRuntime.code, optionsArg);
        } else if (!optionsArg) {
          queueComponentOptionField(ctx, expression, "emits", emitRuntime.code);
        }
        if ("ast" in emitRuntime && emitRuntime.ast)
          addEmitsToFunc(expression, emitRuntime.ast);
      }
    }
  } else if ((0, import_types3.isObjectExpression)(argument)) {
    const emitsProp = argument.properties.find((p) => isObjectPropertyLike2(p) && getPropKeyName2(p) === "emits");
    if (!emitsProp) {
      getSetupContext(argument, ctx);
      const emitRuntime = getEmitsRuntime(ctx);
      if (emitRuntime) {
        queueComponentOptionField(ctx, expression, "emits", emitRuntime.code, argument);
        if ("ast" in emitRuntime && emitRuntime.ast)
          argument.properties.unshift((0, import_types3.objectProperty)((0, import_types3.identifier)("emits"), emitRuntime.ast));
      }
    }
  }
}

// src/utils/checkMergeDefaults.ts
var MERGE_DEFAULTS_IMPORT = `import { mergeDefaults as _mergeDefaults } from 'vue';`;
function checkMergeDefaults(ctx) {
  if (!ctx.importMergeDefaults)
    return;
  let hasImportVue = false;
  if (ctx.astWriteback) {
    traverse(ensureBabelAst(ctx), {
      ImportDeclaration(path) {
        if (path.node.source.value === "vue") {
          const node = path.node.specifiers.find((v) => {
            return v.local.name === "_mergeDefaults";
          });
          if (node)
            hasImportVue = true;
        }
      }
    });
  } else if (ctx.oxcProgram) {
    for (const node of ctx.oxcProgram.body) {
      if (node?.type !== "ImportDeclaration")
        continue;
      if (node.source?.value !== "vue")
        continue;
      if (node.specifiers?.some((v) => v?.type === "ImportSpecifier" && v.local?.name === "_mergeDefaults")) {
        hasImportVue = true;
        break;
      }
    }
  }
  if (!hasImportVue) {
    if (ctx.astWriteback) {
      const myAst = createAst(`import { mergeDefaults as  _mergeDefaults } from 'vue'`, false);
      ensureBabelAst(ctx).program.body.unshift(
        ...myAst.program.body
      );
    }
    ctx.s.prepend(`${MERGE_DEFAULTS_IMPORT}
`);
  }
}

// src/transform.ts
function applyComponentPatches(ctx, options, useOxcNodes) {
  const expression = useOxcNodes && ctx.oxcProgram ? findComponentsOxc(ctx.oxcProgram) : findComponents(ensureBabelAst(ctx));
  for (const callExpression of expression) {
    if (options.props !== false)
      resolveProps(callExpression, ctx);
    if (options.emits !== false)
      resolveEmits(callExpression, ctx);
    flushComponentPatch(ctx, callExpression);
  }
}
function hasMagicStringChanged(ctx) {
  const s = ctx.s;
  if (typeof s.hasChanged === "function")
    return !!s.hasChanged();
  return s.toString() !== ctx.source;
}
function transform(code, id, graphCtx, options = {}) {
  if (options.props === false && options.emits === false)
    return code;
  const createTransformContext = () => {
    const ctx2 = createContext(code, id, graphCtx, { astWriteback: false });
    if (options.defaultPropsToUndefined)
      ctx2.setDefaultUndefined = options.defaultPropsToUndefined;
    return ctx2;
  };
  let ctx = createTransformContext();
  try {
    applyComponentPatches(ctx, options, true);
    if (!hasMagicStringChanged(ctx)) {
      ctx = createTransformContext();
      applyComponentPatches(ctx, options, false);
    }
  } catch {
    ctx = createTransformContext();
    applyComponentPatches(ctx, options, false);
  }
  checkMergeDefaults(ctx);
  const s = ctx.s;
  return {
    code: s.toString(),
    map: s.generateMap({
      source: id,
      includeContent: true,
      hires: true
    })
  };
}

// src/index.ts
(0, import_resolve_types4.registerTS)(() => import_typescript.default);
function tsxResolveTypes(options = {}) {
  const graphCtx = new GraphContext();
  return {
    enforce: "pre",
    name: "tsx-resolve-types",
    transform(code, id) {
      if (id.endsWith(".tsx"))
        return transform(code, id, graphCtx, options);
    },
    async handleHotUpdate({ file, server, modules }) {
      if (graphCtx.has(file)) {
        invalidateTypeCacheId(file);
        const dependentFileIds = graphCtx.get(file);
        if (dependentFileIds && dependentFileIds.length > 0) {
          const affectedModules = /* @__PURE__ */ new Set();
          for (const id of dependentFileIds) {
            if (id === file)
              continue;
            const mods = getDepModules(id, graphCtx, server.moduleGraph);
            graphCtx.removeCache(id);
            for (const mod of mods)
              affectedModules.add(mod);
          }
          const currentModuleIds = new Set(modules.map((m) => m.id));
          const extraModules = [...affectedModules].filter((m) => !currentModuleIds.has(m.id));
          return [...modules, ...extraModules];
        }
      }
      return modules;
    }
  };
}
var src_default = tsxResolveTypes;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  tsxResolveTypes
});
