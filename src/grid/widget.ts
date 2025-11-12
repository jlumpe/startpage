import React from "react";

import { Layout, completeSize, LayoutFiller } from './layout';
import { keyFactory, PartialNull } from '@src/utils';


export abstract class BaseWidget<
	Params extends object = object,
	State extends object = object,
	// RenderProps extends object = object,
> {
	/** Unique ID for widget type */
	static classId: string;

	/** Unique identifier for this widget instance */
	public readonly id: string;

	constructor(id: string, params: Params, state: State | null = null) {
		this.id = id;
	}

	/* Not sure why this is typed weird */
	public getClassId(): string {
		return (this.constructor as any).classId;
	}

	/* Enforce constant signature */
	// public static create<P extends object, S extends object>(
	// 	this: new(id: string, params: P, state: S | null) => BaseWidget<P, S>,
	// 	id: string,
	// 	params: P,
	// 	state: S | null = null
	// ): BaseWidget<P, S> {
	// 	return new this(id, params, state);
	// }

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

	// public getRenderProps(): RenderProps {
	// 	return {};
	// }

	public abstract render(): React.ReactElement;
}


/* These extract the type parameters from a BaseWidget type */
export type WidgetParams<W> = W extends BaseWidget<infer P, any> ? P : never;
export type WidgetState<W> = W extends BaseWidget<any, infer S> ? S : never;

export interface WidgetConstructor<W extends BaseWidget = BaseWidget> {
	new(id: string, params: WidgetParams<W>, state: WidgetState<W> | null): W;
	// create(id: string, params: WidgetParams<W>, state: WidgetState<W>): W;
	classId: string;
}


/**
 * Manages a collection of widgets
 * Handles lifecycle, state persistence, and batch operations
 */
export class WidgetManager {
	private widgets: Map<string, BaseWidget> = new Map();
	private makeId = keyFactory('widget-');
	public layout: Layout.GridItem[] = [];
	// private filler: LayoutFiller;

	constructor(public readonly columns: number, public layoutDefaults: Layout.GridItemOther = {}) {
		// this.filler = new LayoutFiller(this.columns);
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

		console.log('Added widget of type %s with ID %s', widgetType.classId, id);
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

		console.log('Removing widget of type %s with ID %s', widget.getClassId(), id);

		widget.onDestroy();
		this.widgets.delete(id);

		for (let i = 0; i < this.layout.length; i++)
			if (this.layout[i].i == id)
				this.layout.splice(i, 1);
	}

	/**
	 * Get a widget by ID
	 */
	public getWidget<T extends BaseWidget = BaseWidget>(id: string): T {
		const widget = this.widgets.get(id) as T;
		if (!widget)
			throw new Error(`No widget with ID ${id}`);
		return widget;
	}

	/**
	 * Get all registered widgets
	 */
	public getAllWidgets(): BaseWidget[] {
		return Array.from(this.widgets.values());
	}

	/**
	 * Get all widget IDs
	 */
	public getWidgetIds(): string[] {
		return Array.from(this.widgets.keys());
	}

	/**
	 * Check if a widget is registered
	 */
	public hasWidget(id: string): boolean {
		return this.widgets.has(id);
	}

	/**
	 * Get the count of registered widgets
	 */
	public getWidgetCount(): number {
		return this.widgets.size;
	}
}
