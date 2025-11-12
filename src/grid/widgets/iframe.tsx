import { LayoutItem, LayoutPrefs } from "../base";
import { addClass } from "@src/utils";

import './iframe.css';


export interface IFrameProps {
	src: string;
	title?: string;
}


export function IFrameWidget(props: IFrameProps) {
	return (<iframe {...props} />);
}


export function iframeWidget(props: IFrameProps & LayoutPrefs): LayoutItem {
	const {src, title, ...rest} = props;
	rest.className = addClass(rest.className, 'widget-iframe');
	return {
		content: IFrameWidget({src, title}),
		...rest,
	}
}
