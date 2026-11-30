// All page copy, per language. Swedish is the default (served at /), English at /en/.
export type Lang = "sv" | "en";

export type Copy = {
	roles: string[];
	is: string;
	tail: string;
	about: string;
	tape: string[];
	nav: { roles: string; contact: string; switchLabel: string; switchHref: string; switchLang: Lang };
	panels: { h: string; tag: string; text: string }[];
	arch: { client: string; gateway: string; a: string; b: string; data: string; label: string };
	bookSub: string;
	outro: [string, string];
	meta: { description: string; ogDescription: string; locale: string; url: string };
};

export const copy: Record<Lang, Copy> = {
	sv: {
		roles: ["arkitekt", "teamledare", "utvecklare", "entreprenör", "författare"],
		is: "Siri är",
		tail: "med fokus på att leverera ofta och hålla saker enkla.",
		about:
			"Mjukvaruarkitektur, ledarskap i utvecklingsteam, egna idéer och böcker. Fokus på jämn leveranstakt och enkla system.",
		tape: ["Leverera snabbt", "→", "Håll det enkelt", "→", "Minska slöseri", "→", "Skala upp", "→"],
		nav: { roles: "Roller", contact: "Kontakt", switchLabel: "English", switchHref: "/en/", switchLang: "en" },
		panels: [
			{ h: "Design", tag: "Arkitekt", text: "Mjukvaruarkitektur med tydliga gränser, där felscenarier är genomtänkta innan något byggs." },
			{ h: "Leda", tag: "Ledare", text: "Utvecklingsteam med tydlig riktning, korta återkopplingsloopar och utrymme för var och en att göra sitt bästa arbete." },
			{ h: "Kod", tag: "Utvecklare", text: "Utvecklare i grunden. Mest TypeScript och Python, med AI-verktyg där de gör nytta." },
			{ h: "Bygga", tag: "Entreprenör", text: "Att starta nytt: hitta ett verkligt problem, bygga den minsta användbara versionen och förbättra den därifrån." },
			{ h: "Skriva", tag: "Författare", text: "Böcker, senast The Draft Method. Att skriva är det bästa sättet att ta reda på vad man egentligen tycker." },
			{ h: "Spela", tag: "Badminton", text: "Badminton de flesta veckor. Det bästa sättet att koppla av." },
		],
		arch: {
			client: "Klient",
			gateway: "Gateway",
			a: "Tjänst A",
			b: "Tjänst B",
			data: "Data",
			label: "Anrop som flödar från klient via en gateway och två tjänster till data",
		},
		bookSub: "En bok",
		outro: ["Låt oss", "bygga."],
		meta: {
			description: "Siri Shamendra: mjukvaruarkitekt, teamledare, entreprenör och författare.",
			ogDescription: "Mjukvaruarkitekt, teamledare, entreprenör och författare till The Draft Method.",
			locale: "sv_SE",
			url: "https://shamendra.xyz/",
		},
	},
	en: {
		roles: ["an architect", "a team leader", "a developer", "an entrepreneur", "an author"],
		is: "Siri is",
		tail: "focused on shipping often and keeping things simple.",
		about:
			"Software architecture, engineering leadership, new ventures and books. Focused on a steady shipping pace and simple systems.",
		tape: ["Ship fast", "→", "Run lean", "→", "Cut waste", "→", "Scale", "→"],
		nav: { roles: "Roles", contact: "Contact", switchLabel: "Svenska", switchHref: "/", switchLang: "sv" },
		panels: [
			{ h: "Design", tag: "Architect", text: "Software architecture with clear boundaries, and failure modes considered before anything gets built." },
			{ h: "Lead", tag: "Leader", text: "Engineering teams with clear direction, short feedback loops and room for everyone to do their best work." },
			{ h: "Code", tag: "Developer", text: "A developer at heart. Mostly TypeScript and Python, with AI tools where they are useful." },
			{ h: "Build", tag: "Entrepreneur", text: "Starting new things: find a real problem, build the smallest useful version and improve it from there." },
			{ h: "Write", tag: "Author", text: "Books, most recently The Draft Method. Writing is the best way to find out what you actually think." },
			{ h: "Play", tag: "Badminton", text: "Badminton most weeks. The best way to switch off." },
		],
		arch: {
			client: "Client",
			gateway: "Gateway",
			a: "Service A",
			b: "Service B",
			data: "Data",
			label: "Requests flowing from client through a gateway and two services to data",
		},
		bookSub: "A book",
		outro: ["Let's", "build."],
		meta: {
			description: "Siri Shamendra: software architect, engineering leader, entrepreneur and author.",
			ogDescription: "Software architect, engineering leader, entrepreneur and author of The Draft Method.",
			locale: "en_US",
			url: "https://shamendra.xyz/en/",
		},
	},
};
