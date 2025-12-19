
export const fonts = {

	mignone: "mignone",
	noto_sans_jp: "noto_sans_jp",
	
	karantina_regular: "karantina_regular",
	karantina_bold: "karantina_bold",

	montserrat_thin : "montserrat_thin",
	montserrat_regular: "montserrat_regular",
	montserrat_bold: "montserrat_bold",
	montserrat_bold_italic: "montserrat_bold_italic"


} as const;

export type FontKey = keyof typeof fonts;

export default fonts;