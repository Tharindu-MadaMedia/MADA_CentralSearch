import * as React from 'react';
import * as ReactDom from 'react-dom';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import SearchAdmin from './components/SearchAdmin';

/** Host search administration and load the current site's shared Search stylesheet. */
export default class SearchAdminWebPart extends BaseClientSideWebPart<Record<string,never>> {
  private themeUnavailable=false;
  protected async onInit():Promise<void> {
    const url=this.context.pageContext.web.absoluteUrl.replace(/\/$/,'')+'/SiteAssets/MADA-Style/mada-search.css';
    try { await new Promise<void>((resolve,reject)=>{const existing=Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')).find(x=>x.href===url);if(existing && existing.sheet){resolve();return;}const link=existing || document.createElement('link');const timer=window.setTimeout(()=>{if(!existing)link.remove();reject(new Error('Theme unavailable'));},8000);link.addEventListener('load',()=>{window.clearTimeout(timer);resolve();},{once:true});link.addEventListener('error',()=>{window.clearTimeout(timer);if(!existing)link.remove();reject(new Error('Theme unavailable'));},{once:true});if(!existing){link.rel='stylesheet';link.href=url;document.head.appendChild(link);}}); } catch { this.themeUnavailable=true; }
  }
  public render():void { ReactDom.render(React.createElement(SearchAdmin,{client:this.context.spHttpClient,webUrl:this.context.pageContext.web.absoluteUrl,themeUnavailable:this.themeUnavailable}),this.domElement); }
  protected onDispose():void { ReactDom.unmountComponentAtNode(this.domElement); }
}
