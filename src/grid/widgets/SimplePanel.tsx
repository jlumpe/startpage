import { LayoutItem, LayoutPrefs } from '@src/grid/base';


interface SimplePanelProps {
	title: string;
	children?: React.ReactNode;
}


export function SimplePanelInner(props: SimplePanelProps) {
	return (
		<>
			<h3 className="widget-title">{props.title}</h3>
			<div className="widget-content">{props.children}</div>
		</>
	);
}

export function SimplePanel(props: SimplePanelProps) {
	return (
		<div className="widget-panel"><SimplePanelInner {...props} /></div>
	);
};


export function simplePanel(props: SimplePanelProps & LayoutPrefs): LayoutItem {
	let {className, title, children, ...layout} = props;
	className = (className ? className + " " : "") + "widget-panel";
	return {
		className,
		content: (<SimplePanelInner title={title}>{children}</SimplePanelInner>),
		...layout,
	}
}
