/**
 * 교사·보호자용 편집 콘텐츠. 그림책 본문에서 파생되지 않는 유일한 원고이므로
 * 이야기 데이터(tales.json)와 섞지 않고 여기에 둔다.
 * 키는 tale.slug 와 1:1로 맞춘다. 한국 편과 세계 편이 같은 표를 쓴다.
 */
export type TeachingNote = {
	/** 한 줄 주제. 목록에서 고를 때 쓰는 기준이다. */
	theme: string;
	/** 책을 고르는 데 필요한 짧은 소개. 결말과 후반 사건은 공개하지 않는다. */
	pick: string;
	related: string[];
	searchName?: string;
	/** 첫 장면 바로 뒤에 이어지는 한 문장. 구매 안내의 제목이며 결말은 말하지 않는다. */
	next: string;
	/** 홈에서 책을 거르는 취향. */
	moods: Mood[];
	/** 참고한 판본. 세계 편만 적는다. */
	source?: string;
};

export type Mood = 'funny' | 'tigers' | 'magic' | 'kindness';

export const teachingNotes: Record<string, TeachingNote> = {
	'the-sun-and-the-moon': {
		related: [
			'granny-and-the-tiger',
			'the-tiger-and-the-dried-persimmon',
			'the-rabbit-and-the-dragon-king',
			'the-three-little-pigs'
		],
		pick: 'A tiger knocks at the door while two children wait for Mother. A suspenseful read-aloud for children who enjoy a little bravery at bedtime.',
		theme: 'Courage, looking after each other, and a "why" story about the sky',
		next: 'At dusk, on the first hill home, a great Tiger rises from the grass.',
		moods: ['tigers']
	},
	'the-rabbit-and-the-dragon-king': {
		related: ['the-tiger-and-the-dried-persimmon', 'the-sun-and-the-moon', 'granny-and-the-tiger'],
		pick: 'A rabbit receives an invitation to an undersea palace. For children who love clever heroes and a story full of surprises.',
		theme: 'Quick thinking — talking your way out of trouble',
		next: 'Someone must leave the sea, climb onto dry land, and find a rabbit.',
		moods: ['funny', 'magic']
	},
	'heungbu-and-nolbu': {
		related: ['the-goblins-and-the-hazelnut', 'the-golden-axe', 'kongjwi-and-the-flower-shoe'],
		pick: 'Two brothers see the world very differently. A lively tale for talking about kindness and greed.',
		theme: 'Kindness and greed, and what each one grows into',
		next: 'Winter comes, and Heungbu goes to his brother’s gate to ask for one bowl of rice.',
		moods: ['magic', 'kindness']
	},
	'the-fairy-and-the-woodcutter': {
		related: ['the-sun-and-the-moon', 'kongjwi-and-the-flower-shoe', 'the-golden-axe'],
		pick: 'A woodcutter meets a fairy beside a forest pool. A longer, wistful story for readers ready to think about promises.',
		theme: 'Promises, longing, and choices that cannot be taken back',
		next: 'A golden deer bursts from the bushes, and a hunter’s horn sounds down the hill.',
		moods: ['magic']
	},
	'kongjwi-and-the-flower-shoe': {
		searchName: 'Kongjwi and Patjwi: Korean Cinderella',
		related: ['heungbu-and-nolbu', 'granny-and-the-tiger', 'the-goblins-and-the-hazelnut'],
		pick: 'Impossible chores stand between Kongjwi and a village celebration. A Korean Cinderella tale with unexpected helpers.',
		theme: "Korea's Cinderella — kindness returned by unlikely friends",
		next: 'A new stepmother hands Kongjwi a wooden hoe and points to a field full of stones.',
		moods: ['magic', 'kindness']
	},
	'the-golden-axe': {
		related: ['the-goblins-and-the-hazelnut', 'heungbu-and-nolbu', 'kongjwi-and-the-flower-shoe'],
		pick: 'A woodcutter loses the axe he needs for his work. A short, clear story about choosing to tell the truth.',
		theme: 'Honesty when lying would be easier',
		next: 'One day the axe flies from his hands and splashes into a deep, quiet pond.',
		moods: ['magic']
	},
	'the-tiger-and-the-dried-persimmon': {
		related: [
			'granny-and-the-tiger',
			'the-rabbit-and-the-dragon-king',
			'the-goblins-and-the-hazelnut'
		],
		pick: 'A hungry tiger approaches a village house on a winter night. A comic read-aloud that invites a very dramatic tiger voice.',
		theme: 'A comic misunderstanding — and what fear is actually made of',
		next: 'The tiger slips into the farmyard. Inside the house, a baby is crying.',
		moods: ['funny', 'tigers']
	},
	'the-goblins-and-the-hazelnut': {
		searchName: 'The Goblins and the Hazelnut: Dokkaebi Bangmangi',
		related: ['heungbu-and-nolbu', 'the-golden-axe', 'granny-and-the-tiger'],
		pick: 'A boy gathering wood discovers a hazelnut in the forest. A rhythmic tale for children who like joining in with sounds.',
		theme: 'Sharing, greed, and thinking of others first',
		next: 'The path grows dark, and the boy climbs into the roof of an old, empty house.',
		moods: ['magic', 'kindness']
	},
	'granny-and-the-tiger': {
		searchName: 'Granny and the Tiger: The Red-Bean Porridge Granny',
		related: [
			'the-sun-and-the-moon',
			'the-tiger-and-the-dried-persimmon',
			'kongjwi-and-the-flower-shoe',
			'the-three-little-pigs'
		],
		pick: 'A tiger visits Granny while her red-bean porridge bubbles. A cosy winter tale for children who enjoy an unlikely team.',
		theme: 'Small friends, sharing, and standing together',
		next: 'A big striped tiger jumps out of the bushes, and Granny has to think fast.',
		moods: ['tigers', 'kindness']
	},
	'the-red-fan-and-the-blue-fan': {
		searchName: 'The Red Fan and the Blue Fan: Ppalgan Buchae, Paran Buchae',
		related: ['the-golden-axe', 'heungbu-and-nolbu', 'the-goblins-and-the-hazelnut'],
		pick: 'Min finds two mysterious fans beside the path. A playful story for children who enjoy magic and mischief.',
		theme: 'Greed, consequences, and making amends',
		next: 'Min waves the red fan, and his nose begins to grow.',
		moods: ['funny', 'magic']
	},
	'the-cowherd-and-the-weaver': {
		searchName: 'The Cowherd and the Weaver: Gyeonu and Jiknyeo',
		related: ['the-fairy-and-the-woodcutter', 'master-serpent', 'the-sun-and-the-moon'],
		pick: 'A cowherd and a weaver work side by side high in the sky. A gentle, starry story for quiet evenings and talk about love and work.',
		theme: 'Love, responsibility, and the story behind the Chilseok stars',
		next: 'Nearby, Jiknyeo the weaver is busy at her loom. Click-clack.',
		moods: ['magic']
	},
	'the-kings-donkey-ears': {
		searchName: 'The King Has Donkey Ears',
		related: ['the-red-fan-and-the-blue-fan', 'the-golden-axe', 'the-goblins-and-the-hazelnut'],
		pick: 'A king wakes up with a very surprising secret under his hat. A funny, whispery tale for children who know how hard it is to keep a secret.',
		theme: 'Secrets, promises, and how words travel',
		next: 'He hides them under a tall black hat. Then the hatmaker comes to measure his head.',
		moods: ['funny']
	},
	'master-serpent': {
		searchName: 'Master Serpent: Gureongdeongdeong Sinseonbi',
		related: [
			'the-cowherd-and-the-weaver',
			'the-fairy-and-the-woodcutter',
			'kongjwi-and-the-flower-shoe'
		],
		pick: 'A girl who sings as she hangs the washing finds an unusual friend next door. A tender, musical tale for children ready for a little magic.',
		theme: 'Loyalty, courage, and the power of a shared song',
		next: 'The girl next door sings as she hangs the washing, and the snake sings back.',
		moods: ['magic']
	},
	'the-tigers-on-a-string': {
		searchName: 'The Tigers on a String: Horangi Jabeun Gireum Gangaji',
		related: [
			'the-tiger-and-the-dried-persimmon',
			'granny-and-the-tiger',
			'the-rabbit-and-the-dragon-king'
		],
		pick: 'A cheerful puppy knocks over a jar of sesame oil in the village. A slapstick chase for children who love counting, slipping, and sliding.',
		theme: 'One small puppy, three big tigers, and a lot of slipping',
		next: 'One big wag of the puppy’s tail, and a whole jar of sesame oil tips over.',
		moods: ['funny', 'tigers']
	},
	'the-old-man-and-the-goblins': {
		searchName: 'The Old Man and the Goblins: Hokburi Yeonggam',
		related: ['the-goblins-and-the-hazelnut', 'heungbu-and-nolbu', 'the-lazy-man-who-became-an-ox'],
		pick: 'An old woodcutter with a song for every job shelters from a storm in an empty hut. A sing-along tale for rainy days and children who like to join in.',
		theme: 'Singing, sharing, and the trouble with wanting what others have',
		next: 'Thunder shakes the mountain, and the woodcutter ducks into an empty hut.',
		moods: ['funny', 'magic']
	},
	'the-lazy-man-who-became-an-ox': {
		searchName: 'The Lazy Man Who Became an Ox: Soga Doen Geeureumbaengi',
		related: ['the-old-man-and-the-goblins', 'the-golden-axe', 'heungbu-and-nolbu'],
		pick: 'Jun answers every job with one word: "Later." A funny farmyard tale for children who would also rather not do their chores.',
		theme: 'Laziness, hard work, and helping at home',
		next: 'His wife needs someone to pull the cart, so Jun goes to market to buy an ox.',
		moods: ['funny', 'magic']
	},
	'the-snail-bride': {
		searchName: 'The Snail Bride: Ureong Gaksi',
		related: ['the-grateful-magpie', 'master-serpent', 'the-cowherd-and-the-weaver'],
		pick: 'A farmer asks a question in a quiet rice field. Pause before the tiny voice answers and let children guess who might be hiding among the green shoots.',
		theme: 'Patience, sharing a meal, and giving someone time to choose',
		next: '“I will,” says a small voice. But the farmer can see only rice leaves.',
		moods: ['magic', 'kindness']
	},
	'the-grateful-magpie': {
		searchName: 'The Grateful Magpie: Eunhye Gapeun Kkachi',
		related: ['heungbu-and-nolbu', 'granny-and-the-tiger', 'the-snail-bride'],
		pick: 'Three hungry chicks call from a pine tree. Let little listeners join in with each cheep as a young scholar looks up into the branches.',
		theme: 'Kindness, teamwork, and listening for sounds in the mountains',
		next: 'High in a pine tree, a snake is sliding toward three small chicks.',
		moods: ['kindness']
	},
	'the-three-little-pigs': {
		related: ['the-sun-and-the-moon', 'granny-and-the-tiger', 'the-tiger-and-the-dried-persimmon'],
		pick: 'One little pig has a red pinwheel and no wind. Puff out your cheeks and join in when the wolf takes a big breath.',
		theme: 'Three houses, one big breath, and a favorite chant to say together',
		next: 'The first little pig has a red pinwheel and no wind. Then along comes a wolf.',
		moods: ['funny'],
		source:
			'Retold from the English tale in Joseph Jacobs, English Fairy Tales (1890), with a new ending.'
	}
};
