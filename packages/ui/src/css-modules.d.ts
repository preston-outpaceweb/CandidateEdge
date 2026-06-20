/** Ambient typing for CSS Modules so `import styles from './x.module.css'` type-checks. */
declare module '*.module.css' {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}
