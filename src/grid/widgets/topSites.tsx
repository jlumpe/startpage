// https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/topSites/get

import browser, { type TopSites } from "webextension-polyfill";

import { LayoutItem, LayoutPrefs } from "../base";
import { useEffect, useState } from "react";
import { addClass } from "@src/utils";

import "./topSites.css";


export interface TopSitesProps {
	maxSites?: number;
}


function TopSite(props: {site: TopSites.MostVisitedURL}) {
	const {site} = props;

	return (
		<a className="topsite" href={site.url}>
			<div className="topsite-favicon"><img src={site.favicon}/></div>
			<div className="topsite-title">{site.title || site.url}</div>
			<div className="topsite-tooltip">
				<div className="topsite-tooltip-title">{site.title || '(no title)'}</div>
				<div className="topsite-tooltip-url">{site.url}</div>
			</div>
		</a>
	)
}


export function TopSitesWidget(props: TopSitesProps) {
	const [sites, setSites] = useState<TopSites.MostVisitedURL[]>([]);
	const { maxSites = 8 } = props;

	useEffect(() => {
		// Fetch top sites using the browser API
		if (browser?.topSites) {
			browser.topSites.get({includeFavicon: true, limit: maxSites}).then((topSites) => {
				console.log(topSites);
				setSites(topSites);
			});
		}
	}, [maxSites]);

	return (
		<>
			{sites.map((site, index) => (<TopSite key={index} site={site}/>))}
		</>
	);
}


export function topSitesWidget(props: TopSitesProps & LayoutPrefs): LayoutItem {
	const { maxSites, ...layout } = props;
	layout.className = addClass(layout.className, 'widget-topsites');

	return {
		content: <TopSitesWidget maxSites={maxSites} />,
		...layout,
	};
}
