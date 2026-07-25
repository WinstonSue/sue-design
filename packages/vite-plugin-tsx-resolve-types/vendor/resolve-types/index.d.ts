import { BindingMetadata } from "@vue/compiler-core";
import { SFCDescriptor } from "vue/compiler-sfc";
import TS from "typescript";
import MagicString from "magic-string";

//#region src/ast.d.ts
interface AnyNode {
  type: string;
  start?: number;
  end?: number;
  leadingComments?: Array<{
    type?: string;
    value: string;
    start?: number;
    end?: number;
  }>;
  [key: string]: any;
}
type Node = AnyNode;
type Program = AnyNode & {
  body: AnyNode[];
  sourceType?: string;
};
type Statement = AnyNode;
type Expression = AnyNode;
type CallExpression = AnyNode;
type ObjectPattern = AnyNode;
type TSPropertySignature = AnyNode;
type TSMethodSignature = AnyNode;
type TSCallSignatureDeclaration = AnyNode;
type TSFunctionType = AnyNode;
type TSModuleDeclaration = AnyNode;
//#endregion
//#region src/types.d.ts
type TsModule = any;
interface SFCScriptCompileOptions {
  /**
   * Scope ID for prefixing injected CSS variables.
   * This must be consistent with the `id` passed to `compileStyle`.
   */
  id: string;
  /**
   * Production mode. Used to determine whether to generate hashed CSS variables
   */
  isProd?: boolean;
  /**
   * Enable/disable source map. Defaults to true.
   */
  sourceMap?: boolean;
  /**
   * A list of files to parse for global types to be made available for type
   * resolving in SFC macros. The list must be fully resolved file system paths.
   */
  globalTypeFiles?: string[];
  /**
   * Compile the template and inline the resulting render function
   * directly inside setup().
   * - Only affects `<script setup>`
   * - This should only be used in production because it prevents the template
   * from being hot-reloaded separately from component state.
   */
  inlineTemplate?: boolean;
  /**
   * Generate the final component as a variable instead of default export.
   * This is useful in e.g. @vitejs/plugin-vue where the script needs to be
   * placed inside the main module.
   */
  genDefaultAs?: string;
  /**
   * Options for template compilation when inlining. Note these are options that
   * would normally be passed to `compiler-sfc`'s own `compileTemplate()`, not
   * options passed to `compiler-dom`.
   */
  templateOptions?: Partial<any>;
  /**
   * Hoist <script setup> static constants.
   * - Only enables when one `<script setup>` exists.
   * @default true
   */
  hoistStatic?: boolean;
  /**
   * Set to `false` to disable reactive destructure for `defineProps` (pre-3.5
   * behavior), or set to `'error'` to throw hard error on props destructures.
   * @default true
   */
  propsDestructure?: boolean | 'error';
  /**
   * File system access methods to be used when resolving types
   * imported in SFC macros. Defaults to ts.sys in Node.js, can be overwritten
   * to use a virtual file system for use in browsers (e.g. in REPLs)
   */
  fs?: {
    fileExists: (file: string) => boolean;
    readFile: (file: string) => string | undefined;
    realpath?: (file: string) => string;
  };
  /**
   * Transform Vue SFCs into custom elements.
   */
  customElement?: boolean | ((filename: string) => boolean);
}
interface ImportBinding {
  isType: boolean;
  imported: string;
  local: string;
  source: string;
  isFromSetup: boolean;
  isUsedInTemplate: boolean;
}
//#endregion
//#region src/resolveType.d.ts
type SimpleTypeResolveOptions = Partial<Pick<SFCScriptCompileOptions, 'globalTypeFiles' | 'fs' | 'isProd'>>;
/**
 * TypeResolveContext is compatible with ScriptCompileContext
 * but also allows a simpler version of it with minimal required properties
 * when resolveType needs to be used in a non-SFC context, e.g. in a transform
 * plugin. The simplest context can be just:
 * ```ts
 * const ctx: SimpleTypeResolveContext = {
 *   filename: '...',
 *   source: '...',
 *   options: {},
 *   error() {},
 *   ast: []
 * }
 * ```
 */
type SimpleTypeResolveContext = Pick<ScriptCompileContext, 'source' | 'filename' | 'error' | 'helper' | 'getString' | 'propsTypeDecl' | 'propsRuntimeDefaults' | 'propsDestructuredBindings' | 'emitsTypeDecl' | 'isCE'> & Partial<Pick<ScriptCompileContext, 'scope' | 'globalScopes' | 'deps' | 'fs'>> & {
  ast: Statement[];
  options: SimpleTypeResolveOptions;
};
type TypeResolveContext = ScriptCompileContext | SimpleTypeResolveContext;
type Import = Pick<ImportBinding, 'source' | 'imported'>;
interface WithScope {
  _ownerScope: TypeScope;
}
type ScopeTypeNode = Node & WithScope & {
  _ns?: TSModuleDeclaration & WithScope;
};
declare class TypeScope {
  filename: string;
  source: string;
  offset: number;
  imports: Record<string, Import>;
  types: Record<string, ScopeTypeNode>;
  declares: Record<string, ScopeTypeNode>;
  constructor(filename: string, source: string, offset?: number, imports?: Record<string, Import>, types?: Record<string, ScopeTypeNode>, declares?: Record<string, ScopeTypeNode>);
  isGenericScope: boolean;
  resolvedImportSources: Record<string, string>;
  exportedTypes: Record<string, ScopeTypeNode>;
  exportedDeclares: Record<string, ScopeTypeNode>;
}
interface MaybeWithScope {
  _ownerScope?: TypeScope;
}
interface ResolvedElements {
  props: Record<string, (TSPropertySignature | TSMethodSignature) & {
    _ownerScope: TypeScope;
  }>;
  calls?: (TSCallSignatureDeclaration | TSFunctionType)[];
}
/**
 * Resolve arbitrary type node to a list of type elements that can be then
 * mapped to runtime props or emits.
 */
declare function resolveTypeElements(ctx: TypeResolveContext, node: Node & MaybeWithScope & {
  _resolvedElements?: ResolvedElements;
}, scope?: TypeScope, typeParameters?: Record<string, Node>): ResolvedElements;
/**
 * @private
 */
declare function registerTS(_loadTS: () => typeof TS): void;
/**
 * @private
 */
declare function invalidateTypeCache(filename: string): void;
declare function inferRuntimeType(ctx: TypeResolveContext, node: Node & MaybeWithScope, scope?: TypeScope, isKeyOf?: boolean, typeParameters?: Record<string, Node>): string[];
//#endregion
//#region src/defineProps.d.ts
type PropsDestructureBindings = Record<string, // public prop key
{
  local: string;
  default?: Expression;
}>;
declare function extractRuntimeProps(ctx: TypeResolveContext): string | undefined;
//#endregion
//#region src/context.d.ts
type ModelDecl = any;
declare class ScriptCompileContext {
  isJS: boolean;
  isTS: boolean;
  isCE: boolean;
  scriptAst: Program | null;
  scriptSetupAst: Program | null;
  source: string;
  filename: string;
  s: MagicString;
  startOffset: number | undefined;
  endOffset: number | undefined;
  scope?: TypeScope;
  globalScopes?: TypeScope[];
  userImports: Record<string, ImportBinding>;
  hasDefinePropsCall: boolean;
  hasDefineEmitCall: boolean;
  hasDefineExposeCall: boolean;
  hasDefaultExportName: boolean;
  hasDefaultExportRender: boolean;
  hasDefineOptionsCall: boolean;
  hasDefineSlotsCall: boolean;
  hasDefineModelCall: boolean;
  propsCall: CallExpression | undefined;
  propsDecl: Node | undefined;
  propsRuntimeDecl: Node | undefined;
  propsTypeDecl: Node | undefined;
  propsDestructureDecl: ObjectPattern | undefined;
  propsDestructuredBindings: PropsDestructureBindings;
  propsDestructureRestId: string | undefined;
  propsRuntimeDefaults: Node | undefined;
  emitsRuntimeDecl: Node | undefined;
  emitsTypeDecl: Node | undefined;
  emitDecl: Node | undefined;
  emitsCall: CallExpression | undefined;
  modelDecls: Record<string, ModelDecl>;
  optionsRuntimeDecl: Node | undefined;
  bindingMetadata: BindingMetadata;
  helperImports: Set<string>;
  helper(key: string): string;
  /**
   * to be exposed on compiled script block for HMR cache busting
   */
  deps?: Set<string>;
  /**
   * cache for resolved fs
   */
  fs?: NonNullable<SFCScriptCompileOptions['fs']>;
  descriptor: SFCDescriptor;
  options: Partial<SFCScriptCompileOptions>;
  constructor(descriptor: SFCDescriptor, options: Partial<SFCScriptCompileOptions>);
  getString(node: Node, scriptSetup?: boolean): string;
  warn(msg: string, node: Node, scope?: TypeScope): void;
  error(msg: string, node: Node, scope?: TypeScope): never;
}
//#endregion
//#region src/defineEmits.d.ts
declare function extractRuntimeEmits(ctx: TypeResolveContext): Set<string>;
//#endregion
export { ImportBinding, SFCScriptCompileOptions, ScriptCompileContext, TsModule, type TypeResolveContext, extractRuntimeEmits, extractRuntimeProps, inferRuntimeType, invalidateTypeCache, registerTS, resolveTypeElements };