// /.well-known/poppy.json: the discovery file for the Personal Agent Protocol (Poppy) 1.0.
// It tells a person's own AI agent that this site belongs to the business and that browsing it is welcome.
// The site has no sign-in, no API and no agent of its own, so only the website channel is listed.
// Spec: https://personalagentprotocol.org/docs/1.0/spec (section 3, Discovery).
import { site } from '../../data/site';

export function GET() {
  const doc = {
    protocol_version: '1.0',
    organization: {
      name: site.name,
      // must be the host that serves this file
      domain: new URL(site.url).host,
      logo_uri: `${site.url}/apple-touch-icon.png`,
    },
    // Every web setting is optional. Left empty, agents browse the site as ordinary signed-out visitors.
    web: {},
  };
  return new Response(JSON.stringify(doc, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
