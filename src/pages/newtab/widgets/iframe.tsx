import { LayoutItem, LayoutPrefs } from "../grid";

import '@pages/newtab/widgets/iframe.css';


export interface IFrameProps {
	src: string;
	title?: string;
}


export function IFrameWidget(props: IFrameProps) {
	return (<iframe {...props} />);
}


export function iframeWidget(props: IFrameProps & LayoutPrefs): LayoutItem {
	const {src, title, ...rest} = props;
	rest.className = rest.className == null ? 'widget-iframe' : `${rest.className} widget-iframe`;
	return {
		content: IFrameWidget({src, title}),
		...rest,
	}
}
