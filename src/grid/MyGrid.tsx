import React from "react";
import GridLayout from "react-grid-layout";

import { LayoutItem } from './base';
import { buildLayout, getLayoutItem } from './layout';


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
