export type Repo = {
	key: string;
	list: () => Promise<string[]>; // every file path in the repo
	raw: (path: string) => string; // file contents
	blob: (path: string) => string; // page on the provider's site
};

const enc = (path: string) => path.split('/').map(encodeURIComponent).join('/');

async function json(url: string) {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`${res.status} ${url}`);
	return res.json();
}

export async function openRepo(link: string, provider = ''): Promise<Repo> {
	const url = new URL(link);
	const host = url.hostname;
	const type =
		provider ||
		(host === 'github.com' ? 'github'
		: host === 'bitbucket.org' ? 'bitbucket'
		: host === 'dev.azure.com' ? 'azure'
		: host.includes('gitlab') ? 'gitlab'
		: /codeberg|gitea|forgejo/.test(host) ? 'gitea'
		: '');
	const path = url.pathname.replace(/^\/|\/$|\.git$/g, '');
	const parts = path.split('/');
	const [owner, name] = parts;
	const key = `${host}/${path}`;

	if (type === 'github') {
		const branch = parts[2] === 'tree' ? parts.slice(3).join('/') : 'HEAD';
		return {
			key,
			list: async () =>
				(await json(`https://api.github.com/repos/${owner}/${name}/git/trees/${encodeURIComponent(branch)}?recursive=1`)).tree
					.filter((f: any) => f.type !== 'tree').map((f: any) => f.path),
			raw: (p) => `https://raw.githubusercontent.com/${owner}/${name}/${branch}/${enc(p)}`,
			blob: (p) => `https://github.com/${owner}/${name}/blob/${branch}/${enc(p)}`,
		};
	}

	if (type === 'gitlab') {
		const [project, branch = 'HEAD'] = path.split(/\/-\/tree\//);
		const api = `${url.origin}/api/v4/projects/${encodeURIComponent(project)}/repository`;
		const ref = encodeURIComponent(branch);
		return {
			key,
			list: async () => {
				const files: string[] = [];
				for (let page = 1; page <= 20; page++) {
					const items = await json(`${api}/tree?recursive=true&per_page=100&page=${page}&ref=${ref}`);
					files.push(...items.filter((f: any) => f.type === 'blob').map((f: any) => f.path));
					if (items.length < 100) break;
				}
				return files;
			},
			raw: (p) => `${api}/files/${encodeURIComponent(p)}/raw?ref=${ref}`,
			blob: (p) => `${url.origin}/${project}/-/blob/${branch}/${enc(p)}`,
		};
	}

	if (type === 'gitea') {
		// Codeberg, Gitea and Forgejo
		const api = `${url.origin}/api/v1/repos/${owner}/${name}`;
		const branch = parts[2] === 'src' ? parts.slice(4).join('/') : (await json(api)).default_branch;
		const ref = encodeURIComponent(branch);
		return {
			key,
			list: async () => {
				const files: string[] = [];
				for (let page = 1; page <= 20; page++) {
					const data = await json(`${api}/git/trees/${ref}?recursive=true&per_page=1000&page=${page}`);
					files.push(...data.tree.filter((f: any) => f.type === 'blob').map((f: any) => f.path));
					if (!data.truncated) break;
				}
				return files;
			},
			raw: (p) => `${api}/raw/${enc(p)}?ref=${ref}`,
			blob: (p) => `${url.origin}/${owner}/${name}/src/branch/${branch}/${enc(p)}`,
		};
	}

	if (type === 'bitbucket') {
		const api = `https://api.bitbucket.org/2.0/repositories/${owner}/${name}`;
		const branch = parts[2] === 'src' ? parts[3] : (await json(api)).mainbranch.name;
		const src = `${api}/src/${encodeURIComponent(branch)}`;
		return {
			key,
			list: async () => {
				const files: string[] = [];
				let next: string | undefined = `${src}/?max_depth=10&pagelen=100`;
				for (let page = 0; next && page < 20; page++) {
					const data: any = await json(next);
					files.push(...data.values.filter((f: any) => f.type === 'commit_file').map((f: any) => f.path));
					next = data.next;
				}
				return files;
			},
			raw: (p) => `${src}/${enc(p)}`,
			blob: (p) => `https://bitbucket.org/${owner}/${name}/src/${branch}/${enc(p)}`,
		};
	}

	if (type === 'azure') {
		// dev.azure.com/<org>/<project>/_git/<repo>
		const [org, project, , repo] = parts;
		const items = `https://dev.azure.com/${org}/${project}/_apis/git/repositories/${repo}/items?api-version=7.1`;
		const version = url.searchParams.get('version')?.replace(/^GB/, '');
		const at = version ? `&versionDescriptor.version=${encodeURIComponent(version)}` : '';
		return {
			key,
			list: async () =>
				(await json(`${items}&recursionLevel=Full${at}`)).value
					.filter((f: any) => !f.isFolder).map((f: any) => f.path.slice(1)),
			raw: (p) => `${items}&path=${encodeURIComponent(`/${p}`)}&$format=octetStream${at}`,
			blob: (p) => `https://dev.azure.com/${org}/${project}/_git/${repo}?path=${encodeURIComponent(`/${p}`)}`,
		};
	}

	throw new Error(`Unsupported git provider: ${host}`);
}
