import React from "react";
import ReactGridLayout, { type Layout as RGLLayout } from "react-grid-layout";

import { Layout } from './layout';
import { BaseWidget, WidgetManager, WidgetConstructor, WidgetParams } from './widget';

import './WidgetGrid.css';


export type WidgetConstruct<W extends BaseWidget = BaseWidget> = [WidgetConstructor<W>, WidgetParams<W>, Layout.Pos];


interface WidgetGridProps {
	width: number;
	cols: number;
	rowHeight?: number;
	manager: WidgetManager;
	editMode?: boolean;
	onLayoutChange?: (layout: Layout.GridItem[]) => void;
	onRemoveWidget?: (id: string) => void;
}


function renderWidget(
	widget: BaseWidget,
	layout: Layout.GridItem,
	editMode: boolean,
	onRemove?: (id: string) => void,
): React.ReactElement {
	return (
		<div key={layout.i} className={widget.className() ?? ""}>
			<div className="widget-body">
				{widget.render()}
			</div>
			{editMode && (
				<div className="widget-edit-overlay">
					{onRemove && (
						<button
							className="widget-remove-btn"
							onClick={() => onRemove(layout.i)}
							aria-label="Remove widget"
						>
							&times;
						</button>
					)}
				</div>
			)}
		</div>
	);
}


export function WidgetGrid(props: WidgetGridProps) {
	const { width, cols, rowHeight = 150, manager, editMode = false, onLayoutChange, onRemoveWidget } = props;

	const children = manager.layout.map((item) => {
		const widget = manager.getWidget(item.i);
		return renderWidget(widget, item, editMode, onRemoveWidget);
	});

	const handleLayoutChange = React.useCallback((newLayout: RGLLayout) => {
		if (onLayoutChange) {
			onLayoutChange(newLayout as unknown as Layout.GridItem[]);
		}
		for (const item of newLayout) {
			const widget = manager.getAllWidgets().find(w => w.id === item.i);
			if (widget) {
				widget.onResize({ w: item.w, h: item.h });
			}
		}
	}, [manager, onLayoutChange]);

	return (
		<ReactGridLayout
			className="widget-grid"
			width={width}
			layout={manager.layout}
			gridConfig={{ cols, rowHeight }}
			dragConfig={{ enabled: editMode, handle: '.widget-edit-overlay' }}
			resizeConfig={{ enabled: editMode }}
			onLayoutChange={handleLayoutChange}
		>
			{children}
		</ReactGridLayout>
	);
}
