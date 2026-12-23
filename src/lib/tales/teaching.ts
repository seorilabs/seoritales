/**
 * 교사·보호자용 편집 콘텐츠. 그림책 본문에서 파생되지 않는 유일한 원고이므로
 * 이야기 데이터(tales.json)와 섞지 않고 여기에 둔다.
 * 키는 tale.slug 와 1:1로 맞춘다.
 */
export type TeachingNote = {
	/** 한 줄 주제. 목록에서 고를 때 쓰는 기준이다. */
	theme: string;
	/** 책을 고르는 데 필요한 짧은 소개. 결말과 후반 사건은 공개하지 않는다. */
	pick: string;
	related: string[];
	searchName?: string;
};

export const teachingNotes: Record<string, TeachingNote> = {
	'the-sun-and-the-moon': {
		related: [
			'granny-and-the-tiger',
			'the-tiger-and-the-dried-persimmon',
			'the-rabbit-and-the-dragon-king'
		],
		pick: 'A tiger knocks at the door while two children wait for Mother. A suspenseful read-aloud for children who enjoy a little bravery at bedtime.',
		theme: 'Courage, looking after each other, and a "why" story about the sky'
	},
	'the-rabbit-and-the-dragon-king': {
		related: ['the-tiger-and-the-dried-persimmon', 'the-sun-and-the-moon', 'granny-and-the-tiger'],
		pick: 'A rabbit receives an invitation to an undersea palace. For children who love clever heroes and a story full of surprises.',
		theme: 'Quick thinking — talking your way out of trouble'
	},
	'heungbu-and-nolbu': {
		related: ['the-goblins-and-the-hazelnut', 'the-golden-axe', 'kongjwi-and-the-flower-shoe'],
		pick: 'Two brothers see the world very differently. A lively tale for talking about kindness and greed.',
		theme: 'Kindness and greed, and what each one grows into'
	},
	'the-fairy-and-the-woodcutter': {
		related: ['the-sun-and-the-moon', 'kongjwi-and-the-flower-shoe', 'the-golden-axe'],
		pick: 'A woodcutter meets a fairy beside a forest pool. A longer, wistful story for readers ready to think about promises.',
		theme: 'Promises, longing, and choices that cannot be taken back'
	},
	'kongjwi-and-the-flower-shoe': {
		searchName: 'Kongjwi and Patjwi: Korean Cinderella',
		related: ['heungbu-and-nolbu', 'granny-and-the-tiger', 'the-goblins-and-the-hazelnut'],
		pick: 'Impossible chores stand between Kongjwi and a village celebration. A Korean Cinderella tale with unexpected helpers.',
		theme: "Korea's Cinderella — kindness returned by unlikely friends"
	},
	'the-golden-axe': {
		related: ['the-goblins-and-the-hazelnut', 'heungbu-and-nolbu', 'kongjwi-and-the-flower-shoe'],
		pick: 'A woodcutter loses the axe he needs for his work. A short, clear story about choosing to tell the truth.',
		theme: 'Honesty when lying would be easier'
	},
	'the-tiger-and-the-dried-persimmon': {
		related: [
			'granny-and-the-tiger',
			'the-rabbit-and-the-dragon-king',
			'the-goblins-and-the-hazelnut'
		],
		pick: 'A hungry tiger approaches a village house on a winter night. A comic read-aloud that invites a very dramatic tiger voice.',
		theme: 'A comic misunderstanding — and what fear is actually made of'
	},
	'the-goblins-and-the-hazelnut': {
		searchName: 'The Goblins and the Hazelnut: Dokkaebi Bangmangi',
		related: ['heungbu-and-nolbu', 'the-golden-axe', 'granny-and-the-tiger'],
		pick: 'A boy gathering wood discovers a hazelnut in the forest. A rhythmic tale for children who like joining in with sounds.',
		theme: 'Sharing, greed, and thinking of others first'
	},
	'granny-and-the-tiger': {
		searchName: 'Granny and the Tiger: The Red-Bean Porridge Granny',
		related: [
			'the-sun-and-the-moon',
			'the-tiger-and-the-dried-persimmon',
			'kongjwi-and-the-flower-shoe'
		],
		pick: 'A tiger visits Granny while her red-bean porridge bubbles. A cosy winter tale for children who enjoy an unlikely team.',
		theme: 'Small friends, sharing, and standing together'
	},
	'the-red-fan-and-the-blue-fan': {
		searchName: 'The Red Fan and the Blue Fan: Ppalgan Buchae, Paran Buchae',
		related: ['the-golden-axe', 'heungbu-and-nolbu', 'the-goblins-and-the-hazelnut'],
		pick: 'Min finds two mysterious fans beside the path. A playful story for children who enjoy magic and mischief.',
		theme: 'Greed, consequences, and making amends'
	},
	'the-cowherd-and-the-weaver': {
		searchName: 'The Cowherd and the Weaver: Gyeonu and Jiknyeo',
		related: ['the-fairy-and-the-woodcutter', 'master-serpent', 'the-sun-and-the-moon'],
		pick: 'A cowherd and a weaver work side by side high in the sky. A gentle, starry story for quiet evenings and talk about love and work.',
		theme: 'Love, responsibility, and the story behind the Chilseok stars'
	},
	'the-kings-donkey-ears': {
		searchName: 'The King Has Donkey Ears',
		related: ['the-red-fan-and-the-blue-fan', 'the-golden-axe', 'the-goblins-and-the-hazelnut'],
		pick: 'A king wakes up with a very surprising secret under his hat. A funny, whispery tale for children who know how hard it is to keep a secret.',
		theme: 'Secrets, promises, and how words travel'
	},
	'master-serpent': {
		searchName: 'Master Serpent: Gureongdeongdeong Sinseonbi',
		related: [
			'the-cowherd-and-the-weaver',
			'the-fairy-and-the-woodcutter',
			'kongjwi-and-the-flower-shoe'
		],
		pick: 'A girl who sings as she hangs the washing finds an unusual friend next door. A tender, musical tale for children ready for a little magic.',
		theme: 'Loyalty, courage, and the power of a shared song'
	},
	'the-tigers-on-a-string': {
		searchName: 'The Tigers on a String: Horangi Jabeun Gireum Gangaji',
		related: [
			'the-tiger-and-the-dried-persimmon',
			'granny-and-the-tiger',
			'the-rabbit-and-the-dragon-king'
		],
		pick: 'A cheerful puppy knocks over a jar of sesame oil in the village. A slapstick chase for children who love counting, slipping, and sliding.',
		theme: 'One small puppy, three big tigers, and a lot of slipping'
	},
	'the-old-man-and-the-goblins': {
		searchName: 'The Old Man and the Goblins: Hokburi Yeonggam',
		related: ['the-goblins-and-the-hazelnut', 'heungbu-and-nolbu', 'the-lazy-man-who-became-an-ox'],
		pick: 'An old woodcutter with a song for every job shelters from a storm in an empty hut. A sing-along tale for rainy days and children who like to join in.',
		theme: 'Singing, sharing, and the trouble with wanting what others have'
	},
	'the-lazy-man-who-became-an-ox': {
		searchName: 'The Lazy Man Who Became an Ox: Soga Doen Geeureumbaengi',
		related: ['the-old-man-and-the-goblins', 'the-golden-axe', 'heungbu-and-nolbu'],
		pick: 'Jun answers every job with one word: "Later." A funny farmyard tale for children who would also rather not do their chores.',
		theme: 'Laziness, hard work, and helping at home'
	},
	'the-snail-bride': {
		searchName: 'The Snail Bride: Ureong Gaksi',
		related: ['the-grateful-magpie', 'master-serpent', 'the-cowherd-and-the-weaver'],
		pick: 'A farmer asks a question in a quiet rice field. Pause before the tiny voice answers and let children guess who might be hiding among the green shoots.',
		theme: 'Patience, sharing a meal, and giving someone time to choose'
	},
	'the-grateful-magpie': {
		searchName: 'The Grateful Magpie: Eunhye Gapeun Kkachi',
		related: ['heungbu-and-nolbu', 'granny-and-the-tiger', 'the-snail-bride'],
		pick: 'Three hungry chicks call from a pine tree. Let little listeners join in with each cheep as a young scholar looks up into the branches.',
		theme: 'Kindness, teamwork, and listening for sounds in the mountains'
	}
};
