# 网安在线 · 哈工大考研复习资料

资料来自 [OrlosZiming（@mcxiaoxiao）](https://github.com/mcxiaoxiao) 维护的 [wangan.online](https://github.com/mcxiaoxiao/wangan.online)，经作者本人授权转载至 HITCS。感谢作者及原资料贡献者。

## 初试 · 837 网络与信息安全基础

先看 [历年考点分布（Excel）](./%E8%80%83%E7%82%B9%E5%88%86%E5%B8%83.xlsx)，再按科目查阅笔记。做题请返回 [2018–2026 年回忆卷索引](../)。历年考点仅供复习参考，考试范围以当年招生简章和大纲为准。

### 计算机网络

- [计算机网络部分前言](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/0.md)
- [Ping 分组网间探测 Traceroute 的作用及其原理](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/1.md)
- [链路层 停等 累积确认 选择重传 SW GBN SR](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/2.md)
- [TCP（传输控制协议）结构](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/3.md)
- [UDP（用户数据报协议）结构](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/4.md)
- [TCP 可靠传输 慢开始 网络超时 拥塞避免 冗余确认 重复确认 快重传 快恢复 的原理机制](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/5.md)
- [TCP 流量控制 接收窗口的原理](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/6.md)
- [TCP 三次握手与四次挥手](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/7.md)
- [Socket 编程与原始套接字](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/8.md)
- [IP（互联网协议）](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/9.md)
- [ARP（地址解析协议）地址含义 原理](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/10.md)
- [RIP（路由信息协议）距离向量算法 DV 算法 BF 方程](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/11.md)
- [OSPF（开放式最短路径优先）链路状态路由算法 LS 算法](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/12.md)
- [BGP（边界网关协议）路径向量路由算法](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/13.md)
- [P2P (Peer-to-Peer) BitTorrent BT 协议](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/14.md)
- [端到端原则](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/15.md)
- [子网划分 CIDR 子网掩码](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/16.md)
- [DNS（域名系统）递归查询/迭代查询](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/17.md)
- [常见服务 中英文对照 端口 层](./%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C/18.md)
### 信安基础

- [前言](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/0.md)
- [OSI TCP/IP 信息安全体系架构 ISO 7498-2 CIA PDRR PD2R](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/1.md)
- [容错与容灾的概念及主要技术方法](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/2.md)
- [古典替换密码：移位密码、凯撒密码、乘数密码、仿射密码、多表代替、维吉尼亚密码](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/3.md)
- [现代密码系统：对称密钥、公钥密码思想、密码体制、密码系统](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/4.md)
- [密码分析 攻击模型](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/5.md)
- [DES对称的数据加密标准的算法结构和特点 分组（块）/序列（流）加密模式](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/6.md)
- [DH Diffie-Hellman 对称密钥交换协议](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/7.md)
- [RSA 公钥密码 单向性 陷门性 单向陷门函数](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/8.md)
- [HASH 消息摘要 散列函数 单向性 无碰撞性](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/9.md)
- [身份认证 2FA OTP](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/10.md)
- [三种消息认证函数 MAC 消息认证码 消息编码 禁用/许用序列 MD5 SHA-1 SHA-256](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/11.md)
- [数字签名 定义 原理 应用过程](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/12.md)
- [Windows 网络认证 域登录 winlogon netlogon](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/13.md)
- [Windows 安全子系统 域访问控制 网络管理 活动目录 AD 组策略 GP 安全架构 访问控制模块 LSA SRM DACL ACE SACL](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/14.md)
- [公开密钥 挑战-应答 认证协议 Needham–Schroeder 单向、双向认证的公钥协议](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/15.md)
- [对称密钥 挑战-应答 认证协议](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/16.md)
- [对称密钥 Needham-Schroeder 第三方认证协议 重放攻击漏洞](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/17.md)
- [对称密钥 Kerberos 认证协议 单点失效问题](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/18.md)
- [PKI 公开密钥基础设施 CA 数字证书 原理和使用证书链 X.509](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/19.md)
- [访问控制策略 访问策略原则 DAC 自主访问控制 MAC 强制访问控制 RBAC 基于角色的访问控制](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/20.md)
- [传统病毒、蠕虫、木马的结构原理 隐藏技术 API 劫持 CIH 尼姆达 Nimda Redcode 端口复用 反弹端口](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/21.md)
- [FW 防火墙主要技术 体系结构 ACL 动态/静态包过滤 NAT VPN DMZ](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/22.md)
- [Linux Netfilter / Iptables 的工作原理 hook 钩子函数指针链](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/23.md)
- [IDS 入侵检测系统 入侵诱骗](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/24.md)
- [NIDS 基于网络 HIDS 基于主机 优缺点](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/25.md)
- [IDES CIDF 入侵检测系统模型 Snort 三维链表](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/26.md)
- [应用层防火墙能否完全取代入侵检测系统 IDS？](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/27.md)
- [IPSEC 网络层安全协议 体系结构 基本要件 建立安全关联 SA IKE Internet 密钥交换协议 SPI SAD SPD 抗重放攻击机制 HMAC](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/28.md)
- [IPSEC AH ESP 传输模式 隧道模式 完整性认证](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/29.md)
- [SSL 安全套接字层协议 传输层安全协议的四个协议](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/30.md)
- [HTTPS 建立 作用](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/31.md)
- [SET 安全电子交易协议 DS 双重签名 电子信封](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/32.md)
- [SET 与 SSL 比较](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/33.md)
- [CC 与 BS7799 的定义 GB17895-1999 国家信息安全标准体系 法律法规道德规范](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/34.md)
- [风险管理 风险评估 风险控制](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/35.md)
- [内容安全 数字版权](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/36.md)
- [DRM 结构原理](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/37.md)
- [数字水印的工作原理](./%E4%BF%A1%E5%AE%89%E5%9F%BA%E7%A1%80/38.md)
### 网安基础

- [前言](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/0.md)
- [网络各层协议的缺陷、脆弱性、攻击](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/1.md)
- [网络入侵 拒绝服务攻击 缓冲区溢出 电子邮件炸弹](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/2.md)
- [网卡的工作原理 DMA机制 Sniffer 包捕获机制](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/3.md)
- [网络数据包捕获机制 BPF 模型](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/4.md)
- [数据链路层编程接口 Libpcap winpcap 数据采集](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/5.md)
- [剧毒包拒绝服务攻击 Ping of Death 碎片攻击 Tear Drop Land 攻击 Chargen 循环攻击](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/6.md)
- [风暴型拒绝服务攻击 TCP SYN Flood HTTP CC IP 欺骗 Smurf](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/7.md)
- [重定向拒绝服务攻击（ARP欺骗 中间人攻击）原理与防范](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/8.md)
- [重定向拒绝服务攻击（DNS欺骗 监听式主机欺骗 DNS服务器污染 中间人攻击）](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/9.md)
- [反射型拒绝服务攻击（放大攻击 NTP DNS Chargen）](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/10.md)
- [直接型拒绝服务攻击（僵尸网络 DDoS）](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/11.md)
- [DHCP欺骗 DHCP流程](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/12.md)
- [网络监听的检测](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/13.md)
- [网络扫描 网络发现 端口扫描 主机发现](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/14.md)
- [WEB脆弱性 网站攻击技术](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/15.md)
- [WEB应用防火墙 WAF](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/16.md)
- [堆栈 BSS 注入攻击 ROP 攻击 溢出原理 防护](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/17.md)
- [分类算法 K-Means 密度聚类 DBSCAN 层次聚类 决策树 Native Bayes](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/18.md)
- [字符匹配算法：AC、WM、BM、KMP](./%E7%BD%91%E5%AE%89%E5%9F%BA%E7%A1%80/19.md)
## 复试 · 哈工大计算学部

[备考指南（上游）](https://github.com/mcxiaoxiao/wangan.online/blob/20003d2c859203c3e0b5ed5af9bbe64d8fa59c34/docs/复试/intro.md) · [离散数学原版资料](https://github.com/mcxiaoxiao/wangan.online/tree/a15aef11557c96c2527aa3765fce99ad313f388a/离散数学)

复试资料适用于计算学部相关考试，具体科目按报考年份和专业核对。回忆题可能不完整。面试示例中的个人经历来自原文。


### C语言

- [1.基础](./%E5%A4%8D%E8%AF%95/C%E8%AF%AD%E8%A8%80/1.%E5%9F%BA%E7%A1%80.md)
- [2.函数](./%E5%A4%8D%E8%AF%95/C%E8%AF%AD%E8%A8%80/2.%E5%87%BD%E6%95%B0.md)
- [3.数组和指针](./%E5%A4%8D%E8%AF%95/C%E8%AF%AD%E8%A8%80/3.%E6%95%B0%E7%BB%84%E5%92%8C%E6%8C%87%E9%92%88.md)
- [4.字符串](./%E5%A4%8D%E8%AF%95/C%E8%AF%AD%E8%A8%80/4.%E5%AD%97%E7%AC%A6%E4%B8%B2.md)
- [5.指针和数组的关系](./%E5%A4%8D%E8%AF%95/C%E8%AF%AD%E8%A8%80/5.%E6%8C%87%E9%92%88%E5%92%8C%E6%95%B0%E7%BB%84%E7%9A%84%E5%85%B3%E7%B3%BB.md)
- [6.struct & union](./%E5%A4%8D%E8%AF%95/C%E8%AF%AD%E8%A8%80/6.struct%20%26%20union.md)
- [7.哈工大复试改错题注意事项](./%E5%A4%8D%E8%AF%95/C%E8%AF%AD%E8%A8%80/7.%E5%93%88%E5%B7%A5%E5%A4%A7%E5%A4%8D%E8%AF%95%E6%94%B9%E9%94%99%E9%A2%98%E6%B3%A8%E6%84%8F%E4%BA%8B%E9%A1%B9.md)
- [哈工大SSE、计算学部复试真题精选C语言编程题与改错题](./%E5%A4%8D%E8%AF%95/C%E8%AF%AD%E8%A8%80/%E5%93%88%E5%B7%A5%E5%A4%A7SSE%E3%80%81%E8%AE%A1%E7%AE%97%E5%AD%A6%E9%83%A8%E5%A4%8D%E8%AF%95%E7%9C%9F%E9%A2%98%E7%B2%BE%E9%80%89C%E8%AF%AD%E8%A8%80%E7%BC%96%E7%A8%8B%E9%A2%98%E4%B8%8E%E6%94%B9%E9%94%99%E9%A2%98.md)

### 历年机试真题

- [按年份查看题型与侧重点](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98.md)

- [2011](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2011.md)
- [2012](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2012.md)
- [2013](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2013.md)
- [2014](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2014.md)
- [2015](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2015.md)
- [2016](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2016.md)
- [2017](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2017.md)
- [2018](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2018.md)
- [2019](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2019.md)
- [2023](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2023.md)
- [2024](./%E5%A4%8D%E8%AF%95/%E5%8E%86%E5%B9%B4%E6%9C%BA%E8%AF%95%E7%9C%9F%E9%A2%98/2024.md)

### 数据库

- [1.关系模型](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/1.%E5%85%B3%E7%B3%BB%E6%A8%A1%E5%9E%8B.md)
- [2.SQL](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/2.SQL.md)
- [3.数据库完整性和安全性](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/3.%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%8C%E6%95%B4%E6%80%A7%E5%92%8C%E5%AE%89%E5%85%A8%E6%80%A7.md)
- [4.嵌入式SQL](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/4.%E5%B5%8C%E5%85%A5%E5%BC%8FSQL.md)
- [5.数据建模ER&IDEF1x](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/5.%E6%95%B0%E6%8D%AE%E5%BB%BA%E6%A8%A1ER%26IDEF1x.md)
- [6.数据库设计](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/6.%E6%95%B0%E6%8D%AE%E5%BA%93%E8%AE%BE%E8%AE%A1.md)
- [7.物理存储](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/7.%E7%89%A9%E7%90%86%E5%AD%98%E5%82%A8.md)
- [8.数据库索引](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/8.%E6%95%B0%E6%8D%AE%E5%BA%93%E7%B4%A2%E5%BC%95.md)
- [9.查询实现算法](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/9.%E6%9F%A5%E8%AF%A2%E5%AE%9E%E7%8E%B0%E7%AE%97%E6%B3%95.md)
- [10.查询优化](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/10.%E6%9F%A5%E8%AF%A2%E4%BC%98%E5%8C%96.md)
- [11.事务处理](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/11.%E4%BA%8B%E5%8A%A1%E5%A4%84%E7%90%86.md)
- [数据库 MOOC 课程介绍与章节索引](./%E5%A4%8D%E8%AF%95/%E6%95%B0%E6%8D%AE%E5%BA%93/readme.md)

### 算法设计

- [哈工大王宏志算法MOOC重点课后习题](./%E5%A4%8D%E8%AF%95/%E7%AE%97%E6%B3%95%E8%AE%BE%E8%AE%A1/%E5%93%88%E5%B7%A5%E5%A4%A7%E7%8E%8B%E5%AE%8F%E5%BF%97%E7%AE%97%E6%B3%95MOOC%E9%87%8D%E7%82%B9%E8%AF%BE%E5%90%8E%E4%B9%A0%E9%A2%98.md)

### 综合问题

- [哈工大计算学部面试常备知识库](./%E5%A4%8D%E8%AF%95/%E7%BB%BC%E5%90%88%E9%97%AE%E9%A2%98/%E5%93%88%E5%B7%A5%E5%A4%A7%E8%AE%A1%E7%AE%97%E5%AD%A6%E9%83%A8%E9%9D%A2%E8%AF%95%E5%B8%B8%E5%A4%87%E7%9F%A5%E8%AF%86%E5%BA%93.md)
- [哈工大计算学部面试综合运用问题求解案例](./%E5%A4%8D%E8%AF%95/%E7%BB%BC%E5%90%88%E9%97%AE%E9%A2%98/%E5%93%88%E5%B7%A5%E5%A4%A7%E8%AE%A1%E7%AE%97%E5%AD%A6%E9%83%A8%E9%9D%A2%E8%AF%95%E7%BB%BC%E5%90%88%E8%BF%90%E7%94%A8%E9%97%AE%E9%A2%98%E6%B1%82%E8%A7%A3%E6%A1%88%E4%BE%8B.md)

## 来源与整理说明

文中标有「HITCS 勘误」的段落由维护者修订，涉及 C 语言例题、算法复杂度和数据库知识点。部分终端截图和来源受限的插图未收录，部分配图改为链接到原文。

- [在线笔记原始版本](https://github.com/mcxiaoxiao/wangan.online/tree/20003d2c859203c3e0b5ed5af9bbe64d8fa59c34/docs) · [初试附件原始版本](https://github.com/mcxiaoxiao/wangan.online/tree/0dbd36b14701b741e3acdefdd3265a9b56ae0de8) · [复试附件原始版本](https://github.com/mcxiaoxiao/wangan.online/tree/a15aef11557c96c2527aa3765fce99ad313f388a)
- 考点表取自初试分支的「真题」目录，随附该分支的 [LICENSE](./LICENSE)。其他作者的材料保留原有署名与权利。
- 本地整理调整了站内链接、章节导航、前言标题和部分排版，去除了网站配置。含付费说明的页面和原站缺图的离散数学笔记未直接收录。原文中的外部链接仍需联网访问。
