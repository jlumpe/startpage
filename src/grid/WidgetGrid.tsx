import React from "react";
import GridLayout from "react-grid-layout";

import { Layout } from './layout';
import { BaseWidget, WidgetManager, WidgetConstructor, WidgetParams } from './widget';

import './WidgetGrid.css';


export type WidgetConstruct<W extends BaseWidget = BaseWidget> = [WidgetConstructor<W>, WidgetParams<W>, Layout.Pos];


interface WidgetGridProps extends Omit<GridLayout.ReactGridLayoutProps, 'children' | 'layout'> {
	cols: number;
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
	const { cols, manager, editMode = false, onLayoutChange, onRemoveWidget, ...rest } = props;

	const layout = manager.layout.map(item => ({
		...item,
		isDraggable: editMode,
		isResizable: editMode,
	}));

	const children = manager.layout.map((item) => {
		const widget = manager.getWidget(item.i);
		return renderWidget(widget, item, editMode, onRemoveWidget);
	});

	const handleLayoutChange = React.useCallback((newLayout: GridLayout.Layout[]) => {
		if (onLayoutChange) {
			onLayoutChange(newLayout);
		}
		for (const item of newLayout) {
			const widget = manager.getAllWidgets().find(w => w.id === item.i);
			if (widget) {
				widget.onResize({ w: item.w, h: item.h });
			}
		}
	}, [manager, onLayoutChange]);

	return (
		<GridLayout
			className="widget-grid"
			layout={layout}
			cols={cols}
			draggableHandle=".widget-edit-overlay"
			onLayoutChange={handleLayoutChange}
			{...rest}
		>
			{children}
		</GridLayout>
	);
}
