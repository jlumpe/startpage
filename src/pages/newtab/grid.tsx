import React from "react";
import GridLayout from "react-grid-layout";


/* ---------------------------------------------------------------------------------------------- */
/*                                           Interfaces                                           */
/* ---------------------------------------------------------------------------------------------- */

interface LayoutPos {
	x: number;
	y: number;
}

interface LayoutSize {
	w: number;
	h: number;
}

interface WidgetGridPrefs {
	className?: string | null;
	w?: number | null;
	h?: number | null;
	minW?: number | null;
	maxW?: number | null;
	minH?: number | null;
	maxH?: number | null;
}

export interface LayoutSizePos extends LayoutPos, LayoutSize {};

export interface LayoutPrefs extends WidgetGridPrefs {
	i?: string | null;
	x?: number | null;
	y?: number | null;
}

export interface LayoutItem extends LayoutPrefs {
	content?: React.ReactElement<any>;
	element?: React.ReactElement<any>;
}


/* ---------------------------------------------------------------------------------------------- */
/*                                            Utilities                                           */
/* ---------------------------------------------------------------------------------------------- */

function getLayoutItem(item: LayoutItem | React.ReactElement): LayoutItem {
	if (React.isValidElement(item))
		return {content: item, i: item.key};

	// Check presence of content + element properties
	if (item.content != null && item.element != null)
		throw new Error("LayoutItem cannot have both content and element property");

	const elem = item.content || item.element;
	if (elem == null)
		throw new Error("LayoutItem must have content or element property");

	// Assign ID based on key
	if (item.i == null) {
		if (elem.key)
			item = { ...item, i: elem.key as string };
	} else if (React.isValidElement(item.element) && item.element.key && item.element.key != item.i)
		throw new Error("LayoutItem.element.key must match LayoutItem.i where both are present");

	return item;
}


function keyFactory(prefix: string, initial?: Iterable<string | null | undefined>): () => string {
	let next = 1;
	const assignedKeys = new Set<string>();

	if (initial)
		for (const key of initial)
			if (key != null) {
				if (assignedKeys.has(key))
					throw new Error(`Duplicate key: ${key}`);
				assignedKeys.add(key);
			}

	return () => {
		let key: string;
		while (true) {
			key = `${prefix}${next}`;
			if (!assignedKeys.has(key))
				break
			next++;
		}
		assignedKeys.add(key);
		return key;
	};
}


function layoutFiller(columns: number): (initial: LayoutPos, size: LayoutSize) => LayoutPos {

	const filled: boolean[][] = [];

	function makeRow(value: boolean = false) {
		return new Array<boolean>(columns).fill(value);
	}

	return (initial: LayoutPos, size: LayoutSize) => {
		let {x, y} = initial;

		// Full width
		if (size.w >= columns) {
			console.log('w > columns');
			// Use next completely empty row
			if (y < filled.length)
				y = filled.length;

			// Add empty rows before
			while (filled.length < y)
				filled.push(makeRow(false));

			// Add filled rows
			while (filled.length < y + size.h)
				filled.push(makeRow(true));

			return {x: 0, y: y};
		}

		while (true) {
			// Hit the rightmost limit, move to first column of next row
			if (x > columns - size.w) {
				x = 0;
				y++;
			}

			// Add empty rows as needed
			while (filled.length < y + size.h)
				filled.push(makeRow(false));

			// Check for overlaps
			let ok = true;

			for (let i = 0; i < size.w; i++)
			{
				for (let j = 0; j < size.h; j++)
					if (filled[y + j][x + i]) {
						ok = false;
						break
					}
				if (!ok)
					break;
			}

			// Overlap, try again with next column
			if (!ok) {
				x++;
				continue;
			}

			// Ok, assign
			for (let i = 0; i < size.w; i++)
				for (let j = 0; j < size.h; j++)
					filled[y + j][x + i] = true;

			return {x, y};
		}
	};
}


function buildLayout(columns: number, items: LayoutItem[]): ReactGridLayout.Layout[] {
	const layout: ReactGridLayout.Layout[] = [];

	const makeKey = keyFactory("item-", items.map(item => item.i));
	const findPos = layoutFiller(columns);

	for (let item of items) {
		const initialPos = {
			x: item.x ?? 0,
			y: item.y ?? 0,
		};
		const size = {
			w: item.w ?? item.minW ?? 1,
			h: item.h ?? item.minH ?? 1,
		};
		const pos = findPos(initialPos, size);

		layout.push({
			i: item.i ?? makeKey(),
			...pos,
			...size,
			minW: item.minW ?? undefined,
			maxW: item.maxW ?? undefined,
			minH: item.minH ?? undefined,
			maxH: item.maxH ?? undefined,
		});
	}

	return layout;
}


/* ---------------------------------------------------------------------------------------------- */
/*                                            Component                                           */
/* ---------------------------------------------------------------------------------------------- */


interface MyGridProps extends GridLayout.ReactGridLayoutProps {
	cols: number;
	items: (LayoutItem | React.ReactElement)[];
}


export function MyGrid(props: MyGridProps) {

	const {items, ...gridProps} = props;
	const items2 = items.map(getLayoutItem);
	const layout = buildLayout(props.cols, items2);

	const children = items2.map((item, index) => {
		const layoutItem = layout[index];

		if (React.isValidElement(item.element)) {
			if (!item.element.key)
				item.element.key = layoutItem.i;
			return item.element;

		} else if (React.isValidElement(item.content)) {
			return (<div key={layoutItem.i} className={item.className ?? ""}>{item.content}</div>);

		} else {
			throw new Error("???");
		}
	});


	return (
		<GridLayout
			layout={layout}
			{...gridProps}
		>
			{children}
		</GridLayout>
	);
}
