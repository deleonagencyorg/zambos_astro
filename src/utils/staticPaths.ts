type RouteParams = Record<string, string | number | undefined>;

interface StaticPathEntry {
  params: RouteParams;
  props?: Record<string, any>;
}

export interface ResolvedStaticPath {
  params: RouteParams;
  props: Record<string, any>;
}

/**
 * Busca, entre las rutas que genera getStaticPaths, la que corresponde a los
 * parámetros de la URL actual. Devuelve null si la ruta no existe (404).
 * Funciona igual en modo estático y en modo servidor, donde Astro ignora
 * getStaticPaths y no rellena Astro.props.
 */
export async function resolveStaticPath(
  getStaticPaths: () => StaticPathEntry[] | Promise<StaticPathEntry[]>,
  params: RouteParams
): Promise<ResolvedStaticPath | null> {
  const paths = await getStaticPaths();
  const match = paths.find((path) =>
    Object.entries(path.params).every(([key, value]) => String(value ?? '') === String(params[key] ?? ''))
  );

  return match ? { params: match.params, props: match.props ?? {} } : null;
}
