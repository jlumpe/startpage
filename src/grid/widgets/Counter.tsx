import { useState } from 'react';
import { Layout } from '@src/grid/layout';
import { BaseWidget } from '@src/grid/widget';
import { PartialNull } from '@src/lib/utils';

import './Counter.css';


interface Params extends PartialNull<Layout.SizeAndLimits> {
}

interface State {
	count: number;
}


export class CounterWidget extends BaseWidget<Params, State> {
	static meta = {
		classId: 'counter',
		displayName: 'Counter',
		description: 'A simple counter to demonstrate widget state persistence.',
	} as const;

	public params: Params;
	public state: State;

	constructor(id: string, params: Params, state: State | null) {
		super(id, params, state);
		this.params = params;
		this.state = state ?? { count: 0 };
	}

	public gridPrefs(): PartialNull<Layout.SizeAndLimits> {
		return { w: 1, h: 1, minW: 1, minH: 1, ...this.params };
	}

	public className(): string { return 'widget-panel widget-counter'; }

	public render(): React.ReactElement {
		return <CounterDisplay widget={this} />;
	}

	public serializeParams(): object {
		return {
			w: this.params.w,
			h: this.params.h,
			minW: this.params.minW,
			maxW: this.params.maxW,
			minH: this.params.minH,
			maxH: this.params.maxH,
		};
	}

	public serializeState(): object {
		return { count: this.state.count };
	}
}


function CounterDisplay({ widget }: { widget: CounterWidget }) {
	const [count, setCount] = useState(widget.state.count);

	const increment = () => {
		const next = count + 1;
		setCount(next);
		widget.state.count = next;
	};

	return (
		<>
			<h3 className="title">Counter</h3>
			<div className="counter-value">{count}</div>
			<button className="counter-btn" onClick={increment}>
				+1
			</button>
		</>
	);
}
