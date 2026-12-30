# Openwrt-actions

## PR HERE
有新插件则 PR 插件源码到这里： https://github.com/istoreos/istoreos-app-hub/tree/main/apps
我会一并帮大家打包为 IPK/APK 并一并提交 meta，提交插件更简单些。

其他问题到论坛：https://www.koolcenter.com

## 使用步骤
1. 选择actions标签，选择Build IPKs![image](https://user-images.githubusercontent.com/1214708/153843131-615197e2-4ff4-4c0b-b30a-372e1c513158.png)

2. 点击run workflow，输入要编译的插件名称，空格隔开，或者填“all”用来编译所有插件，然后开始编译![image](https://user-images.githubusercontent.com/1214708/153843217-0591a7e6-4758-461e-8b2b-9bb830b87fb2.png)

3. 等待编译完成，点击任务进入详情页
4. 在详情页下载插件压缩包![image](https://user-images.githubusercontent.com/1214708/153843272-81843b45-6dc8-4945-871f-a9a467f63c33.png)

## 在子分支中构建

子分支可以复用 **Build IPKs**（`.github/workflows/main.yml`）。将分支推送到 GitHub 后，在 **Run workflow → Branch** 选择该分支，填写 `applications` 和 `target` 即可构建该分支的代码。例如选择 `qs-1218`，或以后从它创建的新分支。

也可以通过 GitHub CLI 指定分支：

```sh
gh workflow run main.yml --repo linkease/openwrt-app-actions --ref qs-1218 \
  -f applications='luci-app-ddnsto' -f target=x64
```

分支所用的自定义 feed 配置按以下规则选择：

| 分支 | 配置 |
| --- | --- |
| `main` | 始终使用 `feeds.conf` |
| `qs-1218` | 存在 `feeds/qs-1218.conf` 时使用它，否则使用 `feeds.conf` |
| `third` | 使用 `feeds/third.conf`，第三方测试说明见 [third-party/README.md](third-party/README.md) |
| 其他子分支 | 存在 `feeds/<完整分支名>.conf` 时使用它，否则使用 `feeds.conf` |

需要分支独立的依赖源时，新增对应的配置文件，保留所需的默认 feed，再添加或修改仓库地址、源码分支或固定提交。例如 `feature/demo` 对应 `feeds/feature/demo.conf`。新建分支不会自动使用父分支专属的 feed 文件；需要复用时，复制为新分支对应的文件名。

分支配置是对默认 `feeds.conf` 的完整替换。每行填写一条有效 feed，不放注释或空行，以兼容 `applications=all` 的遍历逻辑。本地 `applications/` 和 SDK 自带的 base / packages / LuCI feed 仍会加载，SDK feed 保留原有分支和提交。

测试分支建议显式填写包名和架构；`applications=all` 会选择本地应用和所有自定义 feed 的包，`target=all` 会构建四种架构。产物在该次任务的 Artifacts 中下载。

如需调整构建步骤，可以在子分支修改已有的 `main.yml`。如需新增独立的手动 workflow，默认分支也必须存在对应的 `workflow_dispatch` 文件，才能提供手动触发入口，详见 [GitHub 手动运行 workflow 说明](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)。

## ForkApp

1. ./forkapp forkapp -from ../applications/luci-app-plex -to ../applications/luci-app-demo
2. ./forkapp upload -ip 192.168.100.1 -pwd "password" -from ../applications/luci-app-demo -to /root/
3. ./forkapp upload -ip 192.168.100.1 -pwd "password" -from ../applications/luci-app-demo -to /root/ -script ../tools/simple-install.sh -install
