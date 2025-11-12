import React from "react";
import GridLayout from "react-grid-layout";

import { PartialNull, keyFactory, clip } from '@src/utils';


/* ---------------------------------------------------------------------------------------------- */
/*                                              Types                                             */
/* ---------------------------------------------------------------------------------------------- */

export namespace Layout {
	export interface Pos {
		x: number;
		y: number;
	}

	export interface Size {
		w: number;
		h: number;
	}

	export interface SizeLimits {
		minW: number;
		maxW: number | undefined;
		minH: number;
		maxH: number | undefined;
	}

	export type SizeAndLimits = Size & SizeLimits;
	export type SizePos = Pos & Size;

	export type GridItem = GridLayout.Layout;

	export type GridItemOther = Pick<GridLayout.Layout, 'static' | 'isDraggable' | 'isResizable' | 'resizeHandles' | 'isBounded'>;
}


/* ---------------------------------------------------------------------------------------------- */
/*                                            Utilities                                           */
/* ---------------------------------------------------------------------------------------------- */

export function completeSize(req: PartialNull<Layout.SizeAndLimits>): Layout.SizeAndLimits {
	const minW = Math.max(req.minW ?? 1, 1);
	const minH = Math.max(req.minH ?? 1, 1);
	let maxW = req.maxW ?? undefined;
	let maxH = req.maxH ?? undefined;

	if (maxW != null)
		maxW = Math.max(maxW, minW)
	if (maxH != null)
		maxH = Math.max(maxH, minH)

	const w = clip(req.w ?? 1, minW, maxW);
	const h = clip(req.h ?? 1, minH, maxH);

	return {w, h, minW, maxW, minH, maxH};
}


/**
 * Maintains a record of which grid positions are filled and automatically places items in the
 * next empty spot.
 */
export class LayoutFiller {

	public readonly columns: number;
	public filled: boolean[][];

	constructor(columns: number) {
		this.columns = columns;
		this.filled = [];
	}

	private addRow(filled: boolean): void {
		this.filled.push(new Array<boolean>(this.columns).fill(filled));
	}

	/**
	 * Check if a grid item can be fit in the given location.
	 */
	public fits(pos: Layout.Pos, size: Layout.Size): boolean {
		if (pos.x < 0 || pos.y < 0 || pos.x + size.w > this.columns)
			return false;

		const maxRow = Math.min(this.filled.length, pos.y + size.h);

		for (let row = pos.y; row < maxRow; row++)
			for (let col = pos.x; col < pos.x + size.w; col++)
				if (this.filled[row][col])
					return false;

		return true;
	}

	/**
	 * Mark grid locations as filled.
	 */
	public fill(pos: Layout.Pos, size: Layout.Size = {w: 1, h: 1}): void {
		// Add empty rows as needed
		while (this.filled.length < pos.y + size.h)
			this.addRow(false);

		const minRow = Math.max(pos.y, 0);
		const minCol = Math.max(pos.x, 0);
		const maxRow = pos.y + size.h;
		const maxCol = Math.min(pos.x + size.w, this.columns);

		for (let row = minRow; row < maxRow; row++)
			for (let col = minCol; col < maxCol; col++)
				this.filled[row][col] = true;
	}

	public fillAll(items: Layout.SizePos[]): void {
		for (const item of items)
			this.fill(item, item);
	}

	public place(initial: PartialNull<Layout.Pos>, size: Layout.Size): Layout.Pos {
		let x = initial.x ?? 1;
		let y = initial.y ?? 1;

		// Full width
		if (size.w >= this.columns) {
			console.log('w > columns');
			// Use next completely empty row
			if (y < this.filled.length)
				y = this.filled.length;

			// Add empty rows before
			while (this.filled.length < y)
				this.addRow(false);

			// Add filled rows
			while (this.filled.length < y + size.h)
				this.addRow(true);

			return {x: 0, y: y};
		}

		while (true) {
			// Hit the rightmost limit, move to first column of next row
			if (x > this.columns - size.w) {
				x = 0;
				y++;
			}

			// Add empty rows as needed
			while (this.filled.length < y + size.h)
				this.addRow(false);

			// Check for overlaps
			let ok = true;

			for (let i = 0; i < size.w; i++)
			{
				for (let j = 0; j < size.h; j++)
					if (this.filled[y + j][x + i]) {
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
					this.filled[y + j][x + i] = true;

			return {x, y};
		}
	};
}


export function buildLayout(columns: number, items: Partial<Layout.GridItem>[]): Layout.GridItem[] {
	const layout: Layout.GridItem[] = [];

	const makeKey = keyFactory("item-", items.map(item => item.i));
	const filler = new LayoutFiller(columns);

	for (let item of items) {
		const initialPos: Layout.Pos = {
			x: item.x ?? 0,
			y: item.y ?? 0,
		};
		const size: Layout.Size = {
			w: item.w ?? item.minW ?? 1,
			h: item.h ?? item.minH ?? 1,
		};
		const pos = filler.place(initialPos, size);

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
