# 有间补习社招募页

这是一个纯静态 H5 招募页面，可以直接部署到 Vercel、Cloudflare Pages、Netlify 或 GitHub Pages。

## 修改报名链接

打开 `script.js`，把：

```js
const FORM_URL = "https://example.com/replace-with-your-form";
```

替换成真实问卷地址。

如果已经有真实二维码，把 `assets/qr-placeholder.svg` 替换为真实二维码图片，并在 `index.html` 中修改图片文件名即可。

## 部署到 Vercel

1. 登录 Vercel。
2. 新建 Project。
3. 上传或连接这个文件夹。
4. Framework Preset 选择 `Other`。
5. Build Command 留空。
6. Output Directory 留空或填 `.`。
7. Deploy。

页面是纯静态资源，100 人同时访问没有压力。
