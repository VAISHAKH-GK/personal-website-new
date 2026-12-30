import GithubSlugger from 'github-slugger';
import bash from 'highlight.js/lib/languages/bash';
import { common } from 'lowlight';
import rehypeHighlight from 'rehype-highlight';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import { unified } from 'unified';
import uniorg from 'uniorg-parse';
import uniorg2rehype from 'uniorg-rehype';

// Standard bash rules skip command names and flags, which make up most security notes
const shell: typeof bash = (hljs) => {
	const lang = bash(hljs);
	lang.contains = [
		{ scope: 'title', begin: /(?<=(^|[|;&]|\bsudo)[ \t]*)(?!sudo\b)[a-z][\w.-]*(?=[ \t]|$)/ },
		{ scope: 'attr', begin: /(?<=\s)--?[A-Za-z][\w-]*/ },
		{ scope: 'variable', begin: /<[\w .:-]+>/ },
		...(lang.contains ?? []),
	];
	return lang;
};

export type Repo = { raw: string; blob: string };

// Also accept ``` fences written inside org files
const clean = (org: string) =>
	org
		// Hide the :TOC: tag used to generate tables of contents
		.replace(/^(\*+ .*?)[ \t]+:TOC(?:_\w+)*:[ \t]*$/gm, '$1')
		.replace(/^<br>\s*$/gm, '')
		.replace(/^([ \t]*)```(\w*)[ \t]*\n([\s\S]*?)^[ \t]*```[ \t]*$/gm, '$1#+begin_src $2\n$3$1#+end_src');

const text = (n: any): string => n.value ?? n.children?.map(text).join('') ?? '';
const slugOf = (s: string) => new GithubSlugger().slug(s);

// uniorg-rehype drops checkboxes, so mark those list items before conversion
const markCheckboxes = () => (tree: any) => {
	const walk = (node: any) => {
		if (node.type === 'list-item' && node.checkbox) {
			const first = node.children[0];
			const target = first?.type === 'paragraph' ? first : node;
			target.children.unshift({ type: 'text', value: node.checkbox === 'on' ? '\uE001' : '\uE000' });
		}
		node.children?.forEach(walk);
	};
	walk(tree);
};

// files is null when the file list could not be loaded
export async function renderOrg(org: string, file: string, files: string[] | null, repo: Repo) {
	const fix = () => (tree: any) => {
		const slugger = new GithubSlugger();
		const walk = (node: any) => {
			const p = node.properties;
			if (/^h[1-6]$/.test(node.tagName)) p.id = slugger.slug(text(node).trim());
			for (const attr of ['href', 'src']) {
				const url = p?.[attr];
				if (typeof url !== 'string' || /^([a-z]+:\/\/|mailto:|#)/i.test(url)) continue;
				const [target, anchor] = url.replace(/^file:/, '').split('::');
				const [name, hash] = target.split('#');
				let path = new URL(name, `https://r/${file}`).pathname.slice(1);
				path = decodeURIComponent(path);
				const readme = `${path.replace(/\/?$/, '/')}README.org`.replace(/^\//, '');
				if (files?.includes(readme)) path = readme;
				const frag = anchor ? slugOf(anchor.replace(/^[*#]/, '')) : hash;
				if (attr === 'src') p.src = `${repo.raw}/${path}`;
				else if (!path.endsWith('.org')) p.href = `${repo.blob}/${path}`;
				else if (files && !files.includes(path)) node.tagName = 'span';
				else p.href = `?file=${encodeURI(path)}${frag ? `#${frag}` : ''}`;
			}
			if (node.tagName === 'li') {
				const holder = node.children[0]?.tagName === 'p' ? node.children[0] : node;
				const mark = holder.children[0];
				if (mark?.type === 'text' && /^[\uE000\uE001]/.test(mark.value)) {
					const checked = mark.value[0] === '\uE001';
					mark.value = ` ${mark.value.slice(1).trimStart()}`;
					const properties = { type: 'checkbox', disabled: true, checked };
					holder.children.unshift({ type: 'element', tagName: 'input', properties, children: [] });
					node.properties.className = ['task-list-item'];
				}
			}
			node.children?.forEach(walk);
		};
		walk(tree);
	};
	return String(
		await unified()
			.use(uniorg)
			.use(markCheckboxes)
			.use(uniorg2rehype)
			.use(fix)
			.use(rehypeSanitize, { ...defaultSchema, clobberPrefix: '' })
			.use(rehypeHighlight, { languages: { ...common, bash: shell } })
			.use(rehypeStringify)
			.process(clean(org)),
	);
}
