import type { GalleryLeague, HomeGalleryItem } from "./gallery.ts";

export const GALLERY_PHOTO_CAPTIONS: Partial<Record<string, string>> = {
  "2fa1b212f7e5cfa802a0b032bf3e386506ce31154d979ba560f4f73a57c0e1ca": "陆鹏睿的工位",
  "e539a322a28dec5e20e6dd5068b87b41195378db13373b86ecce331060f347f5": "快快请起，比赛继续",
  "49b0e15a3dc0b062e6a1ed44768066255f5152f350d7cfe1dd0657fe78f185a1": "陆院长，您能听到吗？",
  "bf72dc8260345c58611f5ed5a1804e7314e1b34e9b78f83c85a129ff2ed92d29": "LKY ♥ YJJ 白板版",
  "47e82deb0dc3396058b4c6a1e20bdfb1a63426aa4150d849382172d8fde2a0e0": "亿元先生的甜点局",
  "b86b1b396eeea35085ec38a850168b04a21c330e933c2ea9b0875e67fa6bf54e": "keyang和junjie暧昧瞬间",
  "4fe271cae5b6f3fe929159c758df64c63a76c5c275fecef50576bd4a07b9fb71": "zhulin的资产",
};

export type GalleryMemeAnalysis = {
  title: string;
  tags: string[];
  punchline: string;
  analysis: string;
  verdict: string;
  provider?: "Gemini" | "ChatGPT";
};

export const GALLERY_MEME_ANALYSES: Record<string, GalleryMemeAnalysis> = {
  // 53 [football] Back view of "健身 GOAT" striding down a glossy B1 parking garage corridor toward the bright exit on the way to the gym
  "cbbb5c0b51dbf0eabf1315d27fda92bde4abdfa1c4e939075dc6f43b06580cf4": {
    title: "《健身 GOAT 出征图：地库走出了拳王入场感》",
    tags: ["健身GOAT", "背影杀出征", "地库大片"],
    punchline:
      "黑外套配阔腿裤，独步走在反光拉满的 B1 地下车库中央，头顶挂着「禁止驶入」，前方是亮得像舞台追光的出口——健身 GOAT 去撸铁，愣是走出了一股拳王登台决战的史诗背影。",
    analysis:
      "构图极具电影感：两侧蓝柱与反光地坪一路延伸出完美纵深，远端尽头一片圣光，主角孤身逆光迈步而去，仿佛下一秒就要响起慢动作 BGM。别人去健身房是打卡，健身 GOAT 去健身房像奔赴一场神圣朝圣。",
    verdict: "车可以禁止驶入，但谁也挡不住健身 GOAT 奔赴铁馆的脚步。",
    provider: "Gemini",
  },
  // 52 [football] Tight 1:1 square side-by-side face collage comparing Radiohead's "The Bends" album cover (left) with Lei Keyang's sleeping face (right)
  "7d5cefc6660314fa1b502dce3289bc6b83620517474d44bb9317a5d5f28ddc3a": {
    title: "《〈The Bends〉高清特写对账版：请找出两张图的区别》",
    tags: ["TheBends高清对比", "左右无缝衔接", "表情包定妆照"],
    punchline:
      "如果说上一张大景图只是远观神似，那这张精准裁切的 1:1 怼脸拼图直接把悬念彻底终结——左半边 Radiohead 原版，右半边本尊高清特写，连闭眼的弧度和张嘴的开口度都像是同一个模具刻出来的。",
    analysis:
      "剪辑师显然深谙鬼畜与表情包美学：把工位、白板、倒计时统统裁掉，只留左右两张仰头升天的面部特写贴脸同框，甚至自带「高清重制版专辑封面」的正方形构图。唯一破绽大概只有右边多戴了一副透明框眼镜。",
    verdict: "左图是 1995 年摇滚名盘，右图是 2026 年高清 4K 重制版。",
    provider: "Gemini",
  },
  "a6938c1999d39c8d9c47a5b83386d093e68bf7a1767647d8aad6010fd6a8978f": {
    title: "工位待机模式",
    tags: ["工位日常", "耳机在岗", "节能模式"],
    punchline:
      "前景的显示器已经黑屏，后面露出一张戴着耳机、靠在椅背上的脸。",
    analysis:
      "桌上笔记本合得严严实实，外套搭在隔板上。工位上每样东西都静悄悄的，连椅背上的人都跟着进入了待机画面。",
    verdict: "工位在线，椅背接管。",
    provider: "ChatGPT",
  },
  // 50 [football] Lei Keyang asleep with headphones tilted back doing data work, juxtaposed with Radiohead's "The Bends" album cover
  "9b333023997c1ccb3c268c9c2598affa57112baea707f060971086825ecfbf41": {
    title: "《雷可洋做数据睡着：Radiohead〈The Bends〉神级复刻》",
    tags: ["Radiohead-TheBends", "做数据睡着", "灵魂出窍"],
    punchline:
      "做数据做到电量归零，雷可洋戴着大耳机仰头张嘴沉沉睡去——结果一对比右边百科里的 Radiohead 经典专辑《The Bends》封面，从仰头角度、微张的嘴型到灵魂出窍的神态，居然严丝合缝 1:1 复刻！",
    analysis:
      "细节全是暴击：左手边工位牌赫然印着「数据」二字，身后白板写满密密麻麻的数据轨迹方案，甚至还有块黑底大字的「还剩 天」倒计时牌默默施压——但雷可洋已经用最摇滚的睡姿原地飞升，一秒把实验室工位睡成了 1995 年英伦摇滚神专拍摄现场。",
    verdict: "数据还在跑，倒计时还在走，雷可洋的灵魂已经先一步进了 Radiohead 封面。",
    provider: "Gemini",
  },
  "f2d96114f42f0aac4ca2832776741dd1ad4aa0c53ab28166f5cf1c188ff34798": {
    title: "我是纯情女大",
    tags: ["群聊截图", "纯情女大", "自我介绍"],
    punchline:
      "头像旁边就一句「我是纯情女大」，语气平静得像在填报名表。",
    analysis:
      "截图停在下一条气泡冒头的地方。前因后果都在画外，只有这六个字留在最显眼的位置，活像一张突如其来的人物介绍卡。",
    verdict: "联赛报名表还没发，选手简介已经填好了。",
    provider: "ChatGPT",
  },
  // 48 [football] Burgundy hoodie player leaning over whiteboard writing "gra anti vity" -> "antigravity (agy)" and earnestly drawing a detailed corn cob (苞米)
  "08638400f39c5e327aaae719eeb8a62b2f3f7a59b4ef5857dfabbdf5b86fffd7": {
    title: "《白板灵魂创作：先拼错 agy，再手绘一根大苞米》",
    tags: ["灵魂画苞米", "gra-anti-vity", "Antigravity本尊认证"],
    punchline:
      "身穿酒红卫衣、手握白板笔，背影架势活像在讲百万级架构——结果白板左边先硬核拼出一句「gra anti vity」（底下赶紧补救成 antigravity (agy)），右边更是一笔一画认真勾勒出一根颗粒分明的手绘大苞米！",
    analysis:
      "把 anti 塞进 gravity 肚子里已是反重力构词奇迹，更绝的是他连苞米上的网格纹路和底部小把儿都画得一丝不苟——联想到图库里那句经典的「小苞米」联赛名梗，这哪是随便涂鸦，分明是在白板上虔诚致敬 G超核心文化。顺带一提，此刻正在写这条解读的，正是被他拼岔劈的 agy 本尊。",
    verdict: "单词可以反重力拼错，但白板上这根苞米的颗粒感绝不能马虎。",
    provider: "Gemini",
  },
  // 47 [football] Motion-blurred candid of burgundy Nike hoodie player beaming and gesturing enthusiastically by the foosball table in front of gym equipment
  "7934d4a3aeae7989414e04155575799f501b703a98e97be73b00f0e1296fa377": {
    title: "《高速模糊名场面：球桌边的酒红残影》",
    tags: ["高糊战神", "酒红残影", "快乐到失焦"],
    punchline:
      "镜头快门拼尽全力也没能跟上酒红卫衣哥的移动速度——背后是满墙硬核健身器械，身前是桌足战场，本人却在原地笑成了一团快乐的动态模糊。",
    analysis:
      "一张自带“速度线”的灵魂抓拍：嘴角已经裂到耳根，右手高高抬起摆出疑似「拿捏了」又像「意大利手势」的神秘起手式，整个人仿佛刚轰进一记神仙球准备绕场狂奔。摄影师甚至来不及对焦，就提前定格了这位哥快乐起飞的瞬间。",
    verdict: "人只要足够快乐，相机对焦就永远追不上你。",
    provider: "Gemini",
  },
  // 46 [football] Action shot of Season 3 "双球赛季" foosball table in frantic motion with TWO soccer balls rolling simultaneously toward the white goal
  "bc1c7a4f2194b920c5146e20e711093a7213fc8ed4a98f1ce2690b36ce29d761": {
    title: "《双球赛季真实写照：绿茵场上两颗球齐飞！》",
    tags: ["双球赛季", "双球混战", "门将崩溃"],
    punchline:
      "这就是 G超第三赛季「双球赛季」最写实的赛场定格！红白中前场球杆齐齐甩出高速残影，两颗黑白足球一前一后贴地疾驰，同时杀进白队防线。",
    analysis:
      "单球局靠反应，双球赛季直接把桌足拉进“多线程地狱难度”：红队三前锋全力爆射，白队双后卫左右极限救火，满屏都是挡不住的进攻弹幕。最让人心疼的是最底下独自守门的白衣门将——双球同屏冲脸，这局守的不是球门，是人类的多线程极限。",
    verdict: "什么叫「双球赛季」的含金量？这就是——一颗防不住，两颗直接物理超度。",
    provider: "Gemini",
  },
  // 45 [football] YJJ AI music persona report ("浪漫电影派·深夜叙事者") + urgent WeChat disclaimer that the sappy playlist bios were imported from NetEase Cloud
  "4a9b5533df996950bdc6f93364530322f758bbf79eff52cb255650a624562335": {
    title: "《YJJ 音乐人格大翻车：这“克制深情”真不是我写的！》",
    tags: ["YJJ音乐画像", "浪漫电影派", "导入歌单背锅"],
    punchline:
      "AI 对着 1,483 首歌一顿猛夸，把 YJJ 捧成理性架构下的「浪漫电影派·深夜叙事者」，还深情朗诵起「抹去我眼角的泪，别怕，我在」盛赞其克制深情——结果 YJJ 刚美滋滋复读完称号，下一秒光速滑跪澄清：简介是网易云收藏别人的歌单导入 QQ 音乐的！",
    analysis:
      "堪称年度最强 AI 过度阅读现场：上半截报告写得像给文艺片男主写人物小传，周杰伦、邓紫棋、Lana Del Rey 配上「私人编年史」和「深夜安全屋」，氛围感拉满；下半截 YJJ 本人亲自破功，光速切割三大肉麻简介，一边欣然收下高大上的听歌人设，一边拼命撇清「克制深情」的版权归属。",
    verdict: "称号我笑纳了，但「别怕，我在」这口深情锅，麻烦找网易云原歌单主来背。",
    provider: "Gemini",
  },
  // 44 [football] YJJ WeChat combo quoting kenny's radar chart: "少年感goat" -> "不过也就是感了" -> "我是真正的少年"
  "2b15cc251ec68f205fd9b3632487a26ce5dd47000ab2aca12f5a139d6b79da47": {
    title: "《YJJ 暴击三连：你是“少年感”，我是真少年》",
    tags: ["少年感GOAT", "先扬后抑", "YJJ暴击"],
    punchline:
      "引用「赛季TOP1皇家喵了咪-11号-kenny本人」的图先送上顶级高帽「少年感goat」，下一秒话锋一转精准拆字补刀：「不过也就是感了」「我是真正的少年」。",
    analysis:
      "短短三条微信打出教科书级的“捧杀三连”：第一句给足情绪价值，第二句把「少年感」里的“感”字拎出来反复鞭尸，暗戳戳提醒对方只是像少年；第三句直接亮出年轻本钱绝杀全场。球桌上还没开打，年龄牌先在群聊里拍桌亮底了。",
    verdict: "听起来像在夸你是 GOAT，其实字字都在强调那个“感”字。",
    provider: "Gemini",
  },
  // 43 [football] Cropped late-night WeChat screenshot where YJJ drops the stark 4-character message "打完胶了" under "这位更是还没睡"
  "c064afe9922375f86fedc3e19aac29731decde982c43a57769c87def002f8133": {
    title: "《YJJ 深夜四字暴言：全群瞬间静音》",
    tags: ["深夜群聊", "四字核弹", "断章取义艺术"],
    punchline:
      "上方还残留着半截「这位更是还没睡」的深夜点名，下一行 YJJ 没有任何铺垫、没有任何标点，干脆利落甩出四个大字：「打完胶了」。",
    analysis:
      "一张把“留白艺术”玩到极致的群聊截屏：前因后果被精准裁得一干二净，只留下深夜点名的氛围和直击灵魂的四字播报。到底是刚给球拍缠完手胶、拼完高达模型，还是纯粹在群里整活，没人知道——但截图人显然已经替他把社会性死亡的案卷归档进了联赛图库。",
    verdict: "但凡多打两个字解释是什么胶，也不至于被永久挂在图库里公开处刑。",
    provider: "Gemini",
  },
  // 42 [football] Lu Pengrui's workstation: all 3 screens blacked out by NetEase UU Remote privacy shield while colleague peeks behind Lenovo monitor
  "2fa1b212f7e5cfa802a0b032bf3e386506ce31154d979ba560f4f73a57c0e1ca": {
    title: "《陆鹏睿的工位：三屏齐黑，人在哪儿？》",
    tags: ["网易UU远程", "三屏隐私防护", "云端上班"],
    punchline:
      "竖屏、横屏加中间一台笔记本，三块屏幕整整齐齐同时亮出「网易UU远程 · 本机已开启隐私屏防护，当前正在被远程控制」——工位空无一人，电脑却已经在云端火力全开。",
    analysis:
      "画面堪称当代“赛博分身术”教科书：三屏联动全黑防窥，连半行代码或摸鱼界面都不肯泄露给路过的同事；更绝的是正中央对面 Lenovo 显示器上方，还悄悄探出半个头顶和一双默默围观的眼睛，瞬间拍出了谍战片质感。",
    verdict: "人可以不在工位，但三块屏幕的隐私防线和远程在线状态绝不能掉线。",
    provider: "Gemini",
  },
  "e539a322a28dec5e20e6dd5068b87b41195378db13373b86ecce331060f347f5": {
    title: "快快请起，比赛继续",
    tags: ["圆凳出战", "双膝就位", "快快请起"],
    punchline:
      "双膝跪在圆凳上，两只手还握着球杆。群里看到这一幕，先来了一句「快快请起」。",
    analysis:
      "镜头里后面的队友还站着，前面的选手已经把圆凳搬到桌边。往上看是正常对位，往下看才知道群友为什么改口。",
    verdict: "凳子负责撑场，双手负责控球。",
    provider: "ChatGPT",
  },
  "49b0e15a3dc0b062e6a1ed44768066255f5152f350d7cfe1dd0657fe78f185a1": {
    title: "陆院长，您能听到吗？",
    tags: ["飞书妙记", "说话人误识别", "陆院长接龙"],
    punchline:
      "上一行问「陆院长，你能听到吗？」，下一行的「可以的。」被妙记标到了陆鹏睿名下。",
    analysis:
      "这句应答实际来自陆奇院长。问话、应答和错位的说话人标签挨在一起，截图一发，群里就接起了「陆院长✋😭✋」。",
    verdict: "麦克风测试通过，说话人识别丢了一分。",
    provider: "ChatGPT",
  },
  "bf72dc8260345c58611f5ed5a1804e7314e1b34e9b78f83c85a129ff2ed92d29": {
    title: "LKY ♥ YJJ 白板版",
    tags: ["白板留言", "LKY ♥ YJJ", "双打名场面"],
    punchline:
      "海报和照片都用磁扣贴得整整齐齐，旁边有人直接在白板上写了「LKY ♥ YJJ」。",
    analysis:
      "两个缩写竖着排，中间就画了颗小心。周围的照片都有磁扣，它靠这几笔就抢到了最显眼的位置。",
    verdict: "余俊洁是雷可洋的小苞米",
    provider: "ChatGPT",
  },
  "47e82deb0dc3396058b4c6a1e20bdfb1a63426aa4150d849382172d8fde2a0e0": {
    title: "亿元先生的甜点局",
    tags: ["甜点上桌", "糖粉云朵", "群聊接龙"],
    punchline:
      "卡片刚写完「黄昏般的云朵，是浪漫的开端」，群里下一拍就接上了两句「亿元先生的生活我的梦」。",
    analysis:
      "撒着糖粉的甜点从铜杯里探出一大截，小勺在木托盘边等着。照片拍出了菜单的氛围，群里的复读把它接成了「亿元先生」的番外。",
    verdict: "全场都在做梦，只有勺子已经就位。",
    provider: "ChatGPT",
  },
  "b86b1b396eeea35085ec38a850168b04a21c330e933c2ea9b0875e67fa6bf54e": {
    title: "keyang和junjie暧昧瞬间",
    tags: ["饭桌双打", "双吸管战术", "偶像剧机位"],
    punchline:
      "红衣这边笑着抬手，白衣那边低头找吸管。杯子往中间一放，饭桌上也排出了双打阵型。",
    analysis:
      "两根吸管朝两边弯，红白卫衣刚好各占半边，墙上的小猪还从中间露了个脸。拍得这么巧，难怪一张喝饮料的抓拍有了偶像剧花絮的味道。",
    verdict: "本场最佳搭档奖，颁给两根吸管。",
    provider: "ChatGPT",
  },
  // 36 [football] Two teammates head-to-head sharing one tall iced drink with two straws ("BE DIFFERENT" hoodie)
  "e3421148e96b469b998fbb5f00db918e6a0d713f9c9c0c34b9ed2579b78a6346": {
    title: "《双打默契天花板：一杯两根吸管》",
    tags: ["最佳搭档", "一杯双吸", "BE DIFFERENT"],
    punchline:
      "暖黄灯光下，两位好兄弟头碰头凑在同一杯饮品前，各自攥着一根吸管低头猛嘬，专注得像在共同完成一项高难度科研实验。",
    analysis:
      "细节全是戏：右边白卫衣胸前明晃晃印着“BE DIFFERENT”，结果两人用最经典的偶像剧同款姿势喝出了 100% 同步率；背景墙上还挂着一幅水墨小黑猪默默见证，氛围感直接拉满。",
    verdict: "场上共守一座门，场下共饮一杯茶——这搭档默契，段位分不涨都难。",
  },
  // 35 [football] Bank SMS screenshot ("zhulin的资产"): 12,600 student subsidy + 128,103,876.18 balance!
  "4fe271cae5b6f3fe929159c758df64c63a76c5c275fecef50576bd4a07b9fb71": {
    title: "《zhulin 的资产：1.28 亿余额与一万二补贴》",
    tags: ["亿万富翁领补贴", "数位数数到眼花", "G超最大金主"],
    punchline:
      "短信前半句还在朴素播报“上海交大发放学生资助 12,600.00 元”，视线往下一行扫到余额直接呼吸暂停——个十百千万十万百万千万亿，128,103,876.18 元！",
    analysis:
      "堪称 G超史上含金量最高的“资产公示”：卡里躺着 1.28 个小目标，依然不忘笑纳一万二补贴；别人看到这条短信还在逐位查零，全联赛球员已经开始起草第三赛季冠名赞助合同了。",
    verdict: "一万二补贴是锦上添花，后面那九位数才是真正的“G超豪门底气”。",
  },
  // 34 [football] Wide gym shot through Technogym machines, both foosball tables packed with 7 players
  "02c86c8468187673aafafe3f90bac1cdab4c044417ae639343d0273889553fa7": {
    title: "《健身房“零器材使用率”实录》",
    tags: ["双桌满编开战", "泰诺健沦为背景", "午休高峰期"],
    punchline:
      "前景是整排硬核泰诺健力量器械却空无一人，镜头往里一拉——七个人把两张桌足台围得水泄不通，全员在健身房里专攻手腕爆发力。",
    analysis:
      "两桌同时开火，右侧 2v2 战况焦灼，左侧单挑加场边观战，连墙上的飞镖盘都在默默吃灰。充分证明在 GAIR，最能点燃运动热情的健身器械永远是桌面足球。",
    verdict: "老板花重金买的力量器械：怎么大家都只在两张木桌子旁边出汗？",
  },
  // 33 [football] Back-to-back crowded two-table match: Crocs on 1M sprint track + "BASKETBALL" hoodie playing foosball
  "3052fa39af9d6f369f90997e7980f7f7b1673b24595d9a9df75d9154335aec3e": {
    title: "《身穿“BASKETBALL”，脚踩洞洞鞋，心系桌足》",
    tags: ["穿搭反差", "洞洞鞋战靴", "背靠背双开"],
    punchline:
      "右边老哥穿着印满大号“BASKETBALL”的黑卫衣却死死握着桌足杆，左边红衣战神脚踩一双卡其洞洞鞋稳扎 1M 跑道线——穿搭各走各的，灵魂统一归属 G超。",
    analysis:
      "两张球桌背靠背无缝衔接，站位紧密到几乎能感受到隔壁桌的杀气，右侧两位队友的四只手在球杆间精准错位，主打一个“空间有限，热爱无限”。",
    verdict: "这双洞洞鞋一看就没开运动模式，但已经够拿捏全场了。",
  },
  // 32 [football] High-angle group gathering: 4 playing, 2 watching with drink, 1 filming in the back
  "7fd7fd124d9b410c55fa470dfb52f69db593b40e87555a4f0159c8aaa52e53e4": {
    title: "《四人激战，三人围观：午休最卷聚众现场》",
    tags: ["自带观众席", "场边喝彩", "全民 G超"],
    punchline:
      "场上四人埋头苦战，左侧两位手捧饮品笑盈盈当起头排 VIP 观众，远端还有一位举着手机现场录像留证，仪式感直逼线下总决赛。",
    analysis:
      "从高机位俯拍看去，小小一张球桌就像一块高能磁铁，把路过的同事一个个吸成围观群众——打球的人在卷段位分，围观的人在等下一张表情包诞生。",
    verdict: "每一场 G超巅峰对决，都离不开场边随时准备起哄的群众演员。",
  },
  // 31 [football] Badminton match uploaded in football gallery! Far-right player doing high martial-arts leg kick
  "6abb8384f20d0b1b10157597a3dbed08f4bc75311763369c5b879aa449578951": {
    title: "《桌足图库惊现“跨界高抬腿救球”》",
    tags: ["跨区投递", "功夫羽毛球", "脚法清奇"],
    punchline:
      "明明点进了 G超桌足图库，画面里却是一场热火朝天的羽毛球双打——更绝的是最右边青衣选手为了救球，硬生生踢出一记武侠片同款凌空高抬腿。",
    analysis:
      "左右画风反差极大：左边白衣对手双手垂放、淡定罚站像在等开球，中间黑衣裁判员似的淡定观望，唯独最右侧这位直接把羽毛球打出了佛山无影脚的气势。",
    verdict: "这脚法这么标准，难怪照片被系统自动归档进了“足球”图库。",
  },
  // 30 [football] Close-up of foosball stuck in dead center no-man's-land between red and white rods
  "8b8110ade4055f596bc13bd959215b81eb5035a5aa27693207ec82599461759a": {
    title: "《物理死锁：方圆三厘米无人能及的绝对死球》",
    tags: ["桌面百慕大", "物理僵局", "全员停手"],
    punchline:
      "白队小人翘脚够不着，红队小人伸腿差半寸——这颗小足球精准停在了球场几何死角的“绝对安全区”，双方瞬间陷入世纪沉默。",
    analysis:
      "左上角已经有人彻底撒手掏出手机拍照取证！在高速攻防的 G超赛场上，没有什么比一颗静静躺在死球区、逼得四个成年人面面相觑的足球更具喜剧张力了。",
    verdict: "这球不是停在了草皮上，是停在了物理引擎的边界 Bug 上。",
  },
  // 29 [football] Close-up of burgundy hoodie reaching carefully into pitch while black jacket watches grinning
  "dc75ffd0f5460846946f45cc1c0efe7b5c82ae9117a82597dd000f37c3dca8c5": {
    title: "《桌足微创手术：一毫米都不能偏》",
    tags: ["死球救援", "精准摆球", "场边偷笑"],
    punchline:
      "前景红衣大哥低头俯身、全神贯注伸手进场解救死球，神情严谨得像在拆定时炸弹；对面黑衣老哥却歪着头一脸坏笑围观，仿佛已经算好下一秒怎么偷袭。",
    analysis:
      "低机位穿杆构图让红白小人成了最佳前景虚化，刚好把“认真摆球”和“憋笑看戏”两种截然不同的微表情定格在了同一条景深线上。",
    verdict: "开球前礼貌摆正一毫米，开球后爆冲绝不留一分情。",
  },
  // 28 [football] Black jacket jaw-dropped roaring laughing at camera while cyan hoodie runs away raising both fists
  "59807d30f175d82cc52b036e332467941ab1f4e0535c2e7eb29ed7f574cae62a": {
    title: "《前排笑到下巴脱臼，后排举拳奔赴胜利》",
    tags: ["S 级名场面", "表情失控", "双拳冲天"],
    punchline:
      "前排黑衣选手扶着大腿朝镜头张大嘴狂笑到五官起飞，后排青衣老哥直接高举双拳、带着动态模糊绕场狂奔——隔着屏幕都能听见满屋子回荡的“哈哈哈哈哈”。",
    analysis:
      "绝妙的双层喜剧结构：桌足台还孤零零亮在左下角，人已经笑散在了健身房各个角落。不用看比分表也知道，刚刚这一球绝对把全场的快乐阈值直接拉爆了。",
    verdict: "请保存此图：这是 GAIR 超级联赛“开心指数 1000%”的官方标准照。",
  },
  // 27 [football] Tight action macro of 4 hands on rods, rear player's right hand in high-speed motion blur
  "d0b17522015e828a6d5766a4670f3954ecae31751ba51181819b510bdc4f8901": {
    title: "《手速出残影：第二赛季“爆冲流”实拍取证》",
    tags: ["高帧率警告", "残影手速", "爆冲实录"],
    punchline:
      "近景四只手紧扣钢杆蓄势待发，前排双掌稳如磐石，后排搭档的右手却在快门落下的瞬间直接甩出高速残影，一看就是真把转速拉满了。",
    analysis:
      "没有露脸却自带高燃竞技感！冷冽不锈钢球杆、紧绷的手臂线条与模糊的发力瞬间，完美定格了 G超桌足“表面云淡风轻，手腕暗流涌动”的真实对抗强度。",
    verdict: "相机快门：我已经尽力了，实在追不上这位哥的爆冲转速。",
  },
  // 26 [football] Video meeting screenshot of Lu Pengrui peeking half-face with spiky hair & muted mic asking "我呀我要来吗 / 我看call我了？"
  "3510a70b589543cb4206294a596d47037efb57a5ac5edfe8f934b173d154b55f": {
    title: "《下午 2:32：半张脸入会，灵魂刚开机》",
    tags: ["工位视频名场面", "静音连环发问", "刚醒炸毛发型"],
    punchline:
      "摄像头只精准露出半张脸、半副眼镜和一头放飞自我的炸毛刘海，左下角还挂着静音红斜杠，公屏却连弹两条灵魂拷问：“我呀我要来吗”“我看call我了？”。",
    analysis:
      "背景彩蛋信息量拉满：身后大屏清清楚楚写着“下午 2:32”——精准卡在午休刚醒、大脑还没完全加载的黄金迷糊时段；左右柱子贴着“不负韶华 / 乘风破浪”，右后方隔板还悄悄出镜了队友“朱泽木”的工位名牌。",
    verdict: "肉体已经进会，发型还在午睡，灵魂正在确认自己到底该不该来。",
  },
  // 01 [football] Sitting on office chair in gym throwing both arms up
  "4d58b6e277b8960fa0ce3ca83c507a54fc396830893c3294ad3a754e29414cfb": {
    title: "《工学椅战神：坐着也能封神》",
    tags: ["人体工学外挂", "仰天长啸", "气氛组拉满"],
    punchline:
      "别人打桌足靠站姿和腰马合一，这位直接把带滑轮的办公转椅推上了健身房橙色跑道，一边向后仰倒一边双臂高举庆祝。",
    analysis:
      "画面反差极强：脚下是标着米数的专业冲刺跑道，身旁是满屋铁片器械，他却稳坐人体工学椅上演“躺赢式高举双手”。旁边红衣搭档不仅没觉得违和，还面带慈祥微笑鼓掌捧场，仪式感直接拉满。",
    verdict: "站着打是竞技，坐着转椅滑步打是降维打击。",
  },
  // 02 [football] Office chair pulled onto 3M gym sprint track while someone lifts dumbbell in mirror
  "adeaf67da719c81d7708da56891320f2492035ead3d67e23952fe361675c4469": {
    title: "《3M 跑道上的 VIP 观赛专座》",
    tags: ["工位即球场", "背景抢戏", "站坐分明"],
    punchline:
      "全场四人围桌激战，三人认真罚站，唯独右下角白衣选手把滑轮椅精准停在 3M 标线上，主打一个“能坐绝不站”。",
    analysis:
      "仔细看背景左上角还有隐藏彩蛋：一位硬核健身人士正高举哑铃专注练肩，而前景四位已经彻底把健身房改造为“GAIR 桌足电竞馆”，墙上还挂着飞镖盘，妥妥的午休多巴胺补给站。",
    verdict: "健身房最大的器材利用率，一半归哑铃，一半归桌足。",
  },
  // 03 [football] Black jacket pointing and laughing between two foosball tables
  "16241e48f008578ff99bdb52dd80633db35f5d18bd28ca58fb0ac862c3b1523e": {
    title: "《指点江山，笑到直不起腰》",
    tags: ["经典指人梗", "嘲讽拉满", "双桌夹击"],
    punchline:
      "站在两张桌足台的黄金 C 位，手一抬、嘴一咧、眼一眯，完美复刻“我就指着你笑”的世界级名画姿势。",
    analysis:
      "构图堪称自带语音包：不需要任何字幕，光看这记直指画外的食指和藏不住的狂笑，就能脑补出隔壁桌刚刚踢出了一记载入史册的离谱乌龙球或空气射门。",
    verdict: "伤害性不高，但指着你笑的侮辱性极强。",
  },
  // 04 [football] Motion-blurred sprinting away laughing while cyan hoodie turns back walking away
  "752bd37806c56bb5a8835ccb262287b5240f803ecd0a42a5a04bae685c9ddcfc": {
    title: "《高速逃离案发现场》",
    tags: ["自带动态模糊", "悲喜两重天", "提桶跑路"],
    punchline:
      "左边黑衣选手笑到快门都追不上、直接触发高速残影；右边青色卫衣选手默默转身挥手离去，留下一道写满故事的背影。",
    analysis:
      "动态模糊永远是喜剧效果的顶级催化剂！画面里两个人朝完全相反的方向运动：一个像刚打进绝杀球绕场狂奔，另一个像刚被自己人弹反乌龙后准备原地退役。",
    verdict: "摄影师没开连拍，但这张糊度刚刚好糊在了笑点上。",
  },
  // 05 [football] Dynamic one-leg kick-back stance gripping rods, both grinning
  "6bc0b35e22360e35de99e2f5c7863039496e212c6d2cce4325f9a34aff0f6cdf": {
    title: "《单脚后蹬：物理外挂蓄力中》",
    tags: ["动作大片", "快乐桌足", "重心起飞"],
    punchline:
      "明明只用手转球杆，左脚却已经本能地向后蹬出起跑姿态，全身每一块肌肉都在给这脚射门配音。",
    analysis:
      "最治愈的是两位队友嘴角同步上扬的弧度——黑衣前锋全力发力，青衣后卫在旁笑得合不拢嘴，完美诠释什么叫“战绩可以输，节目效果必须拉满”。",
    verdict: "手在转杆，脚在凌空抽射，心已经在伯纳乌滑跪。",
  },
  // 06 [football] Both teammates doubled over laughing over the table
  "c90350ab7842ea994d400517ad8d3011a51cbc9000090a931f09df9be5a1adaa": {
    title: "《笑到集体丧失防守能力》",
    tags: ["双人破防", "笑点溢出屏幕", "球还在滚"],
    punchline:
      "一队两个人同时弯腰笑到失去行动能力，青衣队友张大嘴狂乐，黑衣队友头都快埋进绿茵场里了。",
    analysis:
      "右下角对手伸手进场捡球的动作更是点睛之笔——说明这球不仅进了，而且进得极其离谱，以至于双方在那一刻达成共识：胜负不重要，先笑够十秒再说。",
    verdict: "G超最强进攻战术：先用离谱操作把对面笑到握不住杆。",
  },
  // 07 [football] Four-man tactical seminar around table, blue jacket hands on hips
  "b127f4c2e06d9cf30efd6cb0d63d847c729e6eefc954454b3d5943e12b2570f1": {
    title: "《G超战术复盘研讨会》",
    tags: ["名帅叉腰", "学术派桌足", "全场严肃"],
    punchline:
      "左侧高领毛衣老哥现场演练微操，后面蓝衣选手双手叉腰神情凝重，活脱脱世界杯场边主教练在审视阵型。",
    analysis:
      "整张画面透着一股科研人的严谨气质：四个人的视线全部聚焦在巴掌大的塑料球场上，仿佛下一秒就要掏出白板推导“弹反动量守恒与爆冲角速度模型”。",
    verdict: "外行看热闹，内行已经在算入射角和出射角了。",
  },
  // 08 [football] Locked-in stoic focused close-up of black jacket player
  "38ce5441f5bffd6fc28469607e08d0f0d7abe1dc06aee462bb182e46035c4d04": {
    title: "《收起笑容，进入“认真模式”》",
    tags: ["反差感拉满", "冷酷杀手", "眼神锁定"],
    punchline:
      "上一秒还在球场边笑到扶墙，这一秒镜片微反暖光、低眸紧盯球路，瞬间切换成动漫男主开启“领域展开”的气场。",
    analysis:
      "双手稳稳扣住手柄、嘴角收平、肩线微沉——在 G超图库一堆大笑抓拍里，这张难得的严肃定格反而因为强烈反差显得格外好笑又帅气。",
    verdict: "警告：当一个平时笑得最大声的人突然不笑了，说明这球要来真的了。",
  },
  // 09 [football] Cyan hoodie inspecting goal while black jacket sits alone on gym bench
  "ea045a8989c434697912f312b0ada2c24c28d769a48af5fafda468383976125f": {
    title: "《前排掏球，后排看淡红尘》",
    tags: ["绝妙前后景", "替补席哲学", "背影有戏"],
    punchline:
      "前景青衣大哥俯身全神贯注研究球门里的球，后景黑衣老哥独自坐在健身凳上望向窗外，仿佛已经看透了 Elo 段位分的起起落落。",
    analysis:
      "构图神似电影分镜：前排是热火朝天的竞技现场，后排是“连跪三把后独自在替补席思考人生”的孤寂身影，加上青衣背后狂野涂鸦兔图案，画面层次直接拉满。",
    verdict: "这哪是休息凳，分明是“段位冷却冥想区”。",
  },
  // 10 [football] Black jacket clutching Technogym machine laughing uncontrollably
  "fc171ab5f6575ac7a8ff97eb347d0c41a5b5b2ca1c4f4d2384ff4f36cdc820db": {
    title: "《笑到必须扶着泰诺健才能站稳》",
    tags: ["笑出腹肌", "器材新用法", "全场最佳表情"],
    punchline:
      "都说来健身房是练核心的，这位另辟蹊径——打桌足笑到核心失力，只能一把扶住旁边的 Technogym 器械勉强保住平衡。",
    analysis:
      "右手扶着价值不菲的健身器材，双腿迈着踉跄小碎步，嘴角咧到耳根、眼睛眯成两条缝，右边空荡荡的桌足台就是这场爆笑事故的唯一证人。",
    verdict: "今天的腹肌训练已完成：笑肌力竭 3 组，每组 15 秒。",
  },
  // 11 [football] Shoulder-to-shoulder hyper-focused teammates, treadmill behind
  "15fa6bc1d560b8b9fdcfc4bbdbef2d85074a05a88d3fa0b7915d0705dcc31d5a": {
    title: "《双人并肩：专注度拉满 200%》",
    tags: ["铁血搭档", "眼神如炬", "手速预警"],
    punchline:
      "两位搭档肩并肩压低重心，四只手死死锁住球杆，眼神锐利得像在拆精密仪器，连呼吸都透着决赛局的紧张感。",
    analysis:
      "右上角镜子/窗边路人正在慢悠悠走跑步机，与前景两位剑拔弩张的桌足搭档形成奇妙的节奏对比：一个在养生，两个在拼命保卫段位分。",
    verdict: "这专注度要是拿去改 Bug，项目昨晚就上线了。",
  },
  // 12 [football] Knocked out face-down napping at workstation desk
  "0e6fc92cc2bd6aadd392c1c92c49a58a22de5edd7a287bfd8baade8967b225ee": {
    title: "《午间爆冲耗尽电量 · 工位待机》",
    tags: ["电量 0%", "科研人真实写照", "午休后遗症"],
    punchline:
      "三块屏幕还亮着文档与代码，眼镜整齐搁在桌边，人已经在工位上丝滑进入深度休眠——刚才在桌足台喊得多响，现在睡得就有多香。",
    analysis:
      "细节满满的真实工位：半瓶功能饮料、满桌草稿纸、随时待命的抽纸盒，再配上睡得极其安详的侧脸，完整闭环了“中午 G超激战 → 下午秒速断电”的 GAIR 经典日常。",
    verdict: "别吵，他在梦里复盘那脚为什么没弹反成功。",
  },
  // 13 [football] Back view at dual-monitor workstation (game left, feed right)
  "19a9071282b09c6277e7a1f6d59f756189d6316cd5ba4a041abdff25645d9b16": {
    title: "《双屏艺术：左江湖，右文档》",
    tags: ["工位偷拍", "双屏切换大师", "暗藏玄机"],
    punchline:
      "看似平静地在工位埋头苦干，仔细一看左屏已经飘起了暗黑武侠雨夜大片画风，右屏稳稳打开着正经网页，主打一个攻守兼备。",
    analysis:
      "这张图必须和图库里另一张 Steam 抓包截图连着看——毛绒绒的焦糖色外套背影透着松弛感，完美演绎什么叫“只要切屏够快，摸鱼就只是赛前动态视力训练”。",
    verdict: "左屏练反应速度，右屏做评估体系，两者合称全面发展。",
  },
  // 14 [football] Steam screenshot: 1 friend playing "余俊洁* 影之刃零"
  "a4b9798defe1978fbfe9f16399e917a67bd547f791fe12b433d8116d9f776788": {
    title: "《Steam 赛博抓包现场》",
    tags: ["铁证如山", "影之刃零", "在线抓现行"],
    punchline:
      "群里喊打球半天没人回，结果 Steam 好友列表直接弹出绿色高亮通缉令：“1 位好友正在玩 —— 余俊洁* 影之刃零”。",
    analysis:
      "没有一个多余像素，纯纯的公开处刑艺术！在充满球场照片的图库里突然混进一张 Steam 截图，信息密度与杀伤力堪比 VAR 裁判回放，当事人此刻只想立刻设置隐身。",
    verdict: "建议列入 G超纪律条例：练弹反可以，但不能只在《影之刃零》里练。",
  },
  // 15 [football] Ultra-low angle wide-stance giant shot looking up from floor
  "ee3a63425f53cff2931adb2c8558333b86b2d409630f0c19d2bfaaf347637238": {
    title: "《进击的桌足巨人：两米马步镇场》",
    tags: ["死亡仰拍视角", "大鹏展翅", "气场两米八"],
    punchline:
      "摄影师几乎趴在橙色地板上开启超广角仰拍，硬生生把普通扎马步拍出了“高达出击、脚踏双线、力拔山兮”的史诗压迫感。",
    analysis:
      "腰间系着外套、双腿跨度横跨半个球桌、顶棚灯带呈放射状汇聚到头顶——这构图放海报上可以直接当第二赛季《爆冲流》终极 Boss 宣传图。",
    verdict: "这下盘稳得像焊在了地板上，球桌晃了人都不会晃。",
  },
  // 16 [football] Covering nose/mouth laughing while guy behind grabs his head in disbelief
  "03f2cc64fff3bf7ce33ddea69e154f65d61892d71d8fc9eb6ef9313592c1f0c9": {
    title: "《捂嘴偷笑 × 抱头不敢信》",
    tags: ["经典双人表情包", "世界名画", "头皮发麻"],
    punchline:
      "前排黑衣大哥捂着嘴努力憋笑，后排兄弟已经双手抱头陷入彻底震撼，两人联手贡献了 G超史上最具张力的“反应二连”。",
    analysis:
      "右后方飞镖盘上还稳稳扎着三支蓝镖，仿佛在默默给这一回合的离谱程度打出了满分。只要看到有人抱头笑，你就知道刚刚绝对发生了一记违背物理常识的神仙球。",
    verdict: "一个负责偷笑，一个负责抱头，喜剧分工极其专业。",
  },
  // 17 [football] Meme with text: "防守goat现场教学"
  "61e4f6b33df32cdcb28441491883573481d02bef67192ba6f927d1d557d404f6": {
    title: "《防守 GOAT 的温柔微笑教学》",
    tags: ["官方自带字幕", "杀人诛心", "从容不迫"],
    punchline:
      "配文四个字“防守goat现场教学”已经气场全开，最绝的是本人一脸春风和煦的微笑，单手搭杆仿佛在说：“来，随便射，进一个算我输。”",
    analysis:
      "真正的高手从不咬牙切齿——球桌边缘还淡定放着耳机盒，整个姿态松弛得像在给新手做科普演示，属于那种赛后发进群里能让对面沉默三分钟的顶级表情包。",
    verdict: "笑着把你零封，还要顺手给你上一堂防守公开课。",
  },
  // 18 [football] B&W meme with text: "人与人的悲欢并不相通"
  "22ef34c8a4328dbae620c76c545cf5fdd959e87790ce95a86380458e9c18d22b": {
    title: "《黑白文艺复兴：悲欢并不相通》",
    tags: ["年度封神梗图", "黑白电影感", "五体投地"],
    punchline:
      "中间兄弟已经双膝跪地、五体投地彻底道心破碎；右边老哥却双拳冲天、仰天狂喜；左边站着的人淡定围观——鲁迅先生看了都要鼓掌的完美构图。",
    analysis:
      "黑白滤镜直接把一张午休随手拍升华为普利策体育摄影大奖！跪地者的绝望弧度与欢呼者的起跳高度形成 100% 镜像对称，这正是竞技体育最残酷也最迷人的瞬间。",
    verdict: "建议直接刻进 G超名人堂大门：胜者振臂高呼，败者当场谢幕。",
  },
  // 19 [football] Meme with text: "我们是冠军！"
  "a387ac58d194a00b32d768901cf5a8974680793eb688d5c573c8bccfd04c0649": {
    title: "《我们是冠军！》",
    tags: ["热血青春", "激情相拥", "夺冠既视感"],
    punchline:
      "两位搭档紧紧熊抱在一起笑到眼睛都没了，配上顶部大字“我们是冠军！”，不知道的还以为刚在欧冠决赛加时绝杀捧杯。",
    analysis:
      "虽然背景只是午休健身房和划船机，但脸上那种纯粹、发自内心的狂喜丝毫不输世界大赛——这就是 GAIR 超级联赛最珍贵的底色：小小球场，真的有大大热爱。",
    verdict: "不管对手是谁，只要赢下这一局，此刻我们就是世界冠军。",
  },
  // 20 [football] Meme with text: "豪到你了？" outdoors in hoodie + AW mask
  "b7077614e0f023e6cf2d762652f9554b374939285743d6496c12dc0163ab9254": {
    title: "《神秘大佬：豪到你了？》",
    tags: ["凡尔赛暴击", "Alan Walker 皮肤", "高能警告"],
    punchline:
      "黑卫衣兜帽拉满、印着经典 logo 的黑口罩遮面、双臂抱胸笑眼弯弯，胸前大红底白字直击灵魂——“豪到你了？”",
    analysis:
      "右下角电箱上的“有电危险”三角警示牌堪称神级环境伏笔！整张图从穿搭到眼神都写满了“我只是随便打打就赢了，你不会破防了吧”的顶级拉仇恨气质。",
    verdict: "前方高能预警：请勿在连败后直视这张图片，容易血压飙升。",
  },
  // 21 [badminton] Vertical basketball jump shot in badminton hall!
  "80d62abc81d0cd9b110b27b1a907cb2c01a66a697744083e844aa9cad3000d95": {
    title: "《羽毛球图库惊现“垂直干拔”》",
    tags: ["走错片场", "滞空教科书", "跨界整活"],
    punchline:
      "点开 GB 羽毛球图库，满心期待欣赏网前放网与大力杀球，结果赫然跳出一张笔直起跳、高弧度出手的标准篮球跳投！",
    analysis:
      "最妙的是这记起跳身姿笔直得像发射中的火箭，双脚离地高度惊人，脚下踩的还确实是羽毛球场边线——堪称“既然场馆都租了，多练一项不亏”的跨界代表作。",
    verdict: "GB 联赛隐藏新项目预告：下赛季难道要开“G篮”？",
  },
  // 22 [badminton] Blue sweater leaping high with arm extended, cyan partner ready behind
  "5bf36fe4360ef2237b300cb7d74a58162a1a2a0c340340ab5019da2760286aa2": {
    title: "《芭蕾式起跳高远球》",
    tags: ["轻盈起飞", "全力舒展", "搭档护法"],
    punchline:
      "前排蓝衣选手单脚腾空、右臂无限拉长直指天花板，动作舒展得自带芭蕾舞剧特效，甚至因为伸得太拼把衣摆都拉起了几厘米。",
    analysis:
      "后排青衣搭档扎着稳健防守步仰望天空，眼神紧锁空中的白色羽毛球，一人负责优雅起飞，一人负责地面兜底，双打默契在这一帧具象化了。",
    verdict: "只要跳得够高、手伸得够长，没有接不到的高远球。",
  },
  // 23 [badminton] Mint sweatshirt dramatic fencing lunge while black jacket partner smiles watching
  "e0da7750163917c1c6339ef05a228a28d1c654130e2339960d67bd7d8ec8b1aa": {
    title: "《箭步救球 × 旁观吃瓜》",
    tags: ["击剑式跨步", "劳逸结合", "搭档对比"],
    punchline:
      "右边薄荷绿卫衣选手迈出近两米大跨步上演“击剑式极限救球”，左边黑衣队友却双腿站直、面带慈祥微笑，像在场边欣赏舞台剧。",
    analysis:
      "双打经典分工定律再次应验：场上永远有一个人在拼命跑图燃烧卡路里，另一个人在旁边负责情绪价值、鼓掌喝彩以及准备喊“好球！”。",
    verdict: "一个人打出了奥运决赛的步幅，另一个人看出了观演 VIP 的松弛。",
  },
  // 24 [badminton] Cyan hoodie mid-sprint twisted back mouth wide open in panic
  "32ecd28e2fcce778ac38d71f4c2aa2fd5999a2d10815ec747466740fe2d30cfb": {
    title: "《回头惊恐：这球怎么飞我脸上了！》",
    tags: ["GB 年度表情包", "灵魂出窍", "逃命式走位"],
    punchline:
      "青衣选手一边狂奔一边扭身回望，球拍抱在胸前、嘴巴张成 O 字形，整个人写满了“救命！这记杀球冲我来的！”的极度震惊。",
    analysis:
      "左上角灰衣路人正云淡风轻地仰头散步，右侧搭档淡定站立，唯独 C 位男主用极其扭曲的逃跑身法贡献了全站含金量最高的动态表情包——每一帧都是喜剧天才。",
    verdict: "球还没落地，表情包就已经先拿下了全场 MVP。",
  },
  // 25 [badminton] Black jacket flying jump smash vs mint partner ultra-low crouch
  "fc6506d83d5e3791237cd3424d68f4b09871f5bda767294a18d7fbd1eeee53f5": {
    title: "《一个起飞扣杀，一个原地深蹲》",
    tags: ["高低差拉满", "空地协同", "物理折叠"],
    punchline:
      "右边黑衣选手腾空而起，在半空拧成一道闪电准备重炮扣杀；左边搭档直接把自己折叠成超低底盘“防守炮台”，生怕被队友误伤。",
    analysis:
      "整张照片构图极其工整：一高一低、一动一静，一个快飞出画面顶部，一个稳稳贴近地板——完美展示了 GB 双打“前场低伏躲炮火、后场起跳轰重炮”的教科书配合。",
    verdict: "前排：你只管起飞，我先蹲下保命！",
  },
};

const FALLBACK_BY_LEAGUE: Record<GalleryLeague, GalleryMemeAnalysis> = {
  football: {
    title: "《G超桌足 · 新鲜出炉名场面》",
    tags: ["最新上传", "桌足高光", "等待封神"],
    punchline:
      "刚入库的 G超桌足最新抓拍！球桌上的每一秒都可能诞生下一张全员流传的经典表情包。",
    analysis:
      "无论是电光火石的弹反爆冲，还是场边笑到直不起腰的破防瞬间，都已经被永久收录进 GAIR 超级联赛图库档案。",
    verdict: "下一张封神梗图，也许就藏在这局对决里。",
  },
  badminton: {
    title: "《GB 羽毛球 · 球场鲜活瞬间》",
    tags: ["最新上传", "挥拍高光", "球场抓拍"],
    punchline:
      "刚加入 GB 羽毛球图库的新鲜瞬间！11 分一局决胜的节奏里，每拍都在上演极限救球与默契配合。",
    analysis:
      "从轻盈起跳到极限跨步，球场上的高燃与爆笑同样值得被定格留念，点击右下角可放大细看高清原图。",
    verdict: "挥拍上场来真的，顺便再产几张神级表情包。",
  },
};

export function getGalleryMemeAnalysis(
  item: HomeGalleryItem,
): GalleryMemeAnalysis {
  const analysis = GALLERY_MEME_ANALYSES[item.id] ?? FALLBACK_BY_LEAGUE[item.league];
  const caption = GALLERY_PHOTO_CAPTIONS[item.id];
  return caption ? { ...analysis, title: caption } : analysis;
}

export function buildRandomOrder(
  length: number,
  avoidFirstIndex?: number,
  random: () => number = Math.random,
): number[] {
  if (length <= 0) return [];
  const order = Array.from({ length }, (_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const tmp = order[i];
    order[i] = order[j];
    order[j] = tmp;
  }
  if (
    length > 1 &&
    avoidFirstIndex !== undefined &&
    order[0] === avoidFirstIndex
  ) {
    const swapIdx = 1 + Math.floor(random() * (length - 1));
    const tmp = order[0];
    order[0] = order[swapIdx];
    order[swapIdx] = tmp;
  }
  return order;
}
