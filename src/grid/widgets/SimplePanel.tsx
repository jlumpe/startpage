import { Layout } from '@src/grid/layout';
import { BaseWidget } from '@src/grid/widget';
import { PartialNull } from '@src/lib/utils';

import './SimplePanel.css';


interface Params extends PartialNull<Layout.SizeAndLimits> {
	title: string;
	body?: string;
}


export class SimplePanel extends BaseWidget<Params, {}> {
	static meta = {
		classId: 'simple-panel',
		displayName: 'Simple Panel',
		description: 'A panel with a title and text content.',
	} as const;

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
				<div className="content">{this.params.body ?? ''}</div>
			</>
		);
	}

	public serializeParams(): object {
		return {
			title: this.params.title,
			body: this.params.body ?? '',
			w: this.params.w,
			h: this.params.h,
			minW: this.params.minW,
			maxW: this.params.maxW,
			minH: this.params.minH,
			maxH: this.params.maxH,
		};
	}
}
