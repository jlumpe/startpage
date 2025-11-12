import React from "react";
import GridLayout from "react-grid-layout";


export interface LayoutPos {
	x: number;
	y: number;
}

export interface LayoutSize {
	w: number;
	h: number;
}

export interface WidgetGridPrefs {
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
