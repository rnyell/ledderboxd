declare module "*.css" {}

declare module "*.module.css" {
  const classes: { readonly [key: string]: string };
  export = classes;
}

declare module "*.svg" {
  const path: `${string}.svg`;
  export = path;
}
