import React from "react";

interface SimplePanelProps {
	title: string;
	children?: React.ReactNode;
}

export function SimplePanel(props: SimplePanelProps) {
	return (
		<div className="widget-panel">
			<h3 className="widget-title">{props.title}</h3>
			<div className="widget-content">{props.children}</div>
		</div>
	);
}
