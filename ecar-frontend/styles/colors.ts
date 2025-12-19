
// TODO: Update color palette later to match e-car branding
export const colors = {

	primary_bg: '#FDFDF7',
	secondary_bg: '#f4f2e8ff',
	primary_text: '#2E2E2E',
	secondary_text: '#1B1B1B',
	primary_red: '#E63946',
	secondary_red: '#FF6F61',
	third_red: '#fb8b81ff',
	primary_grey: '#c6c6c62e'
} as const;

export type ColorKey = keyof typeof colors;

export default colors;
