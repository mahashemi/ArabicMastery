export type SceneWord={emoji:string;arabic:string;transliteration:string;meaning:string;meaningUr:string;sentence:string;sentenceMeaning:string;sentenceMeaningUr:string;dual?:string;plural?:string;gender:'m'|'f';human?:boolean;number?:'singular'|'plural'}
export type ScenePack={title:string;titleUr:string;description:string;descriptionUr:string;emoji:string;words:SceneWord[]}
