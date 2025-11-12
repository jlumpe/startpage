import React from "react";
import GridLayout from "react-grid-layout";

import { Layout } from './layout';
import { BaseWidget, WidgetManager, WidgetConstructor, WidgetParams } from './widget';

import './WidgetGrid.css';


export type WidgetConstruct<W extends BaseWidget = BaseWidget> = [WidgetConstructor<W>, WidgetParams<W>, Layout.Pos];


interface WidgetGridProps extends GridLayout.ReactGridLayoutProps {
	cols: number;
	items: WidgetConstruct[];
}


function renderWidget(widget: BaseWidget, layout: Layout.GridItem): React.ReactElement {
	const content = widget.render();
	return (<div key={layout.i} className={widget.className() ?? ""}>{content}</div>);
}


export function WidgetGrid(props: WidgetGridProps) {

	const {cols, items, ...rest} = props;

	const manager = new WidgetManager(props.cols);

	for (const [wt, params, pos] of props.items) {
		manager.addWidget(wt, params, null, pos);
	}

	const children = manager.layout.map((item, index) => {
		const widget = manager.getWidget(item.i);
		return renderWidget(widget, item);
	});

	return (
		<GridLayout
			className="widget-grid"
			layout={manager.layout}
			cols={cols}
			{...rest}
		>
			{children}
		</GridLayout>
	);
}
