declare module 'typedoc' {
  export interface CommentDisplayPart {
    text: string;
  }

  export interface CommentTag {
    tag: string;
    content: CommentDisplayPart[];
  }

  export interface Comment {
    blockTags?: CommentTag[];
  }

  export interface SomeType {
    toString(): string;
    elements?: { value: string }[];
    target?: { elements?: { value: string }[] };
  }

  export interface DeclarationReflection {
    name: string;
    comment?: Comment;
    children?: DeclarationReflection[];
    sources?: { fileName?: string }[];
    type?: SomeType;
  }

  export interface ProjectReflection {
    children?: DeclarationReflection[];
  }

  export class TSConfigReader {}

  export class TypeDocReader {}

  export class Application {
    static bootstrap(options: Record<string, unknown>, readers: unknown[]): Promise<Application>;
    convert(): Promise<ProjectReflection | undefined>;
  }
}
