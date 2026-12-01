# 纸间手记

适用于 Cloudflare Workers 的中文个人博客，沿用原项目的 React、Vite 和 Hono。首页展示最新文章，归档可按分类筛选，每篇文章都有独立网址。构建时会生成包含正文的 HTML。

## 在电脑上预览

安装 Node.js 24 LTS，在本目录打开 PowerShell，运行：

```powershell
npm.cmd ci
npm.cmd run dev
```

打开终端显示的本地网址。编辑后浏览器会更新，按 Ctrl+C 结束预览。

## 写一篇文章

1. 在 `src/posts` 下打开一个分类文件夹，例如 `生活随笔`。也可以新建分类文件夹。
2. 复制一篇示例，并将文件命名为 `2026-12-02-my-first-note.md`。前半段是发表日期，后半段是全站唯一的英文短名，只用小写字母、数字和短横线。
3. 第一行写标题，空一行写一段纯文字摘要，再空一行写 Markdown 正文。例如：

```markdown
# 我搭建博客的第一天

今天终于有了一个能自己写文章的网址。

## 今天学会了什么

在浏览器打开自己的域名，能看到刚刚写下的文字。

下一篇想记录更换封面的过程。
```

保存后，文章会出现在归档里，日期最新的一篇会登上首页。这个例子的地址是 `/posts/my-first-note/`。发布以后保留文件名的英文部分，可以保持原链接有效。写作中的草稿可以先放在 `src/posts` 之外。

图片放在 `public/images`，正文中写 `![图片说明](/images/photo.jpg)`。模板自带四篇示例文章，可在上线前替换。

## 个性化

- 在 `src/react-app/blog.ts` 的 `site` 中修改站名、描述、正式网址和关于页文字。
- 用自己的横幅照片替换 `public/desk.jpg`，保留文件名。
- 全站配色在 `src/react-app/index.css`，首页、正文和手机布局在 `src/react-app/App.css`。

## 重新部署到原来的 Worker

如果之前把 Cloudflare 连接到了 Git 仓库，沿用原来的生产分支，提交并推送修改。Cloudflare 的构建命令填 `npm run build`，部署命令填 `npx wrangler deploy`。这样会生成首页、归档、关于页和每篇文章的静态页面。

如果原先使用本地命令部署，先确认 `wrangler.json` 中的 `name` 与控制台中绑定域名的 Worker 一致，然后在本目录运行：

```powershell
npm.cmd run build
npx.cmd wrangler whoami
npm.cmd run deploy
```

如果尚未登录，先运行 `npx.cmd wrangler login`。沿用原 Worker 上的自定义域名绑定。部署后访问首页，并从归档点入一篇文章，刷新后仍应显示正文。

## 模板来源

首页封面、文章预览列表和详情页的编排改编自 Start Bootstrap 的 [Clean Blog](https://github.com/StartBootstrap/startbootstrap-clean-blog)。封面照片随原模板提供。上游 MIT 许可随网站发布，见 [Clean Blog 许可证](public/Clean-Blog-LICENSE.txt)。
