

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
