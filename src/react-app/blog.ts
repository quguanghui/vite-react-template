export const site = {
  name: "纸间手记",
  description: "一本关于日常观察、阅读和建站的个人手记。",
  origin: "https://la.quguanghui.top",
  about: [
    "这里收着三种笔记：生活里舍不得忘的小事，读完一本书还想追问的问题，以及搭起这个网站时一点点弄懂的知识。",
    "首页展示最近的更新。翻开文章归档，也可以按分类慢慢读。",
  ],
};

export type Post = {
  title: string;
  summary: string;
  body: string;
  category: string;
  date: string;
  url: string;
};

const sources = import.meta.glob<string>("../posts/*/*.md", {
  eager: true, import: "default", query: "?raw",
});

function readPost(path: string, source: string): Post {
  const file = /^\.\.\/posts\/([^/]+)\/(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(path);
  const blocks = source.trim().replace(/\r\n?/g, "\n").split(/\n[ \t]*\n/);
  const heading = /^# (.+)$/.exec(blocks[0]);
  if (!file || !heading || blocks.length < 3) {
    throw new Error(`文章格式有误：${path}。请按 README 中的文件名、标题、摘要和正文格式填写。`);
  }
  const [, category, date, slug] = file;
  const parsed = new Date(date + "T00:00:00Z");
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    throw new Error(`文章日期无效：${path}`);
  }
  return {
    title: heading[1].trim(), summary: blocks[1].trim(), body: blocks.slice(2).join("\n\n"),
    date, category, url: `/posts/${slug}/`,
  };
}

export const posts = Object.entries(sources)
  .map(([path, source]) => readPost(path, source))
  .sort((a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url));

if (new Set(posts.map(post => post.url)).size !== posts.length) {
  throw new Error("两篇文章的网址重复了。请修改其中一个文件名的英文部分。");
}

export const pagePaths = ["/", "/archive/", "/about/", ...posts.map(post => post.url)];

export function pageInfo(path: string) {
  const url = path.replace(/\/+$/, "") + "/";
  const post = posts.find(item => item.url === url);
  let title = "页面未找到";
  if (post) title = post.title;
  else if (url === "/") title = site.name;
  else if (url === "/about/") title = "关于";
  else if (url === "/archive/") title = "文章归档";
  const documentTitle = url === "/" ? title : `${title} · ${site.name}`;
  return { url, post, documentTitle, description: post?.summary ?? site.description };
}
