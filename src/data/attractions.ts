export type Region = '华北' | '华东' | '华中' | '西南' | '西北' | '华南'

export interface ImageAsset {
  src: string
  alt: string
  credit?: string
  sourceUrl?: string
}

export interface RouteStop {
  name: string
  description: string
  duration?: string
}

export interface TravelRoute {
  title: string
  duration: string
  stops: RouteStop[]
}

export interface BudgetItem {
  category: '交通' | '门票' | '餐饮' | '住宿' | '其他'
  range: string
  note?: string
}

export interface Attraction {
  slug: string
  name: string
  province: string
  city: string
  region: Region
  type: string
  summary: string
  description: string[]
  coverImage: ImageAsset
  gallery: ImageAsset[]
  highlights: string[]
  keywords: string[]
  bestSeasons: string[]
  recommendedDuration: string
  address: string
  transportation: string[]
  ticketInfo: string[]
  openingHours: string[]
  routes: TravelRoute[]
  foods: string[]
  accommodation: string[]
  budget: BudgetItem[]
  tips: string[]
  relatedSlugs: string[]
  featured: boolean
  updatedAt: string
}

const cover = (slug: string, name: string, artist: string, sourceUrl: string): ImageAsset => ({
  src: `/photos/${slug}.jpg`,
  alt: `${name}实景风光照片`,
  credit: `${artist} · Unsplash`,
  sourceUrl,
})

const budget = (ticket: string, stay: string): BudgetItem[] => [
  { category: '交通', range: '¥30–150', note: '市内公共交通与景区接驳参考' },
  { category: '门票', range: ticket, note: '以官方实时政策为准' },
  { category: '餐饮', range: '¥80–180/人/日' },
  { category: '住宿', range: stay, note: '旺季价格波动较大' },
]

export const attractions: Attraction[] = [
  {
    slug: 'forbidden-city', name: '故宫博物院', province: '北京', city: '北京', region: '华北', type: '历史人文',
    summary: '沿中轴线穿过六百年宫城，在红墙金瓦与珍藏文物之间读懂明清中国。',
    description: ['故宫是世界现存规模宏大的木质结构古建筑群，空间秩序本身就是理解宫廷制度与传统建筑的入口。', '第一次到访建议以中轴线为主，再按兴趣选择东西六宫或珍宝馆，避免试图在一天内看遍所有展区。'],
    coverImage: cover('forbidden-city', '故宫博物院', 'MChe Lee', 'https://unsplash.com/photos/vOha7wHa-oU'), gallery: [],
    highlights: ['太和殿建筑群', '乾清宫与内廷', '珍宝馆专题展陈', '午门与神武门轴线'],
    keywords: ['北京', '古建筑', '博物馆', '亲子', '摄影'], bestSeasons: ['春季', '秋季'], recommendedDuration: '4–6 小时',
    address: '北京市东城区景山前街4号',
    transportation: ['优先乘地铁至天安门周边后步行，按预约入口要求进场。', '故宫南门进、北门出，离场后可步行前往景山公园。'],
    ticketInfo: ['实行预约参观，通常需提前通过官方渠道实名购票。', '珍宝馆、钟表馆等专题展区可能需另行购票。'],
    openingHours: ['周一通常闭馆，法定节假日安排可能调整。', '每日停止入馆时间早于闭馆时间，请预留安检和步行时间。'],
    routes: [{ title: '经典中轴线', duration: '约4小时', stops: [{ name: '午门—太和门', description: '从礼仪空间理解宫城格局', duration: '40分钟' }, { name: '三大殿', description: '太和殿、中和殿、保和殿', duration: '80分钟' }, { name: '后三宫', description: '进入内廷生活空间', duration: '60分钟' }, { name: '御花园—神武门', description: '从北门结束游览', duration: '40分钟' }] }],
    foods: ['北京烤鸭', '炸酱面', '豆汁焦圈', '宫廷点心'], accommodation: ['王府井：交通便利，适合首次到访', '东四：胡同氛围浓，餐饮选择丰富'],
    budget: budget('¥40–100', '¥350–1000/晚'), tips: ['携带有效身份证件并按预约时段到场。', '馆内步行距离长，建议穿舒适鞋履。', '红墙区域拍照时不要阻塞通道。'],
    relatedSlugs: ['badaling-great-wall', 'terracotta-army', 'west-lake'], featured: true, updatedAt: '2026-08-01',
  },
  {
    slug: 'badaling-great-wall', name: '八达岭长城', province: '北京', city: '延庆', region: '华北', type: '历史人文',
    summary: '登上保存完整的明长城关隘，在起伏山脊间感受城墙、敌楼与塞外风景。',
    description: ['八达岭是北京交通较便利、设施成熟的长城游览区，南北两线可按体力选择。', '北线视野开阔且知名敌楼集中，南线相对舒缓；旺季宜尽早抵达。'],
    coverImage: cover('badaling-great-wall', '八达岭长城', 'Melissa', 'https://unsplash.com/photos/AWh9C-QjhE4'), gallery: [],
    highlights: ['北八楼远眺', '关城与敌楼', '山脊长城线条', '四季山色'], keywords: ['北京', '长城', '徒步', '世界遗产', '摄影'],
    bestSeasons: ['春季', '秋季'], recommendedDuration: '3–5 小时', address: '北京市延庆区八达岭镇',
    transportation: ['可从北京北站或清河站乘市郊铁路/高铁前往八达岭长城站。', '旅游专线和正规巴士适合不自驾游客，返程班次需提前确认。'],
    ticketInfo: ['建议通过景区官方渠道提前预约购票。', '索道、滑车等交通项目通常单独收费。'], openingHours: ['开放时间随季节调整，部分时段可能开放夜游。', '恶劣天气可能临时关闭部分区域。'],
    routes: [{ title: '北线精华段', duration: '约3小时', stops: [{ name: '关城入口', description: '了解长城防御格局' }, { name: '北四楼', description: '连续爬升后的开阔观景点', duration: '60分钟' }, { name: '北八楼', description: '经典高点，量力而行', duration: '60分钟' }] }],
    foods: ['延庆火勺', '春饼', '炸酱面'], accommodation: ['延庆城区：选择多、适合次日周边游', '长城脚下民宿：适合错峰和看日落'],
    budget: budget('¥40–200', '¥280–800/晚'), tips: ['坡道陡且石阶不规则，雨雪天注意防滑。', '山口风大，体感温度通常低于市区。', '不要攀爬未开放区域。'],
    relatedSlugs: ['forbidden-city', 'terracotta-army', 'huangshan'], featured: true, updatedAt: '2026-08-01',
  },
  {
    slug: 'west-lake', name: '西湖', province: '浙江', city: '杭州', region: '华东', type: '湖泊园林',
    summary: '用步行、骑行与游船串起湖山、古塔和园林，感受杭州最松弛的一面。',
    description: ['西湖不是单一景点，而是一组围绕湖面的历史景观与城市公共空间。', '合理玩法是选定一条半日或一日环线，不必追求一次集齐“十景”。'],
    coverImage: cover('west-lake', '西湖', 'Kounotori', 'https://unsplash.com/photos/NQJBkCU9v6o'), gallery: [], highlights: ['苏堤春晓', '断桥残雪', '雷峰夕照', '三潭印月'],
    keywords: ['杭州', '园林', '游船', '骑行', '亲子'], bestSeasons: ['春季', '秋季'], recommendedDuration: '半天–1天', address: '浙江省杭州市西湖区龙井路1号周边',
    transportation: ['杭州地铁与公交可抵达湖滨、断桥、雷峰塔等多个入口。', '核心景区周末拥堵，优先使用公共交通并结合步行。'],
    ticketInfo: ['湖滨与多数公共区域免费开放。', '游船、岛屿、塔院和部分展馆单独收费。'], openingHours: ['公共湖岸全天开放，收费景点各有开放时段。', '游船会受天气、水位和季节影响。'],
    routes: [{ title: '湖西经典一日', duration: '约7小时', stops: [{ name: '断桥—白堤', description: '清晨沿湖步行', duration: '60分钟' }, { name: '孤山', description: '探访人文园林与博物馆', duration: '90分钟' }, { name: '苏堤', description: '一路看湖山层次', duration: '90分钟' }, { name: '雷峰塔—湖滨', description: '在南线收束日落', duration: '120分钟' }] }],
    foods: ['西湖醋鱼', '龙井虾仁', '片儿川', '定胜糕'], accommodation: ['湖滨商圈：交通与夜游便利', '青芝坞：靠近植物园，环境安静'],
    budget: budget('免费–¥150', '¥300–900/晚'), tips: ['节假日避免自驾进入核心湖区。', '共享单车按区域规定停放。', '游船码头较多，确认上下船地点。'],
    relatedSlugs: ['huangshan', 'forbidden-city', 'li-river'], featured: true, updatedAt: '2026-08-01',
  },
  {
    slug: 'huangshan', name: '黄山', province: '安徽', city: '黄山', region: '华东', type: '山岳风光',
    summary: '在奇松、怪石、云海之间穿行，一次山顶日落与日出足以成为旅行记忆。',
    description: ['黄山以花岗岩峰林、奇松和云海闻名，路线选择取决于上下山方式、体力与是否住山顶。', '一日游宜取舍核心景点，两日游更适合等待日落与日出。'],
    coverImage: cover('huangshan', '黄山', 'Ruslan Kaptsan', 'https://unsplash.com/photos/Jye6YsRemAc'), gallery: [], highlights: ['始信峰奇松', '西海大峡谷', '光明顶日出', '迎客松'], keywords: ['安徽', '登山', '云海', '日出', '徒步'],
    bestSeasons: ['春季', '秋季', '冬季'], recommendedDuration: '1–2 天', address: '安徽省黄山市黄山区汤口镇',
    transportation: ['黄山北站、机场可换乘至南大门换乘中心。', '私家车通常不能直接进入登山口，需乘景区接驳。'], ticketInfo: ['门票、接驳车和索道分别购票。', '部分峡谷或索道会因检修、冬季和天气关闭。'], openingHours: ['每日入园与索道运行时段随季节变化。', '雷雨、大风、冰雪天气需服从临时管控。'],
    routes: [{ title: '后山上前山下', duration: '1天高强度', stops: [{ name: '云谷寺—白鹅岭', description: '可乘索道节省爬升' }, { name: '始信峰—北海', description: '奇松与峰林集中段', duration: '120分钟' }, { name: '光明顶', description: '全景中转高点', duration: '80分钟' }, { name: '迎客松—慈光阁', description: '经前山下山', duration: '150分钟' }] }],
    foods: ['黄山烧饼', '毛豆腐', '臭鳜鱼', '笋干烧肉'], accommodation: ['汤口镇：交通便利、性价比高', '山顶酒店：方便看日出但价格较高'], budget: budget('¥190–500', '¥250–1400/晚'),
    tips: ['提前查看天气，云海与日出无法保证。', '轻装并携带雨具、保暖层和补水。', '膝关节不适者合理使用索道和登山杖。'], relatedSlugs: ['west-lake', 'zhangjiajie-national-forest-park', 'jiuzhaigou'], featured: true, updatedAt: '2026-08-01',
  },
  {
    slug: 'zhangjiajie-national-forest-park', name: '张家界国家森林公园', province: '湖南', city: '张家界', region: '华中', type: '山岳风光',
    summary: '走进石英砂岩峰林的立体迷宫，在索道、栈道与溪谷之间切换观看尺度。',
    description: ['景区面积大、入口多，袁家界、天子山、金鞭溪等区域需要接驳连接。', '两天是较舒适的游览长度，提前确定进出入口能减少折返。'],
    coverImage: cover('zhangjiajie-national-forest-park', '张家界国家森林公园', 'Aurel Serban', 'https://unsplash.com/photos/B4e_AneEntQ'), gallery: [], highlights: ['袁家界峰林', '天子山观景台', '金鞭溪峡谷', '百龙天梯'], keywords: ['湖南', '峰林', '徒步', '索道', '摄影'],
    bestSeasons: ['春季', '秋季'], recommendedDuration: '2 天', address: '湖南省张家界市武陵源区', transportation: ['张家界市区可乘线路车前往武陵源或森林公园入口。', '景区内环保车连接主要区域，索道与电梯需单独规划。'], ticketInfo: ['通常采用多日有效联票，具体有效期以官方政策为准。', '百龙天梯、索道等项目可能另收费。'], openingHours: ['入园与景区交通运行时间随季节调整。', '大雾、雷雨或设备维护可能影响高处项目。'],
    routes: [{ title: '峰林两日线', duration: '2天', stops: [{ name: '金鞭溪', description: '第一天从峡谷仰看峰林', duration: '150分钟' }, { name: '袁家界', description: '登高进入核心观景区', duration: '180分钟' }, { name: '天子山', description: '第二天串联观景台与索道', duration: '240分钟' }] }],
    foods: ['三下锅', '土家腊肉', '葛根粉', '酸酢鱼'], accommodation: ['武陵源：靠近入口，适合连续游览', '张家界市区：交通枢纽便利'], budget: budget('¥220–500', '¥220–700/晚'), tips: ['提前确认同名景区，天门山不在森林公园内。', '雾天能见度变化快，预留路线弹性。', '景区猴群附近收好食物和松散物品。'], relatedSlugs: ['huangshan', 'jiuzhaigou', 'li-river'], featured: true, updatedAt: '2026-08-01',
  },
  {
    slug: 'jiuzhaigou', name: '九寨沟', province: '四川', city: '阿坝', region: '西南', type: '湖泊森林',
    summary: '沿翠海、叠瀑与彩林展开的一日长卷，观光车与栈道组合是最高效的打开方式。',
    description: ['九寨沟的景观沿树正沟、日则沟和则查洼沟展开，海子颜色随光线与季节变化。', '景区跨度大，应利用观光车抵达高点，再顺栈道分段步行。'],
    coverImage: cover('jiuzhaigou', '九寨沟', 'Russ Lee', 'https://unsplash.com/photos/ZPac8EfG5Ic'), gallery: [], highlights: ['五花海', '诺日朗瀑布', '长海', '树正群海'], keywords: ['四川', '海子', '瀑布', '彩林', '亲子'], bestSeasons: ['夏季', '秋季'], recommendedDuration: '1 天', address: '四川省阿坝藏族羌族自治州九寨沟县',
    transportation: ['成都可乘飞机或长途客运前往，陆路耗时较长。', '沟口住宿区至游客中心可步行或短途接驳。'], ticketInfo: ['门票通常与观光车票组合购买并实行实名预约。', '旺季名额紧张，建议通过官方渠道提前预订。'], openingHours: ['通常早间开始入园并在下午停止新游客入园。', '开放区域可能随生态保护和天气调整。'],
    routes: [{ title: 'Y字精华一日', duration: '约8小时', stops: [{ name: '日则沟高点—五花海', description: '乘车上行后逐段游览', duration: '180分钟' }, { name: '诺日朗中心', description: '换乘并看瀑布', duration: '60分钟' }, { name: '长海—五彩池', description: '游览则查洼沟', duration: '120分钟' }, { name: '树正群海', description: '在下沟段收尾', duration: '90分钟' }] }],
    foods: ['牦牛肉', '青稞饼', '酥油茶', '藏式火锅'], accommodation: ['沟口：入园方便、选择丰富', '九寨沟县城：价格更平稳但通勤较远'], budget: budget('¥250–400', '¥260–900/晚'), tips: ['海拔逐步升高，避免剧烈奔跑并注意保暖。', '禁止离开开放栈道或进入水体。', '秋季温差大，携带防雨外层。'], relatedSlugs: ['huangshan', 'zhangjiajie-national-forest-park', 'potala-palace'], featured: true, updatedAt: '2026-08-01',
  },
  {
    slug: 'terracotta-army', name: '秦始皇兵马俑', province: '陕西', city: '西安', region: '西北', type: '历史人文',
    summary: '面对真实尺度的秦俑军阵，从考古现场理解统一帝国的技术、制度与想象力。',
    description: ['兵马俑的价值不只在数量，更在每尊陶俑的差异、坑位关系和持续进行的考古工作。', '建议先看一号坑建立震撼尺度，再到三号坑、二号坑理解军阵结构，最后进入陈列厅。'],
    coverImage: cover('terracotta-army', '秦始皇兵马俑', 'Aaron Greenwood', 'https://unsplash.com/photos/UqSNn_KoDA4'), gallery: [], highlights: ['一号坑军阵', '铜车马展陈', '修复工作区', '秦俑细节'], keywords: ['西安', '考古', '博物馆', '秦朝', '亲子'], bestSeasons: ['春季', '秋季'], recommendedDuration: '3–4 小时', address: '陕西省西安市临潼区秦陵北路',
    transportation: ['从西安市区乘地铁结合公交或正规旅游专线前往临潼。', '景区与秦始皇陵相关点位之间按现场指引换乘。'], ticketInfo: ['实行实名预约，讲解服务可按官方渠道或现场规定选择。', '谨慎辨别非官方停车场、讲解和购物引导。'], openingHours: ['全年开放时段随淡旺季调整。', '停止检票时间早于闭馆时间。'],
    routes: [{ title: '考古逻辑线', duration: '约3.5小时', stops: [{ name: '一号坑', description: '先建立军阵规模概念', duration: '70分钟' }, { name: '三号坑', description: '观察指挥机构布局', duration: '30分钟' }, { name: '二号坑', description: '理解多兵种组合', duration: '45分钟' }, { name: '文物陈列厅', description: '细看铜车马与精品文物', duration: '60分钟' }] }],
    foods: ['肉夹馍', '凉皮', '羊肉泡馍', '柿子饼'], accommodation: ['钟楼附近：适合首次游西安', '临潼：适合联游华清宫并避开早高峰'], budget: budget('¥120–250', '¥220–700/晚'), tips: ['展厅人流密集，提前准备耳机便于听讲解。', '不要触碰围栏或使用闪光灯干扰参观。', '返程高峰预留排队时间。'], relatedSlugs: ['forbidden-city', 'badaling-great-wall', 'potala-palace'], featured: false, updatedAt: '2026-08-01',
  },
  {
    slug: 'li-river', name: '桂林漓江', province: '广西', city: '桂林', region: '华南', type: '山水风光',
    summary: '让船顺流进入喀斯特山水，在薄雾、凤尾竹与村落之间看一幅会移动的水墨画。',
    description: ['漓江核心景观通常指桂林至阳朔一带，可选择大型游船、分段竹筏或沿岸骑行。', '游船适合初次到访且希望完整看景，竹筏更亲水但受水位和年龄限制。'],
    coverImage: cover('li-river', '桂林漓江', 'Sergio Li', 'https://unsplash.com/photos/aQlWS8hsyPI'), gallery: [], highlights: ['九马画山', '黄布倒影', '兴坪古镇', '阳朔田园'], keywords: ['广西', '游船', '喀斯特', '骑行', '摄影'], bestSeasons: ['春季', '秋季'], recommendedDuration: '1–2 天', address: '广西壮族自治区桂林市至阳朔县漓江沿线',
    transportation: ['桂林市区码头通常需提前乘车抵达，游船终点多在阳朔。', '兴坪段可从阳朔乘班车前往，返程需留意末班车。'], ticketInfo: ['不同游船、舱位和竹筏线路价格差异明显。', '只通过正规平台或官方窗口购买水上项目。'], openingHours: ['船班通常集中在上午并受水位、天气调度。', '汛期、大雾或枯水期可能调整线路。'],
    routes: [{ title: '漓江到阳朔', duration: '1天', stops: [{ name: '桂林码头', description: '按船票指定码头登船' }, { name: '杨堤—九马画山', description: '进入核心峰林水域', duration: '120分钟' }, { name: '兴坪—黄布倒影', description: '经典山水段', duration: '90分钟' }, { name: '阳朔西街', description: '下船后步行与晚餐', duration: '120分钟' }] }],
    foods: ['桂林米粉', '啤酒鱼', '荔浦芋扣肉', '油茶'], accommodation: ['阳朔西街周边：餐饮便利但较热闹', '遇龙河沿线：安静，适合田园度假'], budget: budget('¥120–500', '¥220–900/晚'), tips: ['水上活动务必穿救生衣并听从船工安排。', '带好防晒和防雨用品，保护电子设备。', '行李较多时提前确认游船托运和终点接驳。'], relatedSlugs: ['west-lake', 'zhangjiajie-national-forest-park', 'yalong-bay'], featured: false, updatedAt: '2026-08-01',
  },
  {
    slug: 'potala-palace', name: '布达拉宫', province: '西藏', city: '拉萨', region: '西南', type: '历史人文',
    summary: '沿石阶进入高原宫堡，在建筑、壁画与信仰空间中理解拉萨的历史纵深。',
    description: ['布达拉宫依山而建，参观路线包含连续爬升与室内狭窄通道，对体力和高原适应有一定要求。', '它既是重要文化遗产也是庄重的宗教空间，参观应尊重现场秩序与习俗。'],
    coverImage: cover('potala-palace', '布达拉宫', 'Mauricio Manzato', 'https://unsplash.com/photos/T1EmuU0819Y'), gallery: [], highlights: ['红宫与白宫建筑', '雪城入口', '高原城市眺望', '宗教艺术陈设'], keywords: ['西藏', '拉萨', '高原', '建筑', '文化遗产'], bestSeasons: ['夏季', '秋季'], recommendedDuration: '2–3 小时', address: '西藏自治区拉萨市城关区北京中路35号',
    transportation: ['拉萨市区公交或出租车可达，建议提前抵达预约入口。', '参观后可步行前往宗角禄康公园观赏倒影。'], ticketInfo: ['通常实行严格实名预约与限流，按预约时段入场。', '预约规则可能区分旺淡季，请只使用官方渠道。'], openingHours: ['开放与预约时段随季节和管理要求调整。', '进入主体建筑后通常有参观时长要求。'],
    routes: [{ title: '宫堡参观线', duration: '约2.5小时', stops: [{ name: '雪城—无字碑', description: '缓慢适应台阶爬升', duration: '40分钟' }, { name: '白宫区域', description: '进入主体建筑参观线', duration: '50分钟' }, { name: '红宫区域', description: '按单向路线参观', duration: '60分钟' }, { name: '出口—宗角禄康', description: '下山后休息观景', duration: '30分钟' }] }],
    foods: ['甜茶', '藏面', '牦牛肉', '糌粑'], accommodation: ['布达拉宫周边：步行方便、城市景观好', '八廓街周边：人文氛围浓但更热闹'], budget: budget('¥100–250', '¥280–900/晚'), tips: ['先在拉萨安排适应时间，不带病勉强爬升。', '室内摄影、着装和物品携带须遵守现场规定。', '保持安静，不触碰文物和宗教陈设。'], relatedSlugs: ['jiuzhaigou', 'terracotta-army', 'forbidden-city'], featured: false, updatedAt: '2026-08-01',
  },
  {
    slug: 'yalong-bay', name: '三亚亚龙湾', province: '海南', city: '三亚', region: '华南', type: '海滨度假',
    summary: '把行程放慢到海浪的节奏，在长海滩、热带山林与清晨日光之间休息。',
    description: ['亚龙湾以开阔沙滩、度假酒店和成熟水上活动著称，适合亲子与轻松度假。', '核心海滩之外可搭配热带森林公园，避开正午暴晒并为雨天准备替代安排。'],
    coverImage: cover('yalong-bay', '三亚亚龙湾', 'carl wong', 'https://unsplash.com/photos/cuvSyTHb6_8'), gallery: [], highlights: ['亚龙湾沙滩', '日出与滨海步道', '热带天堂森林公园', '水上活动'], keywords: ['海南', '海滩', '亲子', '度假', '潜水'], bestSeasons: ['冬季', '春季'], recommendedDuration: '2–3 天', address: '海南省三亚市吉阳区亚龙湾国家旅游度假区',
    transportation: ['三亚凤凰机场可乘机场巴士、公交或正规网约车前往。', '湾区酒店分布较长，步行与短途打车结合更方便。'], ticketInfo: ['公共海滩通常免费，森林公园和水上项目另收费。', '水上项目应核对经营资质、保险与天气条件。'], openingHours: ['公共区域开放安排以现场管理为准。', '台风、强对流或大浪天气会暂停涉海项目。'],
    routes: [{ title: '海湾松弛一日', duration: '约8小时', stops: [{ name: '海滩日出', description: '避开高温的安静时段', duration: '60分钟' }, { name: '森林公园', description: '上午登高看海湾全景', duration: '180分钟' }, { name: '午间休息', description: '避开紫外线最强时段', duration: '120分钟' }, { name: '海滩与日落', description: '视海况选择轻量活动', duration: '180分钟' }] }],
    foods: ['海南粉', '清补凉', '椰子鸡', '海鲜'], accommodation: ['亚龙湾一线酒店：沙滩便利、预算较高', '吉阳城区：餐饮丰富、出行性价比高'], budget: budget('免费–¥500', '¥350–1800/晚'), tips: ['正午紫外线强，使用防晒并及时补水。', '只在开放水域游泳，留意旗帜和救生员提示。', '购买海鲜和水上项目先确认计价方式。'], relatedSlugs: ['li-river', 'west-lake', 'jiuzhaigou'], featured: false, updatedAt: '2026-08-01',
  },
]

export const regions = [...new Set(attractions.map((item) => item.region))]
export const attractionTypes = [...new Set(attractions.map((item) => item.type))]
export const getAttractionBySlug = (slug?: string) => attractions.find((item) => item.slug === slug)

export interface AttractionFilters {
  query: string
  region: string
  type: string
}

export function filterAttractions(filters: AttractionFilters) {
  const query = filters.query.trim().toLocaleLowerCase('zh-CN')
  return attractions.filter((item) => {
    const searchText = [item.name, item.province, item.city, item.region, item.type, item.summary, ...item.keywords]
      .join(' ')
      .toLocaleLowerCase('zh-CN')
    return (!query || searchText.includes(query))
      && (!filters.region || item.region === filters.region)
      && (!filters.type || item.type === filters.type)
  })
}
