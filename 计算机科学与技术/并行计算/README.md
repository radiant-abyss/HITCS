# 并行计算

这里按课程和学校收录期末复习资料。目前有 [哈工大（深圳）](期末题/哈工大（深圳）/) 2 份和 [中国科学技术大学](期末题/外校优质题目/) 7 份。暂未收录哈工大本部本科《并行计算》期末卷，复习范围以本学期教学大纲为准。

## 从哪道题开始

| 想练什么 | 可以先做 | 继续练习 |
| --- | --- | --- |
| MPI 通信与归约 | [中科大 2020 第八题](期末题/外校优质题目/并行计算-2020春-中科大期末试卷.pdf#page=2) · 并行求和 | [深圳 2024 分析题 3](期末题/哈工大（深圳）/并行处理与体系结构-2024-期末考试回忆版.md) · 环形与树形 AllReduce |
| OpenMP 与负载均衡 | [中科大 2019 综合题 1](期末题/外校优质题目/并行计算-2019春-中科大期末考试整理版.pdf) · 循环求和 | [中科大 2024 第八题](期末题/外校优质题目/并行计算-2024春-中科大期末考点回忆与自测.pdf) · 用 MPI 和 OpenMP 近似计算 π |
| 加速比与可扩展性 | [中科大 2018 第三题](期末题/外校优质题目/并行计算-2018春-中科大期末试卷.pdf#page=2) · 比较两种加速比定律 | [中科大 2025 第三题](期末题/外校优质题目/并行计算A-2025春-中科大期末考点回忆与自测.pdf) · 考虑额外开销 |
| CUDA 与访存 | [深圳 2024 分析题 2](期末题/哈工大（深圳）/并行处理与体系结构-2024-期末考试回忆版.md) · 元素与线程的映射 | [深圳 2026 第 1 页](期末题/哈工大（深圳）/并行处理与体系结构-2026-期末大题回忆与知识点整理.pdf) · 归约与线程束分支分歧 |

## 哈工大（深圳）《并行处理与体系结构》

| 年份 | 资料 | 阅读提示 | 来源 |
| --- | --- | --- | --- |
| 2024 | [期末考试回忆版](期末题/哈工大（深圳）/并行处理与体系结构-2024-期末考试回忆版.md) | 原库收在研究生课程下。含选择、填空、简答和分析题，选择第 6 题缺失。 | [HITSZ-OpenCS 原稿](https://github.com/HITSZ-OpenCS/HITSZ-OpenCS/blob/main/研究生课/并行处理与体系结构/exam/2024_并行处理与体系结构期末考试回忆版.md) |
| 2026 | [大题回忆与知识点整理](期末题/哈工大（深圳）/并行处理与体系结构-2026-期末大题回忆与知识点整理.pdf) | 共 105 页。第 1–2 页是考试回忆，后面是复习笔记。OpenMP 从第 10 页开始，CUDA 从第 39 页开始，MPI 从第 60 页开始。 | [leisilea 的 COMP4007 仓库](https://github.com/leisilea/HITSZ_26_COMP4007_Parallel-Processing-and-Computer-Architecture) |

深圳 2024 年简答题第 1 题的处理器数量与目标加速比有矛盾。原稿保留了回忆中的数值，题旁附有核对说明。2026 年笔记中对 2025 年试题的转述未单独计作一份试卷。

## 中国科学技术大学

2016 至 2020 年的四份 PDF 均保留来源文件内容。2019 年是 Lyncien 整理的版本，前两页为题目，后两页为个人答案。

| 学期 | 资料 | 选题提示 | 来源 |
| --- | --- | --- | --- |
| 2016 春 | [期末试卷](期末题/外校优质题目/并行计算-2016春-中科大期末试卷.pdf) | 第五题读 MPI 程序，第七题设计共享队列。 | [原 PDF](https://github.com/guch8017/USTC_CS_EXAM/blob/master/Exams/ParallelCompute2016.pdf) |
| 2018 春 | [期末试卷](期末题/外校优质题目/并行计算-2018春-中科大期末试卷.pdf) | 第四题分析回代的并行性，第五题读 MPI 程序，第六题考超立方体。 | [原 PDF](https://github.com/guch8017/USTC_CS_EXAM/blob/master/Exams/ParallelCompute2018.pdf) |
| 2019 春 | [期末考试整理版](期末题/外校优质题目/并行计算-2019春-中科大期末考试整理版.pdf) | 综合题涉及 OpenMP、环上收集、前缀和与 FFT。第 3 页的术语请见下方勘误。 | [原 PDF](https://github.com/guch8017/USTC_CS_EXAM/blob/master/Exams/ParallelCompute2019.pdf) |
| 2020 春 | [期末试卷](期末题/外校优质题目/并行计算-2020春-中科大期末试卷.pdf) | 第七、八题可连做，分别练习并行内积和 MPI 求和。 | [原 PDF](https://github.com/guch8017/USTC_CS_EXAM/blob/master/Exams/ParallelCompute2020.pdf) |

**2019 春个人答案勘误**　第 3 页简答题第 1 题的 [SPMD](https://hpc.llnl.gov/documentation/tutorials/introduction-parallel-computing-tutorial) 应为 Single Program Multiple Data（单程序多数据）。题面使用的 [PCAM](https://www.mcs.anl.gov/~itf/dbpp/text/node15.html) 对应划分、通信、组合、映射四个阶段，个人答案把末两个字母写反了。

### 近三年考点回忆与自测

每份一页，按原帖的八组考点编排。自测问题和提示由整理者改写或补充，原帖没有给出的参数、代码和选项均不作为原题引用。

| 学期 | 资料 | 重点 | 回忆来源 |
| --- | --- | --- | --- |
| 2024 春 | [并行计算](期末题/外校优质题目/并行计算-2024春-中科大期末考点回忆与自测.pdf) | 网络嵌入、前缀和、Fox 矩阵乘法、混合编程 | [匿名同学，6 月 4 日](https://icourse.club/course/24075/#:~:text=%E5%8D%A0%E5%9D%91%E5%87%8C%E6%99%A8%E6%9B%B4%E6%96%B0%E5%9B%9E%E5%BF%86%E7%89%88%E8%AF%95%E5%8D%B7) |
| 2025 春 | [并行计算 A](期末题/外校优质题目/并行计算A-2025春-中科大期末考点回忆与自测.pdf) | MPI 双缓冲、OpenMP 性能优化、CUDA 共享内存 | [Celesy](https://icourse.club/course/25195/#:~:text=%E5%85%88%E5%8D%A0%E5%9D%91%E5%B9%B6%E5%86%99%E4%B8%80%E4%B8%AA%E5%9B%9E%E5%BF%86%E7%89%88%E9%A2%98%E7%9B%AE) |
| 2026 春 | [并行计算 A](期末题/外校优质题目/并行计算A-2026春-中科大期末考点回忆与自测.pdf) | 矩阵转置、倍增技术、MPI、OpenMP、CUDA | [sunmoonsky](https://icourse.club/course/25195/#review-102673) · [文字摘录](https://github.com/guch8017/USTC_CS_EXAM/blob/master/Exams/ParallelComputing2026F.md) |

## 来源与联系

深圳 2024 年回忆稿沿用 [HITSZ-OpenCS 的许可说明](https://github.com/HITSZ-OpenCS/HITSZ-OpenCS#许可--license)。贡献者撰写的内容按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh) 共享，其他内容的权利归各自作者。中科大试卷来自 [USTC_CS_EXAM](https://github.com/guch8017/USTC_CS_EXAM)，近三年的考后记录来自中科大评课社区。

资料仅供学习交流。若您是作者、出题教师或相关权利人，不希望资料被转载，或希望更正署名，请通过 QQ 2016307096 或 [GitHub Issues](https://github.com/radiant-abyss/HITCS/issues/new) 联系维护者并附上文件名或链接，我们会及时处理。
