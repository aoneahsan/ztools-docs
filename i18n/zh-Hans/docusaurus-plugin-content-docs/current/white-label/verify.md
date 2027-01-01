---
title: "核验许可"
description: "如何通过密钥或运行的域名核验 ZTools 白标许可，公开许可文件包含什么，以及为什么单凭证书不能作为证明。"
sidebar_label: "核验许可"
sidebar_position: 4
topics: [white-label, verification]
last_update:
  date: 2026-11-13
  author: The ZTools team
---

# 核验许可

任何人都可以在[验证页面](https://ztools.zaions.com/verify-license)上核验 ZTools 许可。验证由我们的许可服务进行，会在你查询时读取其记录。

## 按密钥 {#by-key}

粘贴证书上的密钥。它以 `ZTOOLS-WL-` 开头。结果只显示公开信息：被许可方、域名和平台，以及日期。绝不会显示邮箱、价格或私钥。

## 按域名 {#by-domain}

输入部署所在的域名。服务会读取部署在以下位置提供的文件：

```text
https://<domain>/.well-known/ztools-white-label-license.json
```

然后核验其中所列的密钥。文件内容如下：

```json
{
  "$schema": "ztools-white-label-license",
  "product": "ZTools",
  "publicKey": "ZTOOLS-WL-…",
  "client": "Client name",
  "domain": "tools.example.com",
  "verifyUrl": "https://ztools.zaions.com/verify-license?key=ZTOOLS-WL-…",
  "issuedAt": "2026-11-13"
}
```

证书 PDF 就在旁边，位于 `/.well-known/ztools-white-label-license.pdf`。这两个文件由我们在部署时添加，买方无需操作。

## 各种结果的含义 {#what-the-answers-mean}

| 结果 | 含义 |
|---|---|
| 有效 | 密钥由我们签发，许可有效。 |
| 设置中 | 已付款，部署尚未上线。 |
| 已撤销 | 许可的使用违反了其条款，或用在了未涵盖的域名上。 |
| 域名不符 | 此域名上的文件所指的许可属于另一个域名。 |
| 没有文件 | 此域名没有提供 ZTools 许可文件。 |
| 没有响应 | 无法访问此域名。请改用密钥核验。 |

证书 PDF 本身只是一份记录，实时核验才是证明。
