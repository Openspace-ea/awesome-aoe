# Awesome AOE

精选的 AOE（ADS Orbital Elements）卫星轨道数据资源列表，面向中文社区，汇总官方入口、本组织项目、数据源、学习资料、开发库与可视化工具。

AOE 由[太空地图（SpaceMapper）](https://spacemapper.cn)提供，接口按 `payload`（卫星载荷）、`debris`（碎片）、`rocketBody`（火箭残骸）三类编目返回轨道数据。本列表与 [AOE Beginner](https://github.com/Openspace-ea/AOE-Beginner) 教学项目配套维护。

欢迎通过 [Issue](https://github.com/Openspace-ea/awesome-aoe/issues/new/choose) 或 Pull Request 推荐新资源，提交前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 目录

- [官方资源](#官方资源)
- [本组织项目](#本组织项目)
- [数据与镜像](#数据与镜像)
- [学习与教程](#学习与教程)
- [开发库与 SDK](#开发库与-sdk)
- [可视化与工具](#可视化与工具)
- [社区与贡献](#社区与贡献)

## 官方资源

- [太空地图（SpaceMapper）](https://spacemapper.cn) - AOE 数据提供方官网，账号注册、API Key 申请与个人中心入口。（官方）
- [AOE 列表接口](https://spacemapper.cn/cgi/orbital/aoe/list) - AOE 轨道数据列表端点；需 `Authorization: Bearer <Token>`，默认 `channel=KY`、`format=json`，支持 `catId` 按 NORAD 编号查询单个目标。（官方）

## 本组织项目

- [AOE Beginner 教学站](https://openspace-ea.com/aoe-beginner/) - 面向零基础用户的动手教程：申请 API Key、配置拉取、表格读字段、Three.js 3D 看卫星与闭环轨道。（本组织）
- [AOE Beginner 源码](https://github.com/Openspace-ea/AOE-Beginner) - 教学应用与 AOE SDK 的 monorepo；包含内置示例快照（约 2.5 万条）和完整的字段词典。（本组织）
- [AOE 文档站](https://openspace-ea.com/aoe-docs/) - AOE 字段与格式参考手册：19 个字段词典、JSON / TLE / OMM 字段映射、ECI / ECEF 转换速查、OpenAPI 3.1 规范与 Postman 集合。（本组织）
- [AOE 字段词典](https://github.com/Openspace-ea/AOE-Beginner/blob/main/aoe-sdk/docs/FIELDS.md) - 19 个 AOE 字段的中文含义、单位、原始字段名与解读要点。（本组织）
- [AOE SDK（TypeScript）](https://github.com/Openspace-ea/AOE-Beginner/tree/main/aoe-sdk/typescript) - npm 包 `@openspace-ea/aoe-sdk`，零运行时依赖，支持拉取、归一化、轨道换算与 OMM 输出。（本组织）
- [AOE SDK（Python）](https://github.com/Openspace-ea/AOE-Beginner/tree/main/aoe-sdk/python) - PyPI 包 `aoe-sdk`，仅依赖标准库，接口与 TypeScript 版保持一致。（本组织）
- [AOE Beginner 讨论区](https://github.com/Openspace-ea/AOE-Beginner/issues) - 教学项目与 SDK 的问题反馈、使用交流入口。（本组织）

## 数据与镜像

- [AOE 每日快照](https://github.com/Openspace-ea/AOE-Beginner/releases) - 通过 GitHub Actions 每天自动归档的全量 AOE 快照（`aoe-snapshot-YYYY-MM-DD.json.gz`），标签为 `snapshot-YYYY-MM-DD`，适合离线学习与复现分析。（本组织）
- [AOE 内置示例快照](https://github.com/Openspace-ea/AOE-Beginner/blob/main/public/data/aoeSnapshot.json) - 教学站内置的历史 AOE 快照（约 2.5 万条），可直接下载用于离线练习与字段学习。（本组织）
- [CelesTrak](https://celestrak.org/) - 公开的 TLE 轨道根数数据源与轨道基础科普专栏，可用于与 AOE 数据交叉对照。（第三方）
- [Space-Track](https://www.space-track.org/) - 北美防空司令部（NORAD）编目数据官方分发站点，提供 TLE、SATCAT 等数据（需注册账号）。（第三方）
- [ESA DISCOSweb](https://discosweb.esoc.esa.int/) - 欧洲空间局空间物体数据库，提供卫星、碎片、火箭残骸的物理与轨道信息。（第三方）

## 学习与教程

- [CelesTrak Columns](https://celestrak.org/columns/) - 关于两行根数（TLE）、SGP4 传播与轨道坐标系的系列科普文章。（第三方）
- [NASA Orbital Debris Program Office](https://orbitaldebris.jsc.nasa.gov/) - NASA 轨道碎片项目办公室：空间碎片基础知识、统计与研究资料。（第三方）
- [ESA Space Debris](https://www.esa.int/Space_Safety/Space_Debris) - 欧洲空间局空间碎片专题：碎片环境、监测与减缓措施科普。（第三方）
- [IADC（机构间空间碎片协调委员会）](https://www.iadc-home.org/) - 空间碎片协调、减缓指南与研究成果的国际合作组织官网。（第三方）
- [Space-Track Documentation](https://www.space-track.org/documentation) - 官方接口与数据字段文档、TLE/SATCAT 使用说明与常见问题。（第三方）

## 开发库与 SDK

- [satellite.js](https://github.com/shashwatak/satellite-js) - JavaScript / TypeScript 的 SGP4 轨道传播与 ECI/ECEF/经纬度坐标转换库，教学站 3D 页面使用。（第三方）
- [python-sgp4](https://github.com/brandon-rhodes/python-sgp4) - Python 实现的 SGP4/SDP4 传播库，支持 TLE 与 OMM 输入。（第三方）
- [Skyfield](https://rhodesmill.org/skyfield/) - Python 高精度天文计算库，可用于卫星位置、过境与可见性计算。（第三方）
- [Astropy](https://www.astropy.org/) - Python 天文学核心库，提供时间、坐标与单位换算工具。（第三方）
- [Orekit](https://www.orekit.org/) - Java 航天动力学库，支持轨道传播、轨迹与坐标系转换。（第三方）
- [Three.js](https://threejs.org/) - WebGL 3D 渲染库，教学站用其渲染地球、卫星模型与闭环轨道。（第三方）
- [CesiumJS](https://cesium.com/platform/cesiumjs/) - 开源三维地球与地理空间可视化引擎，适合构建大规模轨道场景。（第三方）

## 可视化与工具

- [NASA Eyes](https://eyes.nasa.gov/) - NASA 互动式太阳系与地球轨道可视化工具，适合直观感受卫星与行星轨道。（第三方）
- [Heavens-Above](https://heavens-above.com/) - 卫星过境预报与观测工具，可按观测地点查询可见卫星与亮度。（第三方）
- [N2YO](https://www.n2yo.com/) - 卫星实时跟踪、过境预报与地面轨迹查询网站。（第三方）
- [Stuff in Space](https://stuffin.space/) - 近地轨道物体（卫星、碎片、火箭残骸）的交互式 3D 可视化。（第三方）
- [Gpredict](https://gpredict.oz9aec.net/) - 开源卫星跟踪与过境预报软件，支持实时位置、地面轨迹和观测计划。（第三方）

## 社区与贡献

- [贡献指南](CONTRIBUTING.md) - 收录标准、条目格式与 Pull Request 审核清单。
- [提交新资源](https://github.com/Openspace-ea/awesome-aoe/issues/new/choose) - 通过 Issue 表单推荐项目、教程或工具。
- [行为准则](CODE_OF_CONDUCT.md) - 参与本社区讨论与贡献时请遵守。
- [AOE Beginner Issues](https://github.com/Openspace-ea/AOE-Beginner/issues) - 教学站与 SDK 的问题反馈。

## 说明

- 标注“本组织”的条目由 Openspace-ea 维护；标注“官方”的条目来自太空地图；其余为第三方资源，收录不代表背书，请自行确认其许可证与数据使用条款。
- AOE 数据接口需要 API Key 才能访问；请勿在公开仓库、截图或 Issue 中泄露你的 Token。
- 本列表欢迎中文与英文资源，但条目说明统一使用中文，保持简洁、可读。

## 许可证

本列表内容采用 [MIT License](LICENSE) 发布。
