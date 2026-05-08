const STORAGE_KEY = 'startpage_dashboard';


export interface PersistedWidget {
	classId: string;
	instanceId: string;
	params: object;
	state: object | null;
}

export interface PersistedLayout {
	i: string;
	x: number;
	y: number;
	w: number;
	h: number;
	minW?: number;
	maxW?: number;
	minH?: number;
	maxH?: number;
}

export interface PersistedDashboard {
	widgets: PersistedWidget[];
	layout: PersistedLayout[];
}


function getBrowserStorage(): chrome.storage.LocalStorageArea | null {
	const g = globalThis as any;
	if (g.browser?.storage?.local) {
		return g.browser.storage.local;
	}
	if (g.chrome?.storage?.local) {
		return g.chrome.storage.local;
	}
	return null;
}


export async function saveDashboard(dashboard: PersistedDashboard): Promise<void> {
	const storage = getBrowserStorage();
	if (storage) {
		await storage.set({ [STORAGE_KEY]: dashboard });
	} else {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(dashboard));
	}
}


export async function loadDashboard(): Promise<PersistedDashboard | null> {
	const storage = getBrowserStorage();
	if (storage) {
		const result = await storage.get(STORAGE_KEY);
		return result[STORAGE_KEY] ?? null;
	} else {
		const data = localStorage.getItem(STORAGE_KEY);
		return data ? JSON.parse(data) : null;
	}
}


export async function clearDashboard(): Promise<void> {
	const storage = getBrowserStorage();
	if (storage) {
		await storage.remove(STORAGE_KEY);
	} else {
		localStorage.removeItem(STORAGE_KEY);
	}
}
