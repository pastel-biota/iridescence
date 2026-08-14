declare module "csstype" {
  interface Properties {
    [index: `--c-${string}`]: string;
  }
}
