# 一份能带走的图库

## 按关键词收集

需要比较同一个词下的多种画面时，可在仓库根目录用 Python 3.9 或以上版本生成中文选图页。把清单和已确认可用的本地图片放在一起。以下是格式示例，先换成实际文件、原作链接和署名。每个项目用独立的 collection 值，补图时保留原编号。

~~~json
{
  "collection": "reading-demo",
  "tasks": [{"name": "App", "hint": "阅读入口", "first": ["安静"]}],
  "words": [
    {"name": "安静", "en": "Quiet", "aliases": ["calm"], "hint": "看字与图的距离", "order": {"App": ["a1"]}}
  ],
  "items": [
    {
      "id": "a1", "task": "App", "language": "中文", "title": "示意条目",
      "style": "书籍装帧", "moods": ["安静"], "kind": "产品展示图",
      "credit": "示例作者", "file": "cover.jpg", "source": "https://example.org/work",
      "observation": "书名和风景分居两侧。", "reasons": {"安静": "两者之间的空白让人停下来。"}
    }
  ]
}
~~~

~~~sh
python3 scripts/collection.py /path/to/collection.json /path/to/picker.html
~~~

每个场景的 first 决定初始词，order 可以指定先看哪些作品。moods 允许多选，reasons 给同一图片在不同词下写独立观察。可用 also 放一张同项目对照图，imageSource 和 alsoSource 保存图片的 HTTPS 出处。首次打开后检查图片和出处，分别在两个词下标注同一张图，确认复制、打印和重新打开时内容正确。

选图页只查本地资料。遇到新词可以在作品库里跨场景挑选，也可以复制需求让 Agent 找新作品。选图后导出图片与原话，按用户的需要决定是否继续。

## 直接看一组图

少量参考图可以直接放在对话里，标出编号和出处。想让人自由浏览时，可以用附带的离线图库，放大、选图、写感受、打印成情绪板或复制给下一位创作者。

在可使用的图片旁边保存 UTF-8 编码的 `board.json`。继续加图时保留原有编号。标题、需求、图注和署名可以直接填中文，也可以填英文在前、中文在后的双语数组。

```json
{
  "title": "你想到的夏天是什么样？",
  "brief": "我想拍一条关于夏天的短片。",
  "images": [
    {
      "id": "01",
      "file": "boat.jpg",
      "caption": "在河上待一下午",
      "credit": "马奈，《划船》，1874 · 大都会艺术博物馆",
      "source": "https://www.metmuseum.org/art/collection/search/436947"
    }
  ]
}
```

使用 Python 3.9 或更高版本。在安装包目录下运行以下命令。从 GitHub 克隆时，中英文共用仓库根目录的脚本。中英文发行压缩包都单独附有脚本。

```sh
python3 scripts/gallery.py /path/to/board.json /path/to/selection.html
```

脚本接受清单所在目录及子目录下的 JPEG、PNG、WebP 和公开 HTTPS 出处。网页内嵌完整原图，可能包含位置等元数据。分享前核查作品、元数据、链接、署名和授权。私人内容留在本地。交付前实际检查图片、放大、出处和导出。

**收到选图后**，沿着用户批注继续。网页仅在当前浏览器允许时保存选择，不会自动发送给 Agent。看不到选择时请对方复制反馈或提供 PDF。没有写理由的地方保持开放。可以提出自己的理解，让对方修正。交给下一位创作者时，保留原图和原话，几句就够了。比如「喜欢 01 里大家都不着急的感觉，还有 04 的暖光。剩下的你来发挥。」

需要复用时，在「我的情绪板」内选择 UI、PPT 或装修，核对项目需求后点击「复制给 AI」，把选图记录和规范请求发给 Agent。静态网页不调用模型。按[设计规范指南](style-guide.md)整理，下载的案例仅用于示范。
