
export const fonts = {

	mignone: "mignone",
	noto_sans_jp: "noto_sans_jp",
	montserrat_bold: "montserrat_bold",
	montserrat_bold_italic: "montserrat_bold_italic"
} as const;

export type FontKey = keyof typeof fonts;

export default fonts;