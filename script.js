const FORM_URL = "https://v.wjx.cn/vm/tjm55lA.aspx";

const formLink = document.querySelector("#formLink");
const copyButton = document.querySelector("#copyLink");
const status = document.querySelector("#formStatus");

formLink.href = FORM_URL;

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(FORM_URL);
    status.textContent = "报名链接已复制，可以粘贴分享给朋友。";
  } catch {
    status.textContent = "复制失败，可以手动打开报名问卷链接。";
  }
});
