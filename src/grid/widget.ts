import React from "react";

import { Layout, completeSize, LayoutFiller } from './layout';
import { keyFactory, PartialNull } from '@src/lib/utils';


export interface WidgetMetadata {
	readonly classId: string;
	readonly displayName: string;
	readonly description: string;
}


export abstract class BaseWidget<
	Params extends object = object,
	State extends object = object,
> {
	static meta: WidgetMetadata;

	/** Unique identifier for this widget instance */
	public readonly id: string;

	constructor(id: string, params: Params, state: State | null = null) {
		this.id = id;
	}

	public getMeta(): WidgetMetadata {
		return (this.constructor as any).meta;
	}

	public getClassId(): string {
		return this.getMeta().classId;
	}

	/**
	 * CSS class name(s) for base widget element.
	 */
	public className(): string {
		return '';
	}

	public gridPrefs(): PartialNull<Layout.SizeAndLimits> {
		return {};
	}

	public onResize(layout: { w: number, h: number }): void {
	}

	public onDestroy(): void {
	}

	public abstract render(): React.ReactElement;

	/**
	 * Serialize widget state for persistence.
	 * Override if the widget has runtime state to save.
	 */
	public serializeState(): object | null {
		return null;
	}

	/**
	 * Serialize widget params for persistence.
	 * Default passes params through (assumes JSON-serializable).
	 * Override if params need transformation.
	 */
	public serializeParams(): object {
		return {};
	}
}


/* These extract the type parameters from a BaseWidget type */
export type WidgetParams<W> = W extends BaseWidget<infer P, any> ? P : never;
export type WidgetState<W> = W extends BaseWidget<any, infer S> ? S : never;

export interface WidgetConstructor<W extends BaseWidget = BaseWidget> {
	new(id: string, params: WidgetParams<W>, state: WidgetState<W> | null): W;
	meta: WidgetMetadata;
}

/**
 * Loose type for storing widget constructors in the registry
 * without enforcing the exact params/state signature.
 */
export type WidgetClass = {
	new(...args: any[]): BaseWidget;
	meta: WidgetMetadata;
};


/**
 * Manages a collection of widgets.
 * Handles lifecycle and layout placement.
 */
export class WidgetManager {
	private widgets: Map<string, BaseWidget> = new Map();
	private makeId = keyFactory('widget-');
	public layout: Layout.GridItem[] = [];

	constructor(public readonly columns: number, public layoutDefaults: Layout.GridItemOther = {}) {
	}

	public addWidget<W extends BaseWidget>(
		widgetType: WidgetConstructor<W>,
		params: WidgetParams<W>,
		state: WidgetState<W> | null,
		pos: Layout.Pos | null = null,
	): W {
		const id = this.makeId();
		const widget = new widgetType(id, params, state);
		const layout = this.getWidgetLayout(widget, pos);

		this.widgets.set(id, widget);
		this.layout.push(layout);

		return widget;
	}

	public addWidgetWithId<W extends BaseWidget>(
		id: string,
		widgetType: WidgetConstructor<W>,
		params: WidgetParams<W>,
		state: WidgetState<W> | null,
		layoutItem: Layout.GridItem,
	): W {
		const widget = new widgetType(id, params, state);
		this.widgets.set(id, widget);
		this.layout.push(layoutItem);
		return widget;
	}

	private getWidgetLayout(widget: BaseWidget, pos: Layout.Pos | null): Layout.GridItem {
		pos ??= {x: 0, y: 0};
		const size = completeSize(widget.gridPrefs());

		const filler = new LayoutFiller(this.columns);
		filler.fillAll(this.layout);
		pos = filler.place(pos, size);

		return {i: widget.id, ...pos, ...size, ...this.layoutDefaults};
	}

	public removeWidget(id: string): void {
		const widget = this.widgets.get(id);
		if (!widget)
			return;

		widget.onDestroy();
		this.widgets.delete(id);

		for (let i = 0; i < this.layout.length; i++)
			if (this.layout[i].i == id) {
				this.layout.splice(i, 1);
				break;
			}
	}

	public getWidget<T extends BaseWidget = BaseWidget>(id: string): T {
		const widget = this.widgets.get(id) as T;
		if (!widget)
			throw new Error(`No widget with ID ${id}`);
		return widget;
	}

	public getAllWidgets(): BaseWidget[] {
		return Array.from(this.widgets.values());
	}

	public getWidgetIds(): string[] {
		return Array.from(this.widgets.keys());
	}

	public hasWidget(id: string): boolean {
		return this.widgets.has(id);
	}

	public getWidgetCount(): number {
		return this.widgets.size;
	}
}
