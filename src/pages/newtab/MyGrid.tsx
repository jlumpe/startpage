import React from "react";
import GridLayout from "react-grid-layout";


interface PartialLayout {
	i?: string | null;
	w?: number | null;
	h?: number | null;
	x?: number | null;
	y?: number | null;
	minW?: number | null;
	maxW?: number | null;
	minH?: number | null;
	maxH?: number | null;
}

interface LayoutItem extends PartialLayout {
	content: React.ReactNode;
}


function getLayoutItem(item: LayoutItem | React.ReactNode): LayoutItem {
	if (React.isValidElement(item))
		return {content: item};
	else
		return item;
}


function buildLayout(items: LayoutItem[]): [ReactGridLayout.Layout[], React.ReactNode[]] {
	const layout: ReactGridLayout.Layout[] = [];
	const children: React.ReactNode[] = [];

	// Find assigned IDs
	const assignedKeys = new Set<string>();

	for (let item of items) {
		if (item.i) {
			if (assignedKeys.has(item.i))
				throw new Error(`Duplicate layout item key: ${item.i}`);
			assignedKeys.add(item.i);
		}
	}

	let nextI = 1;

	for (let item of items) {
		// Auto-assign ID
		let i = item.i;
		if (!i) {
			while (true) {
				i = `item-${nextI}`;
				if (!assignedKeys.has(i))
					break
				nextI++;
			}
			assignedKeys.add(i);
		}

		layout.push({
			i: i,
			w: item.w ?? item.minW ?? 1,
			h: item.h ?? item.minH ?? 1,
			x: item.x ?? 0,
			y: item.y ?? 0,
			minW: item.minW ?? undefined,
			maxW: item.maxW ?? undefined,
			minH: item.minH ?? undefined,
			maxH: item.maxH ?? undefined,
		});
		children.push(
			<div key={i}>{item.content}</div>
		);
	}

	return [layout, children];
}


interface MyGridProps extends GridLayout.ReactGridLayoutProps {
	items: (LayoutItem | React.ReactNode)[];
}


export default function MyGrid(props: MyGridProps) {

	const {items, ...gridProps} = props;
	const items2 = items.map(getLayoutItem);
	const [layout, children] = buildLayout(items2);

	return (
		<GridLayout
			layout={layout}
			{...gridProps}
		>
			{children}
		</GridLayout>
	);
}
