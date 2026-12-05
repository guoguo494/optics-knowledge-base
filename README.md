# 光学加工资料库

用于光学工程师、工艺员和质量人员培训与现场速查的静态网站。可按平面、球面、非球面数控和球面预形非球面四条路线查工序，通过“路线 × 工段”总览矩阵与 16 张工段卡核对检验目的、测量基准和转序条件；检测区提供 8 项常见误判与交接核对条目及元件检测选型表。原理图可点开放大。

检测区还提供双面窗口片交接案例，包含测点图、环磨交接与抛后终检记录，以及平行度超差时的复测过程。可从平面元件路线或对应工段卡进入。

案例中的工件、图样与量值为教学示例。实际材料、工序组合、设备能力、加工参数、公差、检测频次与放行规则，需结合相应受控技术文件确认。

## 本地打开

保留目录结构，双击 `index.html` 即可查阅。浏览器离线缓存需要 HTTP(S) 服务环境。在已安装 Python 3 的电脑上，可在项目文件夹打开终端并运行以下命令。

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1
```

如使用 `python` 启动 Python 3，可把 `py -3` 换成 `python`。随后打开 [本地预览](http://localhost:8000/)。iPhone 需访问手机可达的 HTTPS 地址以使用 Service Worker 离线缓存。

## 部署

将本文件夹内容完整上传至 HTTPS 静态站点，无需安装前端依赖或执行构建。网页、脚本、图标使用相对路径，可部署到站点子目录。

使用 GitHub Pages 时，将文件放在仓库根目录。在 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**，选择对应分支和 **/(root)**，保存后访问 Pages 提供的网址。选择发布方式时确认站点的实际访问范围。[GitHub 官方发布说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### 线上地址与同步

站点发布地址为 [https://guoguo494.github.io/optics-knowledge-base/](https://guoguo494.github.io/optics-knowledge-base/)，发布源为 `main` 分支的仓库根目录。本地修改提交并推送到 `origin/main` 后，GitHub Pages 会自动重新发布，通常几分钟内生效。更新静态文件时按下文同步调整 `sw.js` 的缓存版本和文件清单，推送前运行 `check.ps1` 自检。

## iPhone 添加到主屏幕

1. 使用 Safari 打开部署后的 HTTPS 地址。
2. 打开共享菜单，选择“添加到主屏幕”。部分布局需要先打开页面菜单。
3. 若显示“作为网页 App 打开”开关，将其打开后点“添加”。
4. 从主屏幕图标联网打开一次，等页面显示离线就绪后，再断网重新打开验证。

[Apple 官方操作说明](https://support.apple.com/zh-cn/guide/iphone/iphea86e5236/27/ios/27)

## 文件与更新

- `index.html`、`style.css`、`script.js` 提供页面、交互和响应式布局。
- `data-routes.js` 存放产品路线及分支，`data-stages.js` 存放总览和工段交接条件，`data-reference.js` 存放共用原理、检测方法、交接核对条目、设备、异常和来源。条目的固定 ID 支持直接跳转。
- `icons/brand.svg` 是页头和浏览器图标使用的标识。180、192、512 像素的 PNG 图标用于手机主屏幕、已安装的网页应用及浏览器回退。网页应用的图标与启动位置由 `manifest.json` 设置。
- `sw.js` 安装时缓存页面、资料、样式、脚本、图标及全部配图。目录与搜索可离线使用，外部资料需联网。浏览器清除数据或回收存储后，重新联网打开可恢复缓存。
- 当前离线缓存版本为 `v23`。更新静态文件时同步调整 `sw.js` 的缓存版本和文件清单。新版下载完成后可点击页面的“更新”按钮。
- `assets/diagrams/` 存放原理、测量与设备示意图。磁流变条目包含共用核对流程、手动对刀与测头巡边设备的操作对照，以及手动对刀设备的六轴配置、A/B 轴偏置参数和 Z 向零点示意图，可从「精修」工段和「设备与仪器」查阅。
- 可运行 `powershell -ExecutionPolicy Bypass -File .\check.ps1` 自检内部锚点、图片文件与 `sw.js` 缓存清单是否一致。
