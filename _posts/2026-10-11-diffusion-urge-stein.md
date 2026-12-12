---
title: "让扩散模型多想一会儿：从 URGE 到无导数 Stein Guidance"
blog_category: probabilistic-modeling
date: 2026-10-11 14:00:00 +0800
description: "画到一半，只看得见电脑，还要等那本书出现吗？从两张草图的分数出发，看看扩散模型怎样选下一步，又怎样纠正沿途的误判。"
tags: ["扩散模型", "推理时计算", "URGE", "Stein Guidance"]
title_en: "Let Diffusion Models Think Longer: From URGE to Stein Guidance without Gradients"
description_en: "From shared ancestry to independent rejection, from imperfect values to path correction: finite differences and Stein’s identity explain guidance using only function values."
tags_en: ["Diffusion models", "Inference time computation", "URGE", "Stein Guidance"]
content_en: blogs/diffusion-urge-stein.en.md
lang: zh-CN
permalink: /blog/diffusion-urge-stein/
---

请扩散模型画“一本书和一台笔记本电脑”。画到一半，桌上已经有了电脑的轮廓，旁边一片灰。你愿意把剩下的计算花在这张图上吗？

要是再过几步，那片灰就会变成一本摊开的书呢？

<div data-diffusion-intro="true"></div>

等到画完再挑，当然看得最准。可要是每次都得把十张图画完才能挑出一张满意的，我们自然会想，能不能早点做这个决定？麻烦就出在那片灰上。挑得越早，越容易把本来能画对的图给丢了。

我想从一次这样的误判讲起。URGE 让我们算得出，一路上的选择把这条生成路径的概率改了多少。到了 Stein Guidance，连选择方向这件事也可以只靠给草图打分来做。这里说的“无导数”指无须对打分用的价值函数求导，扩散模型照常去噪。[[1]](#ref_urge)[[2]](#ref_stein)

<h2 id="1-多算一点究竟想得到什么">1. 多算一点，究竟想得到什么？</h2>

先拿一个简化的例子算算。假设八成的图只有书，剩下两成里书和电脑都在。我们愿意给第二类图四倍的权重。这样一来，第二类图应该占多少？

算一下，两类图的权重分别是 $$0.8\times1$$ 和 $$0.2\times4$$，刚好相等。所以我们想要的比例是各占一半。一般地，把模型原来生成图像的分布记作 $$p_{\mathrm{base}}$$，给成品 $$x$$ 打分 $$r(x)$$，把分数变成正权重 $$\phi(x)=e^{\beta r(x)}$$。刚才做的计算写成公式就是

$$
\pi(x)=\frac{p_{\mathrm{base}}(x)\phi(x)}
{\mathbb E_{p_{\mathrm{base}}}[\phi(X)]}.
$$

分母把总概率调回 1。调大 $$\beta$$，同样的分差就能换来更大的权重比。[[1, §2.1]](#ref_urge)

<div id="lab-target" data-diffusion="target"></div>

<figure class="blog-figure">
  <a href="/images/blog/diffusion_urge_stein/target.svg"><img src="/images/blog/diffusion_urge_stein/target.svg" alt="基础分布中只有书占80%，书与电脑同时出现占20%。分别乘以1和4的偏好后，两类归一化概率各为50%。" width="960" height="650"></a>
  <figcaption>图 1 · 只有书的图占 80%，书和电脑都在的图占 20%。分别乘以 1 和 4，再归一化，两类图就各占 50%。文中配图均可点击放大。</figcaption>
</figure>

现在试试另一种办法。独立画十张，只要有一张书和电脑都在，就选它。这次选中第二类图的概率是 $$1-0.8^{10}\approx89\%$$，离一半还挺远。想挑一张好图，这个办法很合适。想从 $$\pi$$ 采样，就得换个挑法。下文说到校正，指的都是让分布对得上 $$\pi$$。

还有三个数很容易混。一张图从噪声走到成品，可以多走几步去噪，步数记作 $$n$$。同时画几张，路径数记作 $$N$$。只在下一步试几种画法，候选数记作 $$K$$。后面会看到，即使总共打了同样多次分，这三种花法的效果也很不同。[[2, §1]](#ref_stein)

<h2 id="2-想知道下一步怎么走先问它的未来">2. 想知道下一步怎么走，先问它的未来</h2>

回到那张电脑旁边还有一片灰的图。把它存下来，从这里出发，让基础模型每次用不同的随机数把图画完。给每张成品算一个权重，再取平均。重复足够多次，我们就在估计下面这个量

$$
H_t^\star(x)=\mathbb E[\phi(X_T)\mid X_t=x].
$$

时间顺着生成方向走，$$0$$ 是初始噪声，$$T$$ 是成图时刻。$$H_t^\star(x)$$ 叫作价值函数。沿用刚才的两个权重，如果从这张草图出发，最后有一半机会把两件东西画全，它现在的价值就是 $$\tfrac12\times1+\tfrac12\times4=2.5$$。此刻能不能认出书，倒没那么要紧。

知道了这个平均值，下一步就好办了。把基础模型走向每个候选的概率乘上那个候选的价值，再归一化。连续时间下，对应的做法叫 Doob 变换，它给原来的漂移加上 $$\sigma\sigma^\top\nabla\log H_t^\star$$，其中 $$\sigma$$ 是噪声系数。[[1, §1]](#ref_urge)[[2, §3]](#ref_stein)

<div id="lab-doob" data-diffusion="doob"></div>

当然，每走一步都把未来反复画完，刚才想省的计算又全花出去了。实践中往往只预测一次成图，给预测结果打分，得到一个便宜些的近似 $$H$$。要是它看走了眼，我们还有机会补救吗？

<h2 id="3-urge把整条生成路径的账算清楚">3. URGE 怎样校正一条生成路径？</h2>

假如模型在某一步特别偏爱已经能看见书脊的草图，最后画出一本书的概率会增加多少？光看成品很难算。书脊也许一开始就很清楚，也许直到最后几步才出现。要算成图的概率，得把所有画到这里的可能走法都算进去。URGE 换了个问题，**刚才实际走过的这一条路，引导前后有多大可能被抽到？** [[1, §2.3]](#ref_urge)

<div id="lab-urge" data-diffusion="urge"></div>

<figure class="blog-figure">
  <a href="/images/blog/diffusion_urge_stein/path_weight.svg"><img src="/images/blog/diffusion_urge_stein/path_weight.svg" alt="两条不同路径到达同一个终点，沿途基础转移与实际提议的概率比可以不同。" width="960" height="660" loading="lazy"></a>
  <figcaption>图 2 · 两条线在终点会合，沿途每一步的概率比却可以不同。曲线的高低只为区分路径，与图像质量无关。</figcaption>
</figure>

在离散网格上，起点记为 $$X_0$$，成品记为 $$X_n$$。第 $$k$$ 步原来的转移密度叫 $$P_k$$，实际拿来抽样的提议密度叫 $$Q_k$$。假定两者从相同的初始分布出发，且提议能覆盖目标所需的路径。每走一步记下一个比值，最后乘上成品的偏好权重

$$
R=\phi(X_n)\prod_{k=0}^{n-1}
\frac{P_k(X_k,X_{k+1})}{Q_k(X_k,X_{k+1})}.
$$

为什么是 $$P_k$$ 在上面？假设引导把这一步选中某个候选的概率提高了一倍，抽样时它已经多占了一倍的份额，统计时就该乘 $$1/2$$。把每一步的调整连乘起来，便抵消了引导对这条路所做的改动。最后还留着 $$\phi(X_n)$$，这是我们一开始就想加上的偏好。

连续时间里，同样的计算靠 Girsanov 换测度来做。URGE 在模拟时记录漂移的改动和抽到的噪声，用它们算出一段路径的权重，边画边决定哪些草图值得多留几份。这也是一种序贯蒙特卡洛方法，简称 SMC。[[1, §2.3]](#ref_urge)

<details class="blog-details" id="urge-particle-relation" markdown="1">
<summary>同一个终点有好几条来路。把它们平均掉，能少多少方差？</summary>

如果最后只关心图里有没有书，绕了哪条路画出这本书，似乎没什么关系。这个想法可以写得很精确，也能用来比较 URGE 和 FK Corrector／AFDPS 一类粒子校正方法。

在同一个提议律 $$Q$$ 下，把一段路径的权重记作 $$W$$。把终点固定为 $$x$$，按到达这里的各条路径的条件概率取平均，得到

$$
\overline W(x)=\mathbb E_Q[W\mid X_t=x].
$$

取任意合适的终点函数 $$f$$。已知 $$X_t$$ 时，$$f(X_t)$$ 就是一个确定的数，可以直接从条件期望里提出来。再取一次期望便有

$$
\mathbb E_Q[Wf(X_t)]
=\mathbb E_Q[\overline W(X_t)f(X_t)].
$$

因此用这两种权重去统计终点，结果在期望上完全一样。取 $$f=1$$，连归一化常数也相同。

<figure class="blog-figure">
  <a href="/images/blog/diffusion_urge_stein/urge_path_particle.svg"><img src="/images/blog/diffusion_urge_stein/urge_path_particle.svg" alt="四条等概率路径分别以权重 1、3 抵达终点 a，以权重 2、6 抵达终点 b。给定终点平均后，粒子权重分别为 2 和 4。路径权重方差 3.5 分解成终点权重方差 1 与条件路径方差 2.5。" width="1080" height="695" loading="lazy"></a>
  <figcaption>补充图 · 四条路在提议分布下等可能。到达 a 的两条路权重为 1 和 3，平均是 2。到达 b 的两条路权重为 2 和 6，平均是 4。两个终点仍分到三分之一和三分之二的总权重，权重方差却从 3.5 降到了 1。</figcaption>
</figure>

上面的等式对任意有限时间段都成立。要认出 FK Corrector／AFDPS 的粒子校正势，还得把时间段缩短。在论文给出的正则性和边际匹配条件下，URGE 的短路径增量满足

$$
\lim_{h\downarrow0}
\frac{\mathbb E_Q[W_{t-h,t}\mid X_t=x]-1}{h}
=\lambda_{\mathrm{particle}}(x,t),
$$

右边正是粒子校正势。这层联系发生在短时间极限里，有限粒子算法的两次重采样完全可能挑中不同的粒子。[[1, Theorem 3.3]](#ref_urge)

**既然平均掉路径能省方差，URGE 为什么还要留着它？** 看看计算时手边有什么就明白了。记中间偏好权重的对数为 $$\ell_t$$，取 $$\ell_T=\log\phi$$。引导后的提议写成 $$dX=(b+\sigma u)\,dt+\sigma\,dB^Q$$，其中 $$b$$ 是基础漂移。URGE 的增量权重满足

$$
\log W_{s,t}
=\ell_t(X_t)-\ell_s(X_s)
-\int_s^t u_\tau^\top dB_\tau^Q
-\frac12\int_s^t\|u_\tau\|^2d\tau.
$$

头两项只要在这段路的两端各算一次函数值。后两项用到的漂移改动和噪声，在模拟过程中都已知道。若把同一个函数增量用 Itô 公式展开，就会看到

$$
d\ell_t(X_t)
=\left[\partial_t\ell_t+(b+\sigma u)\cdot\nabla\ell_t
+\tfrac12\operatorname{tr}(\sigma\sigma^\top\nabla^2\ell_t)\right]dt
+(\sigma^\top\nabla\ell_t)^\top dB_t^Q.
$$

直接算右侧，需要时间导数、梯度和 Hessian。沿着模拟出的路径算左侧，直接把两端的函数值相减就行。再配上 Girsanov 路径比，校正就无须额外求这些导数或边际分布的对数密度梯度（score）。当然，若引导本身取 $$u=\sigma^\top\nabla G$$，这一步的梯度仍然要算。

这份方便有多大代价？若 $$W$$ 二阶可积，全方差公式给出

$$
\operatorname{Var}_Q(W)
=\operatorname{Var}_Q(\overline W(X_t))
+\mathbb E_Q[\operatorname{Var}_Q(W\mid X_t)]
\ge\operatorname{Var}_Q(\overline W(X_t)).
$$

右边第二项恰好是同一终点内不同来路造成的波动，补充图里它等于 $$3.5-1=2.5$$。条件平均消掉了这一项，这个技巧叫 Rao Blackwell 化。只要有正概率遇到条件方差大于零的终点，不等式就严格成立。

多出来的方差来自保留每条路径的随机性。Itô 公式只是把同一个量换了个写法。这里比较的也仅限于同一提议下的原始权重，实际采样误差还与离散化、导数估计、重采样和计算预算有关。

</details>

<h2 id="4-多条路径可能已经变成一家人">4. 四张草图，还剩几种构图？</h2>

假设同时画四张图。A 把书放在电脑左边，B 把书摊在键盘前，C 和 D 又各有各的布局。SMC 会按当前权重重新抽四次，权重高的草图可能被抽中好几次，有些草图则一次也没抽中。这一步叫重采样。

要是连续两轮下来，四张图都出自 A，接下来当然还能画出四种封面、四种不同的光线。可要看书摊在键盘前的那种构图，就得指望后面的去噪把布局再改回来。

<div id="lab-smc" data-diffusion="smc"></div>

<figure class="blog-figure">
  <a href="/images/blog/diffusion_urge_stein/genealogy.svg"><img src="/images/blog/diffusion_urge_stein/genealogy.svg" alt="左侧四个祖先 A、B、C、D 经两轮复制后只剩 A 的后代，但每一列仍有四个粒子。右侧四条完整提议分别使用独立随机性。" width="960" height="670" loading="lazy"></a>
  <figcaption>图 3 · 顺着左图的连线往回看，第一轮只剩 A 和 C 的后代，第二轮只剩 A 的后代。每一列仍有四个粒子。右图的四条路径各自从头生成，互不复制。</figcaption>
</figure>

共享一张草图会损失什么？拿一个能直接算出方差的小模型来看。

用一个数 $$X_T^{(i)}=A+\varepsilon_i$$ 表示第 $$i$$ 张成品的某个特征。这里 $$A$$ 是共同继承的那部分随机性，$$\varepsilon_i$$ 来自各自后续的去噪。假设这些噪声独立同分布，也独立于 $$A$$。把 $$N$$ 张成品取平均，方差为

$$
\operatorname{Var}\!\left(\frac1N\sum_{i=1}^N X_T^{(i)}\right)
=\operatorname{Var}(A)+\frac{\operatorname{Var}(\varepsilon_1)}N.
$$

让 $$N$$ 越来越大，第二项会趋于零，第一项却原封不动。哪怕从同一张草图接着画一万遍，对最初那次构图的选择，我们也只观察到了一次。真实扩散过程未必能这样相加，这个例子只用来说明相关性。

常用的有效样本量 ESS 能看出这个问题吗？按当前权重算的 ESS 看不出来。重采样刚结束时权重通常相等，哪怕四张图都出自 A，仍有 $$\mathrm{ESS}=N$$。若每多走一步就多做一次重采样，早期的选择还会有更多机会被整批复制。[[2, §1、附录 E]](#ref_stein)

<details class="blog-details" markdown="1">
<summary>每一步都重采样，步数增加时误差会怎样？</summary>

文献 [[2]](#ref_stein) 给出了一个布朗运动的反例。终点目标保持不变，每一步的局部 Bellman 误差只有 $$O(1/n)$$。如果每一步都做完整的多项分布重采样，随机取一个最终粒子，它的分布却满足

$$
\left\|\nu_{n,N}^{\mathrm{SMC}}-\pi\right\|_{\mathrm{TV}}
\asymp\frac nN,\qquad 2\le n\le N.
$$

总变差距离衡量两个分布对同一事件给出的概率最多相差多少。在这个例子里，若想让它保持同一量级，增加步数时就得相应增加粒子数。结论依赖于这个模型和每步完整重采样的设置，稀疏或自适应重采样还得另作分析。[[2, Theorem 1]](#ref_stein)

</details>

<h2 id="sequential-rejection">5. 不复制别人的路径，为什么仍要校正？</h2>

<h3 id="拒绝这一步保留自己的草稿">这一步没画好，就从原处再试一次</h3>

想保留四种构图，可以让四张草图各自往下画。比如从 B 出发，试走一步，书和键盘糊到了一起。我们可以丢掉这次尝试，回到 B，重新抽一份噪声再试。这就是逐步拒绝采样（sequential rejection sampling）的思路。

具体地，假设知道一个对所有可能候选都有效的上界 $$0<H_{k+1}(y)\le M_k(x)$$。从基础转移 $$P_k(x,\cdot)$$ 抽一个候选 $$Y$$，以 $$H_{k+1}(Y)/M_k(x)$$ 的概率接受。没接受就从同一个 $$x$$ 再抽，直到接受为止。整套程序独立运行四次，就得到四条独立的路径。

<figure class="blog-figure">
  <div style="display:flex;flex-wrap:wrap;gap:0.8rem;">
    <a href="/images/blog/diffusion_urge_stein/ppt_child_rejection.svg" style="flex:1 1 18rem;min-width:0;overflow:hidden;aspect-ratio:205/102;" aria-label="放大查看 SMC 复制父粒子的过程"><img src="/images/blog/diffusion_urge_stein/ppt_child_rejection.svg" alt="左侧的 SMC 跨路径复制父粒子，后代共享历史。" width="1230" height="306" loading="lazy" style="width:200%;max-width:none;margin:0;border:0;border-radius:0;"></a>
    <a href="/images/blog/diffusion_urge_stein/ppt_child_rejection.svg" style="flex:1 1 18rem;min-width:0;overflow:hidden;aspect-ratio:205/102;" aria-label="放大查看只重试自己下一步的过程"><img src="/images/blog/diffusion_urge_stein/ppt_child_rejection.svg" alt="右侧拒绝后保留当前前缀，只重试这一步。" width="1230" height="306" loading="lazy" style="width:200%;max-width:none;margin:0;border:0;border-radius:0;transform:translateX(-50%);"></a>
  </div>
  <figcaption>图 4 · 左边的 SMC 可以把同一张草图分给几条路径。右边拒绝一次，只丢掉刚试的那一步。不同路径可以独立运行，每条路径内部的前后各步仍然相关。</figcaption>
</figure>

到了第 8 节，我们还会拒绝一次。那时要决定的是整张图连同它的生成历史要不要换掉。这里暂且只看下一步。

<h3 id="没有共同祖先不等于中途不会指错路">一次误判，为什么到最后还在？</h3>

先看一个容易漏掉的区别。在基础转移下做 SMC，固定起点，令终点的价值 $$H_n=\phi$$。每走一步，乘上新旧价值之比 $$H_{k+1}(X_{k+1})/H_k(X_k)$$。一路乘下来会得到

$$
\frac{H_1(X_1)}{H_0(X_0)}
\frac{H_2(X_2)}{H_1(X_1)}\cdots
\frac{\phi(X_n)}{H_{n-1}(X_{n-1})}
=\frac{\phi(X_n)}{H_0(X_0)}.
$$

盯住 $$H_1(X_1)$$ 就能看出门道。它在第一个分数的分子里出现一次，又在第二个分数的分母里出现一次。哪怕它高估了九倍，也会约掉。其余中间项同理。这是未归一化权重的恒等式，有限个粒子给出的估计仍会有误差。[[2, 附录 E.2]](#ref_stein)

逐步拒绝采样恰好换了那个分母。从一张草图出发，把所有下一步的价值按基础概率取平均，得到的数才是这一步真正的归一化常数。它和我们对当前草图的估值未必相等。这两个数对不上时，乘积里通常就会留下一个随路径变化的因子。[[2, §3、式 (10) 至 (11)]](#ref_stein)

还记得书在电脑左边的 A 和书在键盘前的 B 吗？假设只剩这两种构图，基础模型各选一半。选定之后就改不了布局了。两张成品都能把书和电脑画全，最终权重都取 1。可恰好在选构图这一步，打分器把 A 评成了 9，把 B 评成了 1。

<div id="lab-reject" data-diffusion="reject"></div>

| 两条互不相通的路线 | 目标概率 | 中途预测 | 局部拒绝后的概率 |
| :--- | :--- | :--- | :--- |
| A | 50% | 9 | 90% |
| B | 50% | 1 | 10% |

结果，十次里平均有九次会沿着 A 画下去。等到最后打分器终于看清了 B 里的书，给两张成品都打了 1 分，已经没用了。走上 A 的那九次，后面根本就选不到 B。

怎么补救？给 A 的样本乘 $$1/9$$，给 B 的样本乘 $$1$$。两边的加权概率都是 $$0.1$$，归一化后各占 $$50\%$$。也可以在画完后再筛一次，遇到 A 以 $$1/9$$ 的概率留下，遇到 B 就留下。这组数字是为算清概率特意选的。

<aside class="blog-key-insight" aria-labelledby="independence-not-correctness" markdown="1">
<h4 id="independence-not-correctness">如果把这套程序独立跑一万遍呢？</h4>

只做局部拒绝，A 的比例会越来越接近 90%。重复次数越多，这个偏离目标的比例反倒估得越准。

</aside>

<details class="blog-details" markdown="1">
<summary>把两步推广到整条路径，到底哪一项没约掉？</summary>

用 $$G_k(x)$$ 表示从 $$x$$ 按基础模型走一步后，下一时刻价值的平均。用 $$Q_k^H$$ 表示通过局部拒绝得到的转移

$$
G_k(x)=(P_kH_{k+1})(x),\qquad
Q_k^H(x,dy)=\frac{P_k(x,dy)H_{k+1}(y)}{G_k(x)}.
$$

有效的上界保证我们可以精确抽到服从 $$Q_k^H$$ 的样本。把各步连起来，记基础路径律为 $$P_n$$，提议路径律为 $$Q^H$$。相对于目标 $$\Pi_n\propto\phi(X_n)P_n$$，整条路径的未归一化权重是

$$
R_H=\phi(X_n)\frac{dP_n}{dQ^H}(X_{0:n})
=H_0(x_0)\prod_{k=0}^{n-1}\frac{G_k(X_k)}{H_k(X_k)}.
$$

每一个 $$G_k/H_k$$ 都在比较一步之后的平均估值和当下的估值。精确的 Doob 价值满足 $$G_k=H_k$$，权重就只剩一个常数。只要整个乘积与路径无关，归一化后也能约掉。用近似价值时，乘积通常会随路径变化，这一部分就得保留。[[2, §3、附录 C.3]](#ref_stein)

代入刚才的数字，$$G_0=5$$，$$G_1(A)=G_1(B)=1$$。A 和 B 的路径权重分别为 $$5/9$$ 和 $$5$$。把共同因子 5 约掉，正好是上面用的 $$1/9$$ 和 $$1$$。

推导时我们固定了起点。若从随机噪声出发，还要把初始分布的因子算进去。实际计算还有一个难处，$$G_k$$ 本身是个积分。第 8 节会用有限个候选绕过这个积分。[[2, Proposition 22]](#ref_stein)

</details>

<h3 id="显式-guidance-的另一笔成本为什么校正会碰到二阶导数">已经算了梯度，为什么校正还会用到二阶导数？</h3>

如果知道 $$H$$ 的梯度，沿着价值增加的方向推一把很自然。写成公式，就是把漂移从 $$b$$ 改成 $$b+a\nabla\log H$$，其中 $$a=\sigma\sigma^\top$$。但只知道坡有多陡，够不够算出刚才那个比值？

回忆一下，$$G_k/H_k$$ 的分母是当前位置的估值，分子 $$G_k=P_kH_{k+1}$$ 是往前随机走一步之后的平均估值。两次估值之间的差叫 Bellman 缺陷。要算这个差，我们得知道往左和往右走之后，价值平均起来变了多少。

暂时拿掉时间变化和漂移。只在一维走一步，把 $$H$$ 在 $$x$$ 附近展开

$$
H(x+\sqrt h Z)
=H(x)+\sqrt h\,H'(x)Z+\frac h2 H''(x)Z^2+\cdots,
\qquad Z\sim N(0,1).
$$

因为 $$\mathbb EZ=0$$、$$\mathbb EZ^2=1$$，取平均时一次项正好消失，二次项却留了下来。在适当的光滑性与可积性条件下，

$$
\mathbb E[H(x+\sqrt h Z)]-H(x)
=\frac h2 H''(x)+o(h).
$$

试着把两条曲线 $$H_+(x)=e^{cx^2}$$ 和 $$H_-(x)=e^{-cx^2}$$ 画在一起，取 $$c>0$$。在原点，它们的值都是 1，斜率都是 0。可一个在谷底，往哪边走都会升高，另一个在坡顶，往哪边走都会降低。走一小步后的平均值分别为 $$1+ch+O(h^2)$$ 和 $$1-ch+O(h^2)$$。光凭眼前的值和斜率，连校正该往哪边调都分不出来。

把时间变化、基础漂移和多维噪声放回来，每单位时间的相对缺陷写成

$$
\mathcal E_t(x)
=\frac{\partial_tH_t+b_t\cdot\nabla H_t
+\tfrac12\operatorname{tr}(a_t\nabla^2H_t)}{H_t}(x).
$$

分子里，第一项来自时间流逝，第二项来自漂移，最后一项就是刚才那两条曲线的区别。多维时，要按噪声协方差给各方向的曲率加权。计算这个迹可以不用存下整个 Hessian，仍然需要二阶导数信息。

这些局部差异怎样影响整条路？固定起点，假设 $$H_T=\phi$$，$$H$$ 为正且足够光滑，并满足换测度所需的条件。对于漂移为 $$b+a\nabla\log H$$ 的连续时间提议，完整路径的未归一化权重为

$$
R_H=H_0(x_0)\exp\!\left(\int_0^T\mathcal E_t(X_t)\,dt\right).
$$

和离散情形对照着看，指数里的积分对应沿途的 $$\log(G_k/H_k)$$ 之和。终点偏好已经通过 $$H_T=\phi$$ 算进去了。等到比较新旧两条路径时，用的就是这两个权重的比值。若知道一个有效的权重上界，也可以用它来做完整路径的拒绝采样。[[2, §4、式 (11)]](#ref_stein)

<details class="blog-details" markdown="1">
<summary>第 3 节的 URGE 是怎么绕开 Hessian 的？</summary>

刚才我们把路径权重写成了残差的积分，曲率自然出现在残差里。URGE 直接记录模拟过程中用过的漂移和噪声，用 Girsanov 路径比来算权重，就能省下显式时间导数和 Hessian。若漂移中还有 $$\nabla\log H$$，生成提议时仍需算这个梯度。[[1, §2.2 至 2.4]](#ref_urge)

上面用的是连续时间恒等式。落实到离散步，校正权重还得和实际采用的离散提议一一对应。

</details>

可要是打分器只能收一张图，吐出一个数呢？那就连选方向用的梯度也拿不到了。好在我们还可以多问它一次。

<h2 id="6-两个对称候选为什么产生对数梯度">6. 两个对称候选，为什么产生对数梯度？</h2>

一张草图，换两种画法。假如第一种得 3 分，第二种得 1 分，那就让第一种有四分之三的机会入选，给第二种留四分之一。要是两种画法恰好朝着相反方向，这样选，平均会往哪边走多远？

把基础模型走完漂移后的位置记作 $$\mu=x+hb(x)$$。抽一个标准高斯向量 $$Z\sim N(0,I)$$，令 $$\delta=\sqrt h\,\sigma Z$$。同一份扰动，分别加一次、减一次，得到两张草图。下面把候选的正价值简称为分数，省略它的时间下标，记

$$
Y^\pm=\mu\pm\delta,\qquad H^\pm=H(Y^\pm).
$$

以 $$p_\pm=H^\pm/(H^++H^-)$$ 的概率抽一个候选。把两张草图固定，只对最后这次选择取平均，得到

$$
\mathbb E[Y^J-\mu\mid x,Z]
=\delta\frac{H^+-H^-}{H^++H^-}.
$$

<div id="lab-pair" data-diffusion="pair"></div>

代入 3 和 1，平均位移就是 $$\delta/2$$。如果把它们同时放大十倍，结果一点也不变。这个小观察已经暗示了对数为什么会出现。选择看的是两边相差的**比例**。把两个函数值在 $$\mu$$ 处展开，相减时只留下首项 $$2\delta^\top\nabla H(\mu)$$ 和高阶项，相加时首项是 $$2H(\mu)$$。所以

$$
\frac{H^+-H^-}{H^++H^-}
\approx\frac{\delta^\top\nabla H(\mu)}{H(\mu)}
=\delta^\top\nabla\log H(\mu).
$$

平均位移的主项于是成了 $$\delta\delta^\top\nabla\log H(\mu)$$。刚才我们把扰动固定住了，现在再对扰动取平均。用到 $$\mathbb E[\delta\delta^\top\mid x]=h\sigma\sigma^\top$$，便有

$$
\mathbb E[Y^J\mid x]
=\mu+h\sigma\sigma^\top\nabla\log H(\mu)+o(h).
$$

右边恰好出现了第 2 节的引导形式。实际生成时只问了两次分数，做了一次随机选择。梯度是我们算平均位移时推出来的。这里假设 $$H$$ 光滑、为正且余项可积。相等到一阶的是平均位移，有限步长下整个转移分布还需要校正。[[2, §3.1.1、式 (5)、附录 B.2.1]](#ref_stein)

<h2 id="7-stein-恒等式把两点推广到-k-个并行候选">7. Stein 恒等式怎样把两点推广到 K 个候选？</h2>

刚才为了看出梯度，我们把步长取得很小。高斯噪声还有个很特别的性质，步长固定时也能把函数值和导数精确地联系起来。这就是高斯 Stein 恒等式

$$
\mathbb E[Zf(Z)]=\mathbb E[\nabla f(Z)],\qquad Z\sim N(0,I).
$$

先只看一维。左边的做法是，每抽到一个 $$z$$，记下 $$z f(z)$$，最后取平均。右边在同样的位置记下曲线的斜率 $$f'(z)$$，也取平均。逐行比较，这两列数通常差得很远。为什么按标准高斯分布取平均，答案却一模一样？

把标准正态密度记作 $$\rho(z)=e^{-z^2/2}/\sqrt{2\pi}$$。它的导数有个很巧的形式，$$\rho'(z)=-z\rho(z)$$。于是左边多乘的那个 $$z$$，恰好可以拿来把密度变成密度的负导数。接下来只要做一次分部积分

$$
\begin{aligned}
\mathbb E[Zf(Z)]
&=\int_{\mathbb R}zf(z)\rho(z)\,dz\\
&=-\int_{\mathbb R}f(z)\rho'(z)\,dz\\
&=-[f(z)\rho(z)]_{-\infty}^{+\infty}
   +\int_{\mathbb R}f'(z)\rho(z)\,dz\\
&=\mathbb E[f'(Z)].
\end{aligned}
$$

最后一步用到 $$f(z)\rho(z)$$ 在两端都趋于零。这里还假设 $$f$$ 足够光滑，相关积分都存在。换句话说，左边画的是 $$zf(z)\rho(z)$$，右边画的是 $$f'(z)\rho(z)$$。横轴上方的面积算正，下方的算负。两幅图里的正负块可以长得很不一样，抵消之后剩下的面积却必须相等。

拿一条钟形曲线试试。令 $$H(y)=\exp(-(y-a)^2/2)$$，$$f(z)=H(\sqrt h\,z)$$。峰顶在正中时，两边都因对称性平均为零。把峰顶往右挪，左图中，正半轴比负半轴得到了更多权重。再看右图，高斯密度最大的原点恰好落在上坡处。两边算出来的平均值就一起变成了正数。

<div id="lab-stein" data-diffusion="stein"></div>

多维时，对每个坐标分别做一次分部积分就行。现在取 $$Y=\mu+\sqrt h\,\sigma Z$$，把 $$f(Z)$$ 换成 $$H(Y)$$。求导时要对 $$Z$$ 用链式法则，所以右边多出一个 $$\sqrt h\,\sigma^\top$$

$$
\mathbb E[ZH(Y)]=\sqrt h\,\sigma^\top\mathbb E[\nabla H(Y)].
$$

留意右侧的求导位置。我们把许多不同候选处的梯度取了平均。除非再取小步长极限，一般不能直接把它换成中心点 $$\mu$$ 处的梯度。[[2, §3.1.2、Proposition 6]](#ref_stein)

<aside class="blog-key-insight" aria-labelledby="stein-rejection-guidance" markdown="1">
<h4 id="stein-rejection-guidance">按分数接受的候选，平均会落在哪里？</h4>

现在回到第 5 节。设 $$0<H\le M$$ 且上界已知，从基础高斯转移抽 $$Y=\mu+\sqrt h\,\sigma Z$$，以 $$H(Y)/M$$ 的概率接受。被拒绝就重新抽。

想算被接受的候选平均落在哪里，可以先把每个候选的位置乘上它的接受概率，取平均，再除以总接受率。上下都有的 $$1/M$$ 会消掉，剩下的是

$$
\begin{aligned}
\mathbb E[Y\mid\mathrm{accept}]
&=\frac{\mathbb E[YH(Y)]}{\mathbb E[H(Y)]}\\
&=\mu+\sqrt h\,\sigma\frac{\mathbb E[ZH(Y)]}{\mathbb E[H(Y)]}.
\end{aligned}
$$

分子正好是 Stein 等式的左边。把它换成右边，再记 $$G_h(\mu)=\mathbb E[H(\mu+\sqrt h\,\sigma Z)]$$。固定 $$\sigma$$，在可以交换求导和期望的条件下，$$\mathbb E[\nabla H(Y)]=\nabla_\mu G_h(\mu)$$。于是

$$
\mathbb E[Y\mid\mathrm{accept}]
=\mu+h\sigma\sigma^\top\nabla_\mu\log G_h(\mu).
$$

刚才的钟形曲线取 $$\mu=0$$、$$\sigma=1$$，就能算出平均位移是 $$ha/(1+h)$$。峰顶在 $$a$$，被接受的点平均只朝它挪了一部分。候选本来就更集中在原点附近，分数再高，也得先有机会被抽到。

这个等式精确描述了**接受样本的均值**。右边用的是高斯平滑后的价值 $$G_h$$，小步长下，在适当的正则性条件下才有 $$\nabla\log G_h\to\nabla\log H$$。知道均值还不能断定整个分布是平移后的高斯。接下来若限定只试 $$K$$ 次，连归一化常数也得用这 $$K$$ 个候选来估计。[[2, 式 (23)]](#ref_stein)

</aside>

<h3 id="保留对称性让整组方向加起来为零">如果只准打 K 次分</h3>

拒绝采样有时一次就成功，有时得试很多次。如果手里恰好只有 $$K$$ 次打分机会，可以先把所有草图一起画出来。两点时我们让方向恰好相反。到了 $$K\ge2$$，可以把这个条件放宽为所有方向加起来为零。先独立抽标准高斯向量 $$G_i$$，减掉它们的平均，再调整尺度

$$
\bar G=\frac1K\sum_iG_i,\qquad
Z_i=\sqrt{\frac K{K-1}}(G_i-\bar G),\qquad
\sum_iZ_i=0.
$$

为什么乘 $$\sqrt{K/(K-1)}$$？减掉平均后，每个坐标的方差都变成了 $$(K-1)/K$$，乘这个系数才能恢复到 1。现在每个 $$Z_i$$ 单独看仍是标准高斯，放在一起彼此相关。用它们生成候选，并行打分，再按分数比例随机选一个

$$
Y_i=\mu+\sqrt h\,\sigma Z_i,\qquad
H_i=H(Y_i),\qquad
\Pr(J=i\mid Y_{1:K})=\frac{H_i}{\sum_jH_j}.
$$

<div id="lab-pool" data-diffusion="pool"></div>

<figure class="blog-figure">
  <a href="/images/blog/diffusion_urge_stein/centered_pool.svg"><img src="/images/blog/diffusion_urge_stein/centered_pool.svg" alt="两个反向候选推广为五个整体平衡的方向，向量和为零。并行查询价值，随机选出其中一个候选。" width="960" height="860" loading="lazy"></a>
  <figcaption>图 5 · 只有两个候选时，方向相反。五个候选也能让箭头加起来为零，哪怕没有两支箭头恰好相反。红点标出这一次抽中的候选，箭头只示意方向之间的关系。</figcaption>
</figure>

固定这批候选 $$U$$，只把最后的抽签重复很多遍，平均位移为

$$
\mathbb E[Y_J-\mu\mid U]
=\sqrt h\,\sigma\frac{\sum_iZ_iH_i}{\sum_iH_i}.
$$

和上面拒绝采样的均值摆在一起看，分子和分母里的两个期望，各自换成了这批候选的样本平均。若 $$K=2$$，就有 $$Z_1=(G_1-G_2)/\sqrt2=-Z_2$$，正好回到上一节。若 $$K$$ 是奇数，照样可以这样做。[[2, 式 (7) 至 (8)]](#ref_stein)

<h3 id="centering-taylor">把方向的和调成零，为什么能让方差多降一阶？</h3>

想象价值曲线在这一小段上恰好是一条直线。往右走一点多得的分，往左走同样远就会恰好扣回来。两点的平均分稳稳地等于中点的分数，哪怕我们每次抽到的步幅都不一样。曲线有弯度时，这个抵消还能做到哪一步？[[2, Remark 2]](#ref_stein)

固定当前状态，把 $$\mu,\sigma$$ 视为已知。我们关心的是候选平均分 $$S=K^{-1}\sum_iH(\mu+\sqrt h\,\sigma Z_i)$$ 围绕它的期望 $$G_h=\mathbb ES$$ 波动多大。为把式子写短一点，记

$$
g=\sigma^\top\nabla H(\mu),\qquad
A=\sigma^\top\nabla^2H(\mu)\sigma,\qquad
\bar Z=\frac1K\sum_iZ_i.
$$

在 $$\mu$$ 处把每个候选的价值展开到二阶，取平均，再减掉期望，就得到

$$
\begin{aligned}
S-G_h
&=\sqrt h\,g^\top\bar Z\\
&\quad+\frac h{2K}\sum_{i=1}^K
\left(Z_i^\top AZ_i-\operatorname{tr}A\right)+r_h.
\end{aligned}
$$

第一行是刚才那段直线的贡献，第二行来自曲率。以下固定 $$K$$，让 $$h\to0$$。若 $$H$$ 二阶连续可微且 Hessian 有界，余项 $$r_h$$ 的均方根是 $$o(h)$$。

先看**独立候选**。反复抽很多批，方向的平均是零，即 $$\mathbb E\bar Z=0$$。可单看手里这一批，它们也许恰巧都偏右。由 $$\operatorname{Cov}(\bar Z)=I/K$$ 可得

$$
\operatorname{Var}(S_{\mathrm{iid}})
=\frac{h\|g\|^2+o(h)}{K}.
$$

再看**中心化候选**。每一批都满足 $$\sum_iZ_i=0$$，所以第一行的 $$\sqrt h\,g^\top\bar Z$$ 整项消失。剩下的随机项前面乘着 $$h$$，平方以后就有了 $$h^2$$。具体算下来，

$$
\operatorname{Var}(S_{\mathrm{centered}})
=\frac{h^2}{2(K-1)}\|A\|_F^2+o(h^2).
$$

<div id="lab-variance" data-diffusion="variance"></div>

这里 $$\|A\|_F^2$$ 是矩阵各元素的平方和。一个特例值得留意。若 $$g=0$$，独立候选的那一阶波动本来也不存在。

两种做法中，每个方向单独看都是标准高斯，因而 $$\mathbb ES=G_h$$。只要 $$G_h$$ 有统一正下界，归一化平均值 $$S/G_h$$ 的方差就从 $$O(h/K)$$ 降到 $$O(h^2/(K-1))$$。平均分更稳定了，平均分的期望却没有变。它和中心点的价值 $$H(\mu)$$ 之间依然可能有 $$O(h)$$ 的平滑差异。

<details class="blog-details" markdown="1">
<summary>分母里的 K 为什么要减 1？</summary>

减去同一个样本均值之后，不同方向之间有了负相关

$$
\operatorname{Cov}(Z_i,Z_j)=-\frac{I}{K-1},
\qquad i\ne j.
$$

但把方向放进二次型 $$q_i=Z_i^\top AZ_i$$，事情就有些不同了。用高斯四阶矩公式可得

$$
\operatorname{Var}(q_i)=2\|A\|_F^2,\qquad
\operatorname{Cov}(q_i,q_j)
=\frac{2\|A\|_F^2}{(K-1)^2}\quad(i\ne j).
$$

现在交叉项是正的，计算平均值的方差时也要算进去

$$
\begin{aligned}
\operatorname{Var}\!\left(\frac1K\sum_iq_i\right)
&=\frac{2\|A\|_F^2}{K^2}
\left(K+\frac{K(K-1)}{(K-1)^2}\right)\\
&=\frac{2\|A\|_F^2}{K-1}.
\end{aligned}
$$

再乘上泰勒二次项系数的平方 $$h^2/4$$，就得到 $$h^2\|A\|_F^2/[2(K-1)]$$。想想只有两个方向时的情形就容易理解了。$$Z_1$$ 与 $$Z_2$$ 互为相反数，可 $$q_1$$ 和 $$q_2$$ 完全相同。[[2, 附录 B.3]](#ref_stein)

步长还没趋于零时，也可以直接给出上界。令 $$F(z)=H(\mu+\sqrt h\,\sigma z)$$。若 $$F$$ 及其前两阶导数在标准高斯分布下平方可积，且 $$G_h>0$$，文献 [[2, Theorem 8]](#ref_stein) 证明对任意 $$K\ge2$$ 都有

$$
\operatorname{Var}\!\left(\frac S{G_h}\right)
\le
\frac{h^2}{2(K-1)G_h^2}
\mathbb E\left\|
\sigma^\top\nabla^2H(\mu+\sqrt h\,\sigma Z)\sigma
\right\|_F^2.
$$

当右侧相对曲率项有统一上界时，便得到统一的 $$O(h^2/(K-1))$$ 保证。这里用 Hessian 描述误差的大小。生成候选、打分和校正时，用到的仍然只有函数值。

</details>

<details class="blog-details" markdown="1">
<summary>分子和分母各自都估准了，比值呢？</summary>

令 $$G=\mathbb E[H(Y)]$$。根据 Stein 恒等式，

$$
\widehat v=\frac1{K\sqrt h}\sum_iZ_iH(Y_i),\qquad
\mathbb E\widehat v=\sigma^\top\mathbb E\nabla H(Y),\qquad
\mathbb ES=G.
$$

麻烦在最后这次除法。一般来说，$$\mathbb E[\widehat v/S]\ne\mathbb E[\widehat v]/\mathbb E[S]$$。即便分子和分母分别无偏，它们的比值也可能有偏。再加上 $$H$$ 本身只是近似，单靠选方向还无法保证最后的分布。[[2, Proposition 6、Theorem 11]](#ref_stein)

</details>

<h2 id="8-生成完以后再校正整条路径">8. 生成完以后，再校正整条路径</h2>

回头看第 6 节那两张得了 3 分和 1 分的草图。平均分是 2。第一张有 $$3/4$$ 的机会被抽到，抽中后给它乘 $$2/3$$，就剩 $$1/2$$。第二张只有 $$1/4$$ 的机会，抽中后乘 $$2/1$$，也得 $$1/2$$。只用刚才打过的两个分数，我们就把选择前的比例找回来了。

对任意数量的候选都可以照做。每一步记录两个数，**这一批的平均分和被选中的那一张的分数**。用前者除以后者，沿途连乘，最后再乘成品的偏好权重。[[2, §3.2、Theorem 12]](#ref_stein)

$$
R=\phi(X_n)\prod_{k=0}^{n-1}
\frac{S_k}{H_{k+1}(X_{k+1})},\qquad
S_k=\frac1K\sum_{i=1}^K H_{k+1}(Y_{k,i}).
$$

这里有个很要紧的细节。平均分 $$S_k$$ 必须来自刚才参与抽签的那批候选。把候选池和选中的编号一起放进概率空间，选择概率里的分母才能精确地约掉。随手另抽一批来估计 $$G_k=P_kH_{k+1}$$，即使估计无偏，也没有这个保证。这个加权恒等式同时处理近似价值和有限候选选择的影响，沿途无须再打分或求导。

有了这个权重，就可以把新画完的图和手里那张比较了。先独立生成一条完整的新路径，再做一次独立提议的 Metropolis Hastings（MH）更新。记新旧路径的权重为 $$R_{\mathrm{new}}$$ 和 $$R_{\mathrm{old}}$$，接受新路径的概率是

$$
\alpha=\min\{1,R_{\mathrm{new}}/R_{\mathrm{old}}\}.
$$

比如新路径的权重只有旧路径的四分之一，就有四分之一的机会换成新图。抽签没中，旧图和它的权重都得保留。这里比较的是整条路径的权重，单看成品得了几分，还缺了沿途那一串比值。[[2, Algorithm 2]](#ref_stein)

<div id="lab-mh" data-diffusion="mh"></div>

<figure class="blog-figure">
  <a href="/images/blog/diffusion_urge_stein/outer_mh.svg"><img src="/images/blog/diffusion_urge_stein/outer_mh.svg" alt="完整提议独立生成，按新旧路径权重依次进行MH更新，拒绝时保留旧路径与旧权重。" width="960" height="680" loading="lazy"></a>
  <figcaption>图 6 · 各条完整提议可以并行生成。做 MH 更新时得依次比较，上一轮留下来的路径就是下一轮的旧路径。图中的权重和抽签结果只作演示。</figcaption>
</figure>

现在就能看出，提议可以彼此独立，同一条 MH 链的相邻输出却可能连着几次都是同一张图。而且只更新有限次，起点的影响也可能还在。要得到彼此独立的输出，可以把整套程序独立运行多次。若还知道完整路径权重的有效上界，也可以对整条路径做拒绝采样，得到独立且精确服从有限网格目标的样本。这里主要讨论预算固定的外层 MH。[[2, Algorithm 2、附录 G.2]](#ref_stein)

<details class="blog-details" markdown="1">
<summary>两张草图的算术，怎样推广到整条路径？</summary>

固定候选池 $$U$$，记平均分为 $$S=K^{-1}\sum_iH(Y_i)$$。第 $$i$$ 张被抽中的概率是 $$H(Y_i)/(KS)$$。现在随便选一个合适的函数 $$f$$ 来统计被抽中的候选，加上刚才的校正因子就有

$$
\mathbb E\!\left[\frac S{H(Y_J)}f(Y_J)\mid U\right]
=\sum_i\frac{H(Y_i)}{KS}\frac S{H(Y_i)}f(Y_i)
=\frac1K\sum_i f(Y_i).
$$

右边每个候选各占一份。再对整个候选池取期望，由于每个候选的边际都服从基础转移，便恢复了按基础转移计算的期望。这个推导从头到尾都没要求候选之间独立。沿时间逐步使用同一个等式，最后乘上 $$\phi(X_n)$$，对路径函数 $$F$$ 得到

$$
\mathbb E_{\widetilde Q}[RF(X_{0:n})]
=\mathbb E_{P_n}[\phi(X_n)F(X_{0:n})].
$$

这个等式对整条路径的统计量成立，当然也包含只看成品的情形。它保证相应的 MH 更新保持目标分布不变。从任意起点走多少步才能接近目标，还需要收敛分析。[[2, Theorem 12]](#ref_stein)

</details>

<h2 id="9-更多去噪步能否不再强迫我们堆更多路径">9. 每张图画得更细，还得同时多画几张吗？</h2>

第 4 节的例子里，每多走一步，就多一次重采样，也多一次丢掉早期构图的机会。换成独立提议后，新的担心是每一步都拿有限个数估计平均分，乘上几百次，误差会不会越来越大？固定总时间 $$T$$，令步长 $$h=T/n$$。中心化候选每步的归一化方差为 $$O(h^2/(K-1))$$。把这部分误差的量级累加 $$n$$ 步，得到

$$
\frac{nh^2}{K-1}=\frac{Th}{K-1}.
$$

步数翻倍时，步长减半，每一步的这项方差约缩到四分之一。合起来，这部分候选带来的噪声反倒小了。另一部分来自 $$H$$ 对未来的误判，也就是前面说的 Bellman 缺陷。多抽候选可以把平均分估得更准，纠正不了打分器本身的误判。[[2, §4]](#ref_stein)

从这个量级估算走到采样保证，还得控制完整路径权重的波动。文献 [[2, Theorem 4]](#ref_stein) 证明，在起点固定、$$H_n=\phi$$、价值有统一的正下界和有限上界、二阶空间导数与噪声系数有界等条件下，**达到指定的有限网格采样精度，所需的完整提议数可以不随去噪步数增长**。这个保证里的常数仍可依赖维数和价值函数的界。

例如做 $$m$$ 次外层更新，加上初始化，要生成 $$m+1$$ 条完整提议，一共打 $$Kn(m+1)$$ 次分。即使 $$m$$ 可以保持不变，去噪步数 $$n$$ 翻倍，打分次数也照样翻倍。

<details class="blog-details" markdown="1">
<summary>同样的打分预算，每步试两个候选够吗？</summary>

固定每条提议的查询预算 $$B=Kn$$，把 $$n=B/K$$ 代回去就有

$$
\frac{Th}{K-1}=\frac{T^2}{B}\frac K{K-1}.
$$

当 $$K\ge2$$，最右边的因子介于 1 和 2 之间。只看这一项，用两个候选已经能达到相同的预算阶。给每步多分几个候选，虽能让更多查询并行，却也意味着少走几步去噪。最后哪种分法更好，还得看其他误差。[[2, §4]](#ref_stein)

这里的目标是离散模型给出的分布。它和连续时间扩散目标之间还有数值误差，须与价值近似误差、有限计算预算下的采样误差分开分析。

</details>

<h2 id="10-实验先看-urge再看-stein">10. 到实验里看看</h2>

<h3 id="urge-experiments">URGE 能把分布采准吗？</h3>

说一张图比另一张画得好，大家未必同意。要检验校正有没有用，最好先找个知道答案的例子。URGE 论文选了一个 30 维、含 40 个分量的高斯混合模型。加上二次奖励，目标分布仍有解析表达。下表节选自原论文 Table 2，两种方法都取引导 $$G=r$$，也都做重采样。[[1, §4.1、Table 2]](#ref_urge)

| 方法 | MMD ↓ | SWD ↓ | 均值误差 ↓ | 协方差误差 ↓ |
| :--- | :--- | :--- | :--- | :--- |
| FK Steering | 0.07 | 0.85 | 4.86 | 198.20 |
| URGE | 0.06 | 0.62 | 3.20 | 181.31 |

四列都是越小越好。前两列 MMD 和 SWD 衡量整个分布的差异。后两列可以把样本想成一团点，分别看中心偏了多远、各个方向散开的程度差了多少。在这组实验里，URGE 的四项误差都更小，其中 SWD 从 0.85 降到 0.62，均值误差从 4.86 降到 3.20。这组样本确实更接近目标，单凭这张表还无法证明采样精确。

<details class="blog-details" markdown="1">
<summary>这组实验用了多少粒子？</summary>

两种方法都用了 8192 个粒子和 500 个离散步，ESS 低于粒子数的 80% 时重采样。原表中的 URGE 结果是 5 个随机种子的平均值。算 SWD 时，可以想象把高维点云向许多方向投影，再比较得到的一维分布。[[1, Table 2、附录 C]](#ref_urge)

</details>

<h3 id="urge相同粒子数下图像有什么变化">同样用 4 个粒子，URGE 画出了什么？</h3>

回到文生图。论文选了 50 个提示词，每个提示词配 3 个随机种子。下表从原论文 Table 4 里挑出同样使用 4 个粒子的三行，这回四列都是越大越好。[[1, §4.3、Table 4]](#ref_urge)

| 方法，均为 4 个粒子 | CLIP ↑ | HPS ↑ | ImageReward ↑ | GenEval ↑ |
| :--- | :--- | :--- | :--- | :--- |
| FK Steering | 0.2901 | 0.2849 | 0.8397 | 0.7200 |
| FK Steering 加梯度引导 | 0.2899 | 0.2839 | 0.7906 | 0.7467 |
| URGE | 0.2997 | 0.2927 | 0.9955 | 0.7800 |

要看书和电脑有没有照要求出现，可以先看 GenEval，它检查物体等提示条件。CLIP 看图文语义是否相符，HPS 和 ImageReward 则是学出来的偏好评分。和 FK Steering 相比，URGE 的 GenEval 从 0.7200 升到 0.7800，ImageReward 从 0.8397 升到 0.9955。这里对齐了粒子数，实际运行时间仍可能不同。

<details class="blog-details" markdown="1">
<summary>采样参数与图 7 的评测范围</summary>

上表用 100 步 DDIM，噪声参数为 1，CFG 强度为 7.5，每隔 20 步重采样。[[1, 附录 C]](#ref_urge)

图 7 另取 10 个提示词，分别在 SD v1.5 和 SDXL 上试了 $$N=2,3,4,6,8$$。URGE 的 ImageReward 在测试范围内一直随粒子数上升。多数配置超过了 FK Steering，例外是 SD v1.5 的 $$N=2$$ 和 SDXL 的 $$N=6$$。这里的分数不能直接和上表 50 个提示词的平均数对照，也没有理由把这段趋势外推到所有任务。

</details>

<figure class="blog-figure">
  <a href="/images/blog/diffusion_urge_stein/urge_particle_scaling.webp"><img src="/images/blog/diffusion_urge_stein/urge_particle_scaling.webp" alt="SD v1.5和SDXL随粒子数增加的ImageReward，URGE在测试范围内持续提升，但不是每个配置都高于FK Steering。" width="1400" height="500" loading="lazy"></a>
  <figcaption>图 7 · 沿横轴增加粒子数，看纵轴上的 ImageReward 怎样变。两个面板分别是 SD v1.5 和 SDXL，评测使用 10 个提示词。</figcaption>
</figure>

下面这两组提示词很有意思。牙刷和单板滑雪板，大小差得很远，容易少画一个。马和长颈鹿，轮廓又有些像，容易把两者的特征画到同一只动物身上。看图 8 时可以先数一数，图里究竟有几个独立的物体？

<figure class="blog-figure">
  <a href="/images/blog/diffusion_urge_stein/urge_image_comparison.html" style="position:relative;display:block;overflow:hidden;aspect-ratio:1680/1430;"><img src="/images/blog/diffusion_urge_stein/urge_image_examples.webp" alt="两组双物体提示词，对比基础 SD v1.5、四粒子 FK Steering 和四粒子 URGE。" width="1680" height="1610" loading="lazy" style="position:absolute;top:0;left:0;display:block;width:100%;max-width:none;height:auto;margin:0;border:0;border-radius:0;transform:translateY(-6.8322981366%);"></a>
  <figcaption>图 8 · 同一组提示词交给基础 SD v1.5、FK Steering 和 URGE。上排是牙刷和单板滑雪板，下排是马和长颈鹿。后两种方法各用 4 个粒子。个别例子能帮我们看懂评分在考什么，整体表现还要回到上表。</figcaption>
</figure>

<h3 id="stein两个中心化候选能省下多少查询">Stein 的两个中心化候选，相当于多少个独立候选？</h3>

第 7 节算出中心化能让平均分更稳定。文献 [[2]](#ref_stein) 在布朗运动实验里直接比较了两种抽法。这里用的 adjusted NESS 衡量归一化常数的估计效率，数值越高越好。它衡量的对象和图像质量、MH 链里有多少个独立样本都不同。[[2, §5.1]](#ref_stein)

<figure class="blog-figure">
  <a href="/images/blog/diffusion_urge_stein/centering_experiment.webp"><img src="/images/blog/diffusion_urge_stein/centering_experiment.webp" alt="中心化两个候选随网格变细效率提高。独立候选需要远大的池才能达到相近的归一化常数估计效率。" width="1032" height="429" loading="lazy"></a>
  <figcaption>图 9 · 左图每步固定两个候选，逐渐增加去噪步数。右图逐渐增加独立候选的个数，看曲线在哪里追上两个中心化候选。</figcaption>
</figure>

看受扰动价值、$$n=192$$ 这一组。两个独立候选只有 31.40%，同样的两次查询，中心化以后是 **92.76%**。要在右图里找到相近的数字，得一路看到 128 个独立候选的 92.38%，以及 256 个的 92.81%。这个例子里，两次查询之间怎么配合，对估计效率的影响相当大。[[2, §5.1]](#ref_stein)

<h3 id="stein完整路径校正贡献了什么">已经用了两点引导，整条路径再校正一次还有用吗？</h3>

Hopper 实验把扩散策略和给动作打分的 critic 都固定住。先找出原策略下分数最高的 10% 动作，再设三个目标，让这组动作分别占 30%、60%、80% 的概率。最后比较实际采到的分数分布和目标分布。这里用 KS 距离，也就是两条累积分布曲线之间最大的竖直距离，越小越好。[[2, §5.2]](#ref_stein)

| 目标强度 | 两点引导，未做外层校正 | 使用 32 条完整提议校正 |
| :--- | :--- | :--- |
| 30% | 0.2174 | 0.0306 |
| 60% | 0.2804 | 0.0697 |
| 80% | 0.4041 | 0.1128 |

表里是八个固定状态的平均条件 KS 距离。拿最后一行来说，目标要求最高分的那组动作占到 80%。加入 32 条完整提议的校正后，KS 距离从 0.4041 降到了 0.1128。采到的动作在固定 critic 下的分数分布确实更接近目标。机器人实际能多拿多少回报，这张表回答不了。[[2, Table 2、附录 H.3]](#ref_stein)

最后，来看看开头那本书。图 10 把四组双物体提示词交给同一个 SD v1.5 模型，改变的是采样方法。可以先找出书，再找电脑，看看哪几张图能让你分别指着这两件东西说出它们在哪里。[[2, §5.3]](#ref_stein)

<figure class="blog-figure">
  <a href="/images/blog/diffusion_urge_stein/image_examples.webp"><img src="/images/blog/diffusion_urge_stein/image_examples.webp" alt="双物体生成示例，对比FK Steering、SVDD、URGE以及两个和四个候选的Stein方法。" width="1110" height="1200" loading="lazy"></a>
  <figcaption>图 10 · 四组提示词下的 FK Steering、SVDD、URGE 和 Stein Guidance。Stein 分别使用两个或四个候选，每张图用 11 条完整提议。图中的粒子方法用 4 个粒子。各列的计算预算没有严格对齐，适合观察具体例子。</figcaption>
</figure>

<h2 id="11-把三件事分开算法就清楚了">11. 电脑旁边那片灰，还要不要接着画？</h2>

如果只能再问打分器两次，我会把同一份噪声一加一减，试着往两个方向各画一步。即使一张已经露出了书角，另一张还看不清，也给后者留一点机会。它们各有多大机会，就按刚才打的两个分数来定。

有意思的是，两张草图只留一张，两个分数却都有用。它们的差告诉我们，随机选出来的下一步平均会往哪儿偏。它们的平均值除以选中那张的分数，又恰好能把这次选择对概率的影响抵消掉。这就是 Stein Guidance 和 URGE 相通的地方，做选择时把沿途的信息留下来，画完还有办法校正。

那么，多给几次计算，到底值不值？如果多画出来的四本书只是同一张草图换了四种封面，增加的是细节上的选择。想多试几种构图，就得让不同的路径有机会各自从头画一遍。

<h2 id="12-研究问题怎样同时实现无导数引导与校正">12. 换一种噪声，这个办法还管用吗？</h2>

<aside class="blog-key-insight" aria-labelledby="research-question" markdown="1">
<h4 id="research-question">只准给候选打分，如何同时做引导和校正？</h4>

能否只查询近似价值函数的数值，既让下一步更常走向高价值的区域，又能算出精确的路径权重，整个过程都无须计算价值函数的梯度、时间导数或 Hessian？

</aside>

对高斯候选，前面已经有了一个答案。把候选和选中的编号一起考虑，同一批函数值就够了。这里的“精确”说的是第 8 节的加权恒等式，有限次 MH 更新仍有采样误差。[[2]](#ref_stein)

再读一遍那段推导。算平均方向时，$$\rho'(z)=-z\rho(z)$$ 是关键。可到了第 8 节，约掉选择概率的那几行里，高斯密度一次也没出现。**如果换掉高斯噪声，或者看着当前草图来决定这一批候选怎么抽，哪些结论还能保住？** 只要每个候选仍有正确的条件边际，那一步消去就依然成立。接下来真正要算的，是新方向是否有用，以及几百步乘下来，路径权重还能不能保持稳定。

<h2 id="参考文献">参考文献</h2>

<p id="ref_urge"><strong>[1]URGE。</strong>Chenyang Wang, Weizhong Wang, Yinuo Ren, Jose Blanchet, Yiping Lu. <em>Simple Approximation and Derivative Free Inference Time Scaling for Diffusion Models via Sequential Monte Carlo on Path Measures.</em> ICML 2026。<a href="https://proceedings.mlr.press/v306/wang26ih.html">正式论文页面</a> · <a href="https://arxiv.org/abs/2605.17850">arXiv</a> · <a href="https://arxiv.org/html/2605.17850v1">HTML 全文</a>。</p>

<p id="ref_stein"><strong>[2] Stein Guidance。</strong>Youheng Zhu, Chenyang Wang, Minshuo Chen, Yiping Lu. <em>Stein Guidance without Gradients: Discretization Uniform Diffusion Inference Time Scaling beyond Particle SMC.</em> 2026。<a href="/files/SteinGuidance.pdf">PDF 全文</a>。</p>

<div class="diffusion-assets">
  <link rel="stylesheet" href="{{ '/assets/css/diffusion.css' | relative_url }}?v={{ site.time | date: '%s' }}">
  <script defer src="{{ '/assets/js/diffusion.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
</div>
