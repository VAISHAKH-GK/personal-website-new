import { load } from 'js-yaml';
import raw from '../wiki.yaml?raw';

type Entry = { title: string; description: string; link: string; filetree?: string | boolean; provider?: string; draft?: boolean };

export const wikis = ((load(raw) as Entry[]) ?? [])
	.filter((w) => !w.draft)
	.map((w) => ({
		...w,
		slug: w.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
		filetree: w.filetree === true || w.filetree === 'enable',
	}));
