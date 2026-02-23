declare const __DEV__: boolean;
declare const __PROD__: boolean;
declare const __TEST__: boolean;

declare module '*.scss' {
  const content: Record<string, string>;
  export default content;
}

declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}