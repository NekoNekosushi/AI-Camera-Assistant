[README.md](https://github.com/user-attachments/files/36577512/README.md)
# AI Camera Assistant

**v0.1.2 · Beta**  ·  Chrome / Microsoft Edge  ·  Manifest V3  ·  [English](#english)

用电脑摄像头拍下实物，框选需要识别的部分，再把照片附加到指定的 ChatGPT 对话。适合拍摄产品标签、纸质笔记或设备铭牌。无需 API 密钥，无需单独部署服务器。

> **测试版提示**　自动附加依赖 ChatGPT 网页结构，目前只通过了模拟测试。发送前请检查输入框中的缩略图。若没有出现，点击「复制图片」，回到输入框按 Ctrl+V。

## 安装

1. 在仓库首页选择 **Code → Download ZIP**，解压到准备长期保留的目录。
2. Chrome 打开 `chrome://extensions/`，Edge 打开 `edge://extensions/`。
3. 开启「开发者模式」，点击「加载已解压的扩展程序」，选择直接包含 `manifest.json` 的文件夹。
4. 允许扩展访问 `https://chatgpt.com/`，刷新已打开的 ChatGPT 页面。

更新时用新版文件覆盖原目录，在扩展管理页点击重新加载，再刷新 ChatGPT。

## 第一次拍照

1. 打开目标对话，按 **Alt+C** 或点击浏览器工具栏中的扩展图标。部分页面也会在输入框旁显示「拍照」。
2. 核对相机窗口顶部的对话名称。点击「开启摄像头」并授权，可在下拉菜单中切换镜头。
3. 点击「拍照」。摄像头随即关闭。拖动鼠标框选即可裁剪，也可旋转、还原或重拍。
4. 点击「附加到 ChatGPT」，确认照片出现在正确的对话后，输入问题并自行发送。

例如，拍摄充电宝的参数标签后，可以问「请读出型号和额定能量，标明哪些数字看不清。」

| 遇到的问题 | 处理方法 |
| --- | --- |
| 附加按钮是灰色的 | 确认目标网页已显示输入框，点击「重新连接」并选择对话。预览会保留。 |
| 切换对话后无法附加 | 重新选择目标对话。扩展会在上传前检查页面地址是否变化。 |
| 看不到缩略图 | 先查看目标输入框，避免重复添加。必要时复制图片再粘贴。 |
| 快捷键没有响应 | 使用工具栏图标，或在浏览器扩展快捷键设置中重新分配。 |

## 隐私与权限

- 相机只采集视频画面，不请求麦克风。照片在扩展窗口内存中处理，扩展不主动写入磁盘。
- 扩展使用 `scripting` 和 chatgpt.com 网站权限定位输入框、读取候选对话的标签页标题和地址，并向所选页面传递图片。
- **点击附加时，ChatGPT 可能在消息发送前就上传照片。** 请先裁掉个人信息。复制的照片可能保留在系统剪贴板历史中。
- 详见 [隐私说明](privacy.txt)。

## English

Capture a photo with your webcam, crop it to the details you need, and attach it to a selected ChatGPT conversation. The extension has a Chinese interface and requires no API key or separate server.

### Install and use

1. Select **Code → Download ZIP** and extract the archive to a permanent folder.
2. Open `chrome://extensions/` or `edge://extensions/`. Enable **Developer mode**, click **Load unpacked**, and select the folder containing `manifest.json`.
3. Allow access to chatgpt.com and refresh your conversation. Press **Alt+C** or click the extension icon.
4. Check the target conversation. Click **开启摄像头** (Start camera), grant camera access, then click **拍照** (Capture). Drag to crop or use **旋转** (Rotate) and **还原** (Reset).
5. Choose **附加到 ChatGPT** (Attach) and verify the thumbnail before sending. If the button is disabled, click **重新连接** (Reconnect) and select the conversation again.

**Beta limitation** — Direct attachment depends on the ChatGPT page layout and has only been tested with mocks. If no thumbnail appears, choose **复制图片** (Copy image) and paste it into the message box.

**Privacy** — The extension processes photos in memory and requests no microphone access. It uses the scripting permission on chatgpt.com to identify the target tab and composer. Attaching a photo may upload it to ChatGPT before you send your message. Copied images may remain in clipboard history.

## 更新记录 / Changelog

| Version | Changes |
| --- | --- |
| 0.1.2 | 选择目标对话、重新连接、页面地址检查 / Conversation picker, reconnection and URL checks |
| 0.1.1 | 文件上传、模拟拖放与附件检测 / File input, simulated drop and attachment detection |
| 0.1.0 | 拍照、裁剪、旋转与复制 / Capture, crop, rotate and copy |

## 开发计划 / Roadmap

- [ ] 在 Chrome 和 Edge 上实测直接附加 / Verify direct attachment in Chrome and Edge
- [ ] 增加英文界面 / Add English controls
- [ ] 支持多张照片预览 / Preview multiple photos

欢迎在 Issues 中附上浏览器版本、扩展版本及复现步骤。请先遮盖照片和对话标题中的个人信息。

Independent community project. Not affiliated with or endorsed by OpenAI.
