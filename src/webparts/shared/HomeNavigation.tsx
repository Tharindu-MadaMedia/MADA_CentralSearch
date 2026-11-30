import * as React from 'react';
import { useEffect, useState } from 'react';
import { SPHttpClient } from '@microsoft/sp-http';
import { MadaConfigService, createMadaSharePointTransport } from 'mada-common';

/** Load the configured application hub using the current user's permissions; reject unsafe destinations. */
export async function loadHomeUrl(client: SPHttpClient, webUrl: string): Promise<string | undefined> {
  const transport = createMadaSharePointTransport({ get: url => client.get(url, SPHttpClient.configurations.v1, { headers: { Accept: 'application/json;odata=nometadata' } }) });
  try {
    const value = (await new MadaConfigService({ transport, webUrl, listTitle: 'Application_Config' }).load('APPHUB', ['Hub.Landingpage.Url'])).getString('Hub.Landingpage.Url').trim();
    if (!value || Array.from(value).some(ch => ch.charCodeAt(0) <= 32 || ch === '\\') || value.startsWith('//')) return undefined;
    const url = new URL(value, webUrl.replace(/\/$/, '') + '/');
    if (url.protocol !== 'https:' || url.origin !== new URL(webUrl).origin || url.username || url.password) return undefined;
    return url.href;
  } catch { return undefined; }
}

/** Show a Home link when the configured hub destination is accessible and valid. */
export default function HomeNavigation(props: { client: SPHttpClient; webUrl: string }): React.ReactElement {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    let active = true;
    setUrl(undefined);
    loadHomeUrl(props.client, props.webUrl).then(value => { if (active) setUrl(value); }).catch(() => undefined);
    return () => { active = false; };
  }, [props.client, props.webUrl]);
  return <>{url && <div className="mada-btn-row"><a className="mada-btn mada-btn-secondary" href={url} data-interception="off"><span aria-hidden="true">⌂</span> Home</a></div>}</>;
}
