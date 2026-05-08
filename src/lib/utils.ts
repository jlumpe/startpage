
/**
 * Like Partial<T> but also allows fields to be null.
 */
export type PartialNull<T> = {
	[P in keyof T]?: T[P] | null;
};


/**
 * Add CSS class names together.
 */
export function addClass(...classNames: (string | null | undefined)[]): string {
	return classNames.filter(Boolean).join(' ');
	// let combined = '';
	// for (const className of classNames) {
	// 	if (className)
	// 		combined = combined ? `${combined} ${className}` : className;
	// }
	// return combined;
}


/**
 * Create a factory function that returns unique string keys.
 * @param prefix
 * @param initial
 * @returns
 */
export function keyFactory(prefix: string, initial?: Iterable<string | null | undefined>): () => string {
	let next = 1;
	const assignedKeys = new Set<string>();

	if (initial)
		for (const key of initial)
			if (key != null) {
				if (assignedKeys.has(key))
					throw new Error(`Duplicate key: ${key}`);
				assignedKeys.add(key);
			}

	return () => {
		let key: string;
		while (true) {
			key = `${prefix}${next}`;
			if (!assignedKeys.has(key))
				break
			next++;
		}
		assignedKeys.add(key);
		return key;
	};
}


export function clip(value: number, min: number | null | undefined, max: number | null | undefined): number {
	if (min != null && value < min)
		value = min;
	if (max != null && value > max)
		value = max;
	return value;
}
