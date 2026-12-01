import { useEffect, useState } from "react";
import Markdown from "react-markdown";
import { pageInfo, posts, site, type Post } from "./blog";
import "./App.css";

function DateStamp({ date }: { date: string }) {
  return <time dateTime={date}>{date.replace(/-/g, ".")}</time>;
}

function Header({ section }: { section: string }) {
  const links = [["/", "首页"], ["/archive/", "文章归档"], ["/about/", "关于"]];
  return <header className="topbar"><div className="shell topbar-inner">
    <a className="brand" href="/"><img src="/book.svg" width="38" height="38" alt="" />{site.name}</a>
    <nav aria-label="主导航">{links.map(([href, label]) =>
      <a key={href} href={href} aria-current={section === href ? "page" : undefined}>{label}</a>
    )}</nav>
  </div></header>;
}

function PostRow({ post }: { post: Post }) {
  return <article className="post-preview">
    <div className="row-meta"><DateStamp date={post.date} /><span>{post.category}</span></div>
    <div><h3><a href={post.url}>{post.title}</a></h3><p>{post.summary}</p></div>
  </article>;
}

function Home() {
  const [featured, ...older] = posts;
  if (!featured) return <section className="shell inner-page"><h1>{site.name}</h1><p>第一篇手记正在准备中。</p></section>;
  return <div className="shell">
    <section className="masthead" aria-label="最新文章">
      <div className="feature-copy">
        <div className="feature-meta"><span>{featured.category}</span><DateStamp date={featured.date} /></div>
        <h1><a href={featured.url}>{featured.title}</a></h1>
        <p>{featured.summary}</p>
        <a className="read-button" href={featured.url}>阅读全文</a>
      </div>
      <img className="cover" src="/desk.jpg" alt="" fetchPriority="high" width="1400" height="934" />
    </section>
    {older.length > 0 && <section className="recent" aria-labelledby="recent-heading">
      <div className="section-heading"><h2 id="recent-heading">往期手记</h2><a className="text-link" href="/archive/">全部归档</a></div>
      {older.slice(0, 5).map(post => <PostRow key={post.url} post={post} />)}
    </section>}
  </div>;
}

function Archive() {
  const [selected, setSelected] = useState<string | null>(null);
  const categories = [...new Set(posts.map(post => post.category))];
  const visible = posts.filter(post => selected === null || post.category === selected);
  const years = [...new Set(visible.map(post => post.date.slice(0, 4)))];
  return <section className="inner-page shell">
    <header className="page-heading"><h1>文章归档</h1><p>共 {posts.length} 篇手记，按发表日期排列。</p></header>
    {categories.length > 0 && <div className="filters" role="group" aria-label="按文章分类筛选">
      {[null, ...categories].map(item => <button key={item ?? ""} type="button" aria-pressed={selected === item}
        onClick={() => setSelected(item)}>{item ?? "全部"}</button>)}
    </div>}
    <div aria-live="polite">{years.map(year => <section className="year-group" key={year}>
      <h2>{year} 年</h2>
      {visible.filter(post => post.date.startsWith(year)).map(post => <PostRow key={post.url} post={post} />)}
    </section>)}</div>
  </section>;
}

function ReadPost({ post }: { post: Post }) {
  return <article className="reading inner-page">
    <header className="article-head"><div className="ink-meta"><span>{post.category}</span><DateStamp date={post.date} /></div>
      <h1>{post.title}</h1><p className="lede">{post.summary}</p>
    </header>
    <div className="prose"><Markdown>{post.body}</Markdown></div>
    <div className="endnote"><a href="/archive/" className="text-link">返回文章归档</a></div>
  </article>;
}

function About() {
  return <article className="inner-page reading"><header className="page-heading"><h1>关于{site.name}</h1></header>
    <div className="prose">{site.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    <div className="endnote"><a className="text-link" href="/archive/">浏览文章归档</a></div>
  </article>;
}

export default function App({ path }: { path: string }) {
  const { url, post, documentTitle, description } = pageInfo(path);
  useEffect(() => {
    document.title = documentTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [documentTitle, description]);

  let page;
  if (post) page = <ReadPost post={post} />;
  else if (url === "/") page = <Home />;
  else if (url === "/archive/") page = <Archive />;
  else if (url === "/about/") page = <About />;
  else page = <section className="inner-page reading"><h1>找不到这一页</h1><a className="text-link" href="/archive/">去文章归档看看</a></section>;

  return <><a className="skip" href="#content">跳到正文</a><Header section={url} />
    <main id="content">{page}</main>
    <footer className="site-footer"><div className="shell footer-inner"><span>{site.name}</span>
      <a href="https://github.com/StartBootstrap/startbootstrap-clean-blog">主题源自 Clean Blog</a>
    </div></footer></>;
}
