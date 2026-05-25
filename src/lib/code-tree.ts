import type { iItemCode } from '@/store/features/item/item-type';

export type CodeTreeNode = {
	name: string;
	path: string;
	type: 'folder' | 'file';
	children?: CodeTreeNode[];
	content?: string;
};

function normalizePath(path: string) {
	return path.replace(/\\/g, '/').replace(/^\/+/, '');
}

function sortNodes(nodes: CodeTreeNode[]) {
	nodes.sort((a, b) => {
		if (a.type !== b.type) {
			return a.type === 'folder' ? -1 : 1;
		}
		return a.name.localeCompare(b.name);
	});
	for (const node of nodes) {
		if (node.children) sortNodes(node.children);
	}
}

export function buildCodeTree(codes: iItemCode[]): CodeTreeNode[] {
	const root: CodeTreeNode[] = [];

	for (const { path, value } of codes) {
		const normalized = normalizePath(path);
		if (!normalized) continue;

		const parts = normalized.split('/');
		let current = root;
		let currentPath = '';

		for (let i = 0; i < parts.length; i++) {
			const part = parts[i];
			const isLast = i === parts.length - 1;
			currentPath = currentPath ? `${currentPath}/${part}` : part;

			let node = current.find((n) => n.name === part);

			if (!node) {
				node = {
					name: part,
					path: currentPath,
					type: isLast ? 'file' : 'folder',
					...(isLast ? { content: value } : { children: [] }),
				};
				current.push(node);
			} else if (isLast) {
				node.type = 'file';
				node.content = value;
				delete node.children;
			} else if (!node.children) {
				node.type = 'folder';
				node.children = [];
			}

			if (!isLast) {
				if (!node.children) {
					node.type = 'folder';
					node.children = [];
				}
				current = node.children;
			}
		}
	}

	sortNodes(root);
	return root;
}

export function flattenCodeFiles(nodes: CodeTreeNode[]): CodeTreeNode[] {
	const files: CodeTreeNode[] = [];

	const walk = (list: CodeTreeNode[]) => {
		for (const node of list) {
			if (node.type === 'file') files.push(node);
			if (node.children) walk(node.children);
		}
	};

	walk(nodes);
	return files;
}
