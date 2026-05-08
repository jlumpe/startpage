import { WidgetClass, WidgetMetadata } from './widget';


const registry = new Map<string, WidgetClass>();


export function registerWidget(widgetType: WidgetClass): void {
	const { classId } = widgetType.meta;
	if (registry.has(classId)) {
		console.warn(`Widget type "${classId}" is already registered`);
		return;
	}
	registry.set(classId, widgetType);
}


export function getWidgetType(classId: string): WidgetClass | undefined {
	return registry.get(classId);
}


export function getWidgetTypes(): WidgetClass[] {
	return Array.from(registry.values());
}


export function getWidgetTypeEntries(): WidgetMetadata[] {
	return Array.from(registry.values()).map(wt => wt.meta);
}
