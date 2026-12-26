/** Resolve public files relative to the deployed site's base path. */
export function publicAsset(path: string) {
  return import.meta.env.BASE_URL + path;
}
