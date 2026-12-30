export type Node = { label: string; path?: string; children: Node[] };

const pretty = (s: string) => {
	const t = s.replace(/\.org$/i, '').replace(/[-_]+/g, ' ');
	return t.charAt(0).toUpperCase() + t.slice(1);
};

// A folder's README.org becomes the folder's own link; the root one is "Overview"
export function buildTree(files: string[]): Node[] {
	const root: Node = { label: '', children: [] };
	const folders = new Map<string, Node>([['', root]]);
	for (const path of files.filter((f) => /\.org$/i.test(f))) {
		const parts = path.split('/');
		const name = parts.pop()!;
		let parent = root;
		let dir = '';
		for (const part of parts) {
			dir += `${part}/`;
			if (!folders.has(dir)) {
				const node: Node = { label: pretty(part), children: [] };
				folders.set(dir, node);
				parent.children.push(node);
			}
			parent = folders.get(dir)!;
		}
		if (!/^readme\.org$/i.test(name)) parent.children.push({ label: pretty(name), path, children: [] });
		else if (parent === root) root.children.unshift({ label: 'Overview', path, children: [] });
		else parent.path = path;
	}
	return root.children;
}
