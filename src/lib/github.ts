export const GITHUB_REPO = 'slickwit/dev-task';
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const FALLBACK_VERSION = '3.8.2';

export interface ReleaseDownloads {
	version: string;
	tagName: string;
	releaseUrl: string;
	publishedAt: string | null;
	winExe: string;
	winMsi: string;
	macArm64: string;
	macX64: string;
}

export interface RepoContributor {
	login: string;
	avatarUrl: string;
	htmlUrl: string;
	contributions: number;
}

export interface GithubProjectData {
	stars: number;
	forks: number;
	openIssues: number;
	downloads: ReleaseDownloads;
	contributors: RepoContributor[];
}

export function buildReleaseDownloadsForVersion(version: string): ReleaseDownloads {
	const clean = version.replace(/^v/, '');
	const tag = `v${clean}`;
	const base = `${GITHUB_REPO_URL}/releases/download/${tag}`;
	return {
		version: clean,
		tagName: tag,
		releaseUrl: `${GITHUB_REPO_URL}/releases/tag/${tag}`,
		publishedAt: null,
		winExe: `${base}/dev-task_${clean}_x64-setup.exe`,
		winMsi: `${base}/dev-task_${clean}_x64_en-US.msi`,
		macArm64: `${base}/dev-task_${clean}_aarch64.dmg`,
		macX64: `${base}/dev-task_${clean}_x64.dmg`,
	};
}

const FALLBACK_CONTRIBUTORS: RepoContributor[] = [
	{
		login: 'slickwit',
		avatarUrl: 'https://github.com/slickwit.png',
		htmlUrl: 'https://github.com/slickwit',
		contributions: 1,
	},
];

export async function fetchGithubProjectData(): Promise<GithubProjectData> {
	const fallbackDownloads = buildReleaseDownloadsForVersion(FALLBACK_VERSION);
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'dev-task-site-builder',
	};

	let stars = 0;
	let forks = 0;
	let openIssues = 0;
	let downloads = fallbackDownloads;
	let contributors: RepoContributor[] = FALLBACK_CONTRIBUTORS;

	try {
		const [repoRes, releaseRes, contribRes] = await Promise.all([
			fetch(`https://api.github.com/repos/${GITHUB_REPO}`, { headers }),
			fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, { headers }),
			fetch(`https://api.github.com/repos/${GITHUB_REPO}/contributors?per_page=30`, { headers }),
		]);

		if (repoRes.ok) {
			const repo = await repoRes.json();
			stars = typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0;
			forks = typeof repo.forks_count === 'number' ? repo.forks_count : 0;
			openIssues = typeof repo.open_issues_count === 'number' ? repo.open_issues_count : 0;
		}

		if (releaseRes.ok) {
			const rel = await releaseRes.json();
			const tagName = typeof rel.tag_name === 'string' ? rel.tag_name : fallbackDownloads.tagName;
			const version = tagName.replace(/^v/, '');
			const byVersion = buildReleaseDownloadsForVersion(version);
			const assets: Array<{ name?: string; browser_download_url?: string }> = Array.isArray(rel.assets)
				? rel.assets
				: [];

			const findAsset = (pred: (name: string) => boolean, fallback: string) => {
				const hit = assets.find((a) => typeof a.name === 'string' && pred(a.name));
				return hit?.browser_download_url || fallback;
			};

			downloads = {
				version,
				tagName,
				releaseUrl: typeof rel.html_url === 'string' ? rel.html_url : byVersion.releaseUrl,
				publishedAt: typeof rel.published_at === 'string' ? rel.published_at : null,
				winExe: findAsset((n) => n.endsWith('-setup.exe') || n.endsWith('.exe'), byVersion.winExe),
				winMsi: findAsset((n) => n.endsWith('.msi'), byVersion.winMsi),
				macArm64: findAsset((n) => n.endsWith('aarch64.dmg'), byVersion.macArm64),
				macX64: findAsset((n) => n.endsWith('_x64.dmg') && !n.endsWith('aarch64.dmg'), byVersion.macX64),
			};
		}

		if (contribRes.ok) {
			const list = await contribRes.json();
			if (Array.isArray(list) && list.length > 0) {
				const mapped = list
					.filter((c) => c && typeof c.login === 'string' && c.type !== 'Bot')
					.map((c) => ({
						login: c.login as string,
						avatarUrl: (c.avatar_url as string) || `https://github.com/${c.login}.png`,
						htmlUrl: (c.html_url as string) || `https://github.com/${c.login}`,
						contributions: typeof c.contributions === 'number' ? c.contributions : 1,
					}));
				if (mapped.length > 0) {
					contributors = mapped;
				}
			}
		}
	} catch {
		// Graceful build-time fallback when offline or rate-limited
	}

	return {
		stars,
		forks,
		openIssues,
		downloads,
		contributors,
	};
}
