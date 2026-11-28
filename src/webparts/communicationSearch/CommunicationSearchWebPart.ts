import * as React from 'react';
import * as ReactDom from 'react-dom';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import CommunicationSearch from './components/CommunicationSearch';
import { ICommunicationSearchProps } from './components/ICommunicationSearchProps';
export interface ICommunicationSearchWebPartProps { description: string }
/** Hosts Communication Search and loads the shared SiteAssets stylesheet once. */
export default class CommunicationSearchWebPart extends BaseClientSideWebPart<ICommunicationSearchWebPartProps> {
  private themeUnavailable = false;
  protected async onInit(): Promise<void> {
    const url = this.context.pageContext.web.absoluteUrl.replace(/\/$/,'') + '/SiteAssets/MADA-Style/mada-search.css';
    try {
      await new Promise<void>((resolve,reject) => {
        const existing = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')).find(x => x.href === url);
        if (existing && existing.sheet) { resolve(); return; }
        const link = existing || document.createElement('link');
        const timer = { id: 0 };
        const done = (): void => { window.clearTimeout(timer.id); resolve(); };
        const fail = (): void => { window.clearTimeout(timer.id); if (!existing) link.remove(); reject(new Error('Theme unavailable')); };
        timer.id = window.setTimeout(fail,8000);
        link.addEventListener('load',done,{once:true}); link.addEventListener('error',fail,{once:true});

        if (!existing) { link.rel='stylesheet'; link.href=url; document.head.appendChild(link); }
      });
    } catch { this.themeUnavailable = true; }
  }
  public render(): void { ReactDom.render(React.createElement<ICommunicationSearchProps>(CommunicationSearch,{client:this.context.spHttpClient,webUrl:this.context.pageContext.web.absoluteUrl,themeUnavailable:this.themeUnavailable}),this.domElement); }
  protected onDispose(): void { ReactDom.unmountComponentAtNode(this.domElement); }
}
