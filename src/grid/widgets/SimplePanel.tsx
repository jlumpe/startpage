import { Layout } from '@src/grid/layout';
import { BaseWidget } from '@src/grid/widget';
import { PartialNull } from '@src/utils';

import './SimplePanel.css';


interface Params extends PartialNull<Layout.SizeAndLimits> {
	title: string;
	children?: React.ReactNode;
}


export class SimplePanel extends BaseWidget<Params, {}> {
	static classId = 'simple-panel';
	public params: Params;

	constructor(id: string, params: Params, state: {} | null) {
		super(id, params, state);
		this.params = params;
	}

	public gridPrefs(): PartialNull<Layout.SizeAndLimits> {
		return this.params;
	}

	public className(): string { return 'widget-panel'; }

	public render(): React.ReactElement {
		return (
			<>
				<h3 className="title">{this.params.title}</h3>
				<div className="content">{this.params.children}</div>
			</>
		);
	}
}
