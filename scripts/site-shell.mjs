// Secondary pages use the homepage's static header and footer, including without JavaScript.
const styles =
	'<link rel="stylesheet" href="/site.css">\n\t\t<link rel="stylesheet" href="/reading.css">';
const header =
	/<a class="skip"[^>]*>[^<]*<\/a>\s*<header class="site-header">[\s\S]*?<\/header>/;
const footer = /<footer class="site-footer">[\s\S]*?<\/footer>/;
const layout = new RegExp(
	String.raw`(?:${header.source}\s*)?<main\b[^>]*>([\s\S]*?)</main>(?:\s*${footer.source})?`,
);
const legacyHeader =
	/^[ \t]+(?:<header>\s*<a class="logo"[\s\S]*?<\/header>|<div class="brand">[\s\S]*?<\/div>)\s*\n/m;
const legacyFooter =
	/\n[ \t]+<footer>(?:(?!<\/?footer\b)[\s\S])*<\/footer>\s*$/;
const legacyStyle =
	/<style>(?:(?!<\/style>)[\s\S])*?--bg: #fbfaf7;[\s\S]*?<\/style>/;

export function siteShell(home) {
	const nav = home.match(header)?.[0];
	const foot = home.match(footer)?.[0];
	if (!nav || !foot) throw new Error("Homepage header or footer is missing");

	const outsideHome = nav.replace(/href="#(how|install)"/g, 'href="/#$1"');

	return (page, type, current, state) => {
		if (!layout.test(page)) throw new Error(`${type}: missing main layout`);
		const top = current
			? outsideHome.replace(
					`href="${current}"`,
					`href="${current}" aria-current="${state}"`,
				)
			: outsideHome;
		const styled = page.includes('href="/reading.css"')
			? page
			: legacyStyle.test(page)
				? page.replace(legacyStyle, () => styles)
				: page.replace("</head>", () => `${styles}\n\t</head>`);
		return styled.replace(layout, (_, inner) => {
			const content = inner
				.replace(legacyHeader, "")
				.replace(legacyFooter, "")
				.trimEnd();
			return `${top}\n\t\t<main id="content" class="wrap reading ${type}">${content}\n\t\t</main>\n\t\t${foot}`;
		});
	};
}
