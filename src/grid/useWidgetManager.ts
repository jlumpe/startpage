import { useState, useEffect, useCallback, useRef } from 'react';
import { Layout } from './layout';
import { WidgetManager } from './widget';
import { getWidgetType } from './registry';
import { saveDashboard, loadDashboard, PersistedDashboard, PersistedLayout } from './storage';


const SAVE_DEBOUNCE_MS = 1000;

interface UseWidgetManagerResult {
	manager: WidgetManager;
	addWidget: (classId: string, params?: object) => void;
	removeWidget: (id: string) => void;
	handleLayoutChange: (layout: Layout.GridItem[]) => void;
	loaded: boolean;
}


export function useWidgetManager(columns: number): UseWidgetManagerResult {
	const [manager] = useState(() => new WidgetManager(columns));
	const [, forceUpdate] = useState(0);
	const [loaded, setLoaded] = useState(false);
	const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

	const rerender = useCallback(() => {
		forceUpdate(n => n + 1);
	}, []);

	const persist = useCallback(() => {
		if (saveTimeout.current) {
			clearTimeout(saveTimeout.current);
		}
		saveTimeout.current = setTimeout(() => {
			const dashboard = serializeManager(manager);
			saveDashboard(dashboard).catch(err => {
				console.error('Failed to save dashboard:', err);
			});
		}, SAVE_DEBOUNCE_MS);
	}, [manager]);

	useEffect(() => {
		loadDashboard().then(data => {
			if (data) {
				restoreManager(manager, data);
			}
			setLoaded(true);
			rerender();
		}).catch(err => {
			console.error('Failed to load dashboard:', err);
			setLoaded(true);
			rerender();
		});
		return () => {
			if (saveTimeout.current) clearTimeout(saveTimeout.current);
		};
	}, [manager, rerender]);

	const addWidget = useCallback((classId: string, params: object = {}) => {
		const widgetType = getWidgetType(classId);
		if (!widgetType) {
			console.error(`Unknown widget type: ${classId}`);
			return;
		}
		manager.addWidget(widgetType, params as any, null);
		rerender();
		persist();
	}, [manager, rerender, persist]);

	const removeWidget = useCallback((id: string) => {
		manager.removeWidget(id);
		rerender();
		persist();
	}, [manager, rerender, persist]);

	const handleLayoutChange = useCallback((newLayout: Layout.GridItem[]) => {
		manager.layout = newLayout.map(item => ({
			...item,
			i: item.i,
		}));
		persist();
	}, [manager, persist]);

	return { manager, addWidget, removeWidget, handleLayoutChange, loaded };
}


function serializeManager(manager: WidgetManager): PersistedDashboard {
	const widgets = manager.getAllWidgets().map(widget => ({
		classId: widget.getClassId(),
		instanceId: widget.id,
		params: widget.serializeParams(),
		state: widget.serializeState(),
	}));

	const layout: PersistedLayout[] = manager.layout.map(item => ({
		i: item.i,
		x: item.x,
		y: item.y,
		w: item.w,
		h: item.h,
		minW: item.minW,
		maxW: item.maxW,
		minH: item.minH,
		maxH: item.maxH,
	}));

	return { widgets, layout };
}


function restoreManager(manager: WidgetManager, data: PersistedDashboard): void {
	for (const entry of data.widgets) {
		const widgetType = getWidgetType(entry.classId);
		if (!widgetType) {
			console.warn(`Cannot restore widget: unknown type "${entry.classId}"`);
			continue;
		}

		const layoutItem = data.layout.find(l => l.i === entry.instanceId);
		if (!layoutItem) {
			console.warn(`Cannot restore widget "${entry.instanceId}": no layout entry`);
			continue;
		}

		manager.addWidgetWithId(
			entry.instanceId,
			widgetType,
			entry.params as any,
			entry.state as any,
			layoutItem as Layout.GridItem,
		);
	}
}
