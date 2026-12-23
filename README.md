# 🌍 全球态势地球

一个可拖动、缩放的 3D 地球网页，叠加真实公开数据。无构建步骤，静态站点 + Vercel serverless 代理函数，可直接部署到 Vercel。

## 功能

- **3D 地球**：拖动旋转、滚轮/双指缩放、＋/－按钮缩放，陆地轮廓 + 经纬网，初始对准中国。
- **卫星**：CelesTrak 空间站组 + 肉眼可见卫星组轨道根数，用 satellite.js 实时推算位置（每 2 秒更新），中国空间站（CSS/天宫）与国际空间站（ISS）有中文标注；支持按名称/NORAD 编号搜索并飞到该卫星。
- **地震**：USGS 近 24 小时 4.5 级以上地震，圆圈大小随震级，点击看震级、地点、深度、北京时间与 USGS 链接。
- **野火 / 火山 / 风暴**：NASA EONET 当前开放事件，点击看详情与原文链接。
- **危情国家**：GDACS 当前（iscurrent）橙色/红色警报，⚠️ 标记 + 中文国名，点击看受影响国家与 GDACS 报告。
- **国名标签**：约 70 个国家中文名，只标正面半球，自动避让重叠，可开关。
- **图层开关**：卫星 / 地震 / 野火·火山·风暴 / 危情国家 / 国名，全部可单独开关。
- 页面顶部显示北京时间更新时间与各图层数量；数据每 15 分钟自动刷新，也可点 ↻ 手动刷新。
- 手机宽度优化：大字号、触摸拖动与双指缩放。

## 数据来源（全部为公开接口，无需密钥）

| 数据 | 来源 | 接口 |
| --- | --- | --- |
| 卫星轨道 | [CelesTrak](https://celestrak.org) | `gp.php?GROUP=stations/visual&FORMAT=tle` |
| 地震 | [USGS](https://earthquake.usgs.gov) | `4.5_day.geojson` |
| 野火/火山/风暴 | [NASA EONET](https://eonet.gsfc.nasa.gov) | `api/v3/events?status=open` |
| 危情国家 | [GDACS](https://www.gdacs.org) | `geteventlist/SEARCH?alertlevel=orange;red`，前端只显示 `iscurrent=true` |
| 陆地轮廓 | world.geo.json（jsDelivr CDN） | `countries.geo.json` |
| 轨道推算库 | satellite.js（jsDelivr CDN） | — |

前端优先请求同站 `/api/*` 代理（见 `api/` 目录，Vercel serverless 函数，只代理上面四个固定公开接口，并带 10 分钟边缘缓存）；代理不可用时（如本地直接打开）自动直连公开接口。

## 本地运行

任意静态服务器即可，例如：

```bash
cd global-situation-earth
python3 -m http.server 8000
# 打开 http://localhost:8000
```

本地没有 `/api` 代理时前端会自动直连公开接口，功能不受影响。
想连代理一起测，可用 Vercel CLI：`npx vercel dev`。

## 部署到 Vercel

1. 把本目录推到 GitHub 仓库。
2. 打开 [vercel.com](https://vercel.com)，用 GitHub 账号登录。
3. **Add New → Project**，导入该仓库。
4. Framework Preset 选 **Other**，Root Directory 保持仓库根目录，Build Command 与 Output Directory 留空（无构建步骤）。
5. 点 **Deploy**，完成后 Vercel 会给出 `https://<项目名>.vercel.app` 地址；`api/` 下的函数会自动部署为 `/api/earthquakes`、`/api/eonet`、`/api/gdacs`、`/api/satellites`。

之后每次往 GitHub 仓库推送，Vercel 会自动重新部署。

## 文件结构

```
index.html          单页应用（地球渲染、图层、搜索、详情）
api/_proxy.js       代理共用逻辑（非路由）
api/earthquakes.js  USGS 地震代理
api/eonet.js        NASA EONET 代理
api/gdacs.js        GDACS 危情代理
api/satellites.js   CelesTrak 卫星轨道代理（group 参数白名单：stations / visual）
package.json        声明 ES module，供 api 函数使用
```

## 说明

- 卫星高度在地球上做了夸张显示（按真实比例低轨卫星几乎贴着地面），位置与速度为轨道根数推算值。
- GDACS 只显示当前生效的橙/红警报；没有当前警报时该图层为空，属正常现象。
- 本仓库不包含任何密钥、令牌或个人数据。
