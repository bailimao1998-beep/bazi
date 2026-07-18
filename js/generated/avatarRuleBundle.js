/* 自动生成，勿手改：node scripts/build-avatar-rule-bundle.mjs */
export const AVATAR_RULE_PACK = {
  "core": {
    "module": "avatar-core",
    "version": 1,
    "source": {
      "book": "边永涛2024微信头像铁口断（317页）",
      "pagesCovered": "1-10",
      "note": "太极点三定法、五行颜色归类、五神六亲定位、阴阳明暗——书前10页原文口径；其余章节按 pendingExtraction 由后续会话续提。"
    },
    "taijiPoints": [
      {
        "id": "av_taiji_male_picture",
        "condition": {
          "gender": "male",
          "ownPhoto": false
        },
        "element": "金",
        "text": "男人用的图画头像，太极点五行是金——庚金阳刚代表男人",
        "page": "4-5"
      },
      {
        "id": "av_taiji_female_picture",
        "condition": {
          "gender": "female",
          "ownPhoto": false
        },
        "element": "水",
        "text": "女人用的图画头像，太极点五行是水——癸水阴柔代表女人",
        "page": "5"
      },
      {
        "id": "av_taiji_own_photo",
        "condition": {
          "ownPhoto": true
        },
        "element": "土",
        "text": "用本人照片做头像，无论男女太极点五行是土——人为万物之主居中宫",
        "page": "5"
      }
    ],
    "colorElements": [
      {
        "element": "金",
        "colors": [
          "白"
        ],
        "desc": "白色是金（近白浅淡色系并入，混色以突出颜色论）",
        "page": "8"
      },
      {
        "element": "火",
        "colors": [
          "红",
          "紫"
        ],
        "desc": "红色紫色是火",
        "page": "8"
      },
      {
        "element": "土",
        "colors": [
          "黄"
        ],
        "desc": "黄色是土",
        "page": "8"
      },
      {
        "element": "木",
        "colors": [
          "绿",
          "青"
        ],
        "desc": "绿色青色是木",
        "page": "8"
      },
      {
        "element": "水",
        "colors": [
          "黑",
          "蓝"
        ],
        "desc": "黑色蓝色是水",
        "page": "8"
      }
    ],
    "yinYang": {
      "bright": "阳神（明亮的颜色）",
      "dark": "阴神（暗淡的颜色）",
      "note": "颜色的深浅明暗直接影响事物吉凶变化",
      "page": "8-10"
    },
    "fiveGodSimplify": "十神在头像中简化为五位：官杀、印、比劫、食伤、财（阴阳并组）",
    "tenGodMeanings": {
      "male": {
        "比劫": "朋友",
        "财": "钱、财产、桃花、女朋友、妻子、父亲",
        "官杀": "事业、工作，也代表官司和灾病",
        "食伤": "子女、下级员工、技术",
        "印": "母亲、房子、汽车和各种证件"
      },
      "female": {
        "比劫": "兄弟姐妹和朋友",
        "财": "钱财和资产、父亲",
        "官杀": "事业、工作、男朋友、老公、桃花和婚姻",
        "食伤": "子女、工作中的下属",
        "印": "母亲、娘家、房子（各种房产）、汽车、各种证件"
      }
    },
    "objectTags": [
      {
        "id": "person_other",
        "label": "他人人物/明星"
      },
      {
        "id": "buddha",
        "label": "佛像神像"
      },
      {
        "id": "dragon",
        "label": "龙"
      },
      {
        "id": "tiger",
        "label": "虎"
      },
      {
        "id": "animal_other",
        "label": "其他动物"
      },
      {
        "id": "lotus",
        "label": "荷花"
      },
      {
        "id": "flower_other",
        "label": "其他花草"
      },
      {
        "id": "mountain",
        "label": "山"
      },
      {
        "id": "water_scene",
        "label": "江河湖海水面"
      },
      {
        "id": "tree",
        "label": "树木"
      },
      {
        "id": "sun_moon_sky",
        "label": "日月星空"
      },
      {
        "id": "vehicle",
        "label": "车辆"
      },
      {
        "id": "building",
        "label": "房屋建筑"
      },
      {
        "id": "text_number",
        "label": "文字数字"
      },
      {
        "id": "cartoon",
        "label": "卡通动漫"
      }
    ],
    "objectRules": [],
    "palaceRules": [],
    "pendingExtraction": {
      "pages": "11-317",
      "topics": [
        "九宫八卦取象断法（九宫方位含义与吉凶）",
        "九宫物体吉凶断（各类物体断语——objectRules 的来源）",
        "六亲定位财、事业财运婚姻感情桃花案例断",
        "颜色深浅明暗的吉凶细则（yinYang 细化）",
        "太极点断法进阶（远断近断细断精断）"
      ]
    }
  },
  "objects": {
    "source": {
      "book": "边永涛2024微信头像铁口断（317页）",
      "pagesCovered": "散见 12-317（含取象直断章大量物象、173-190 月牙/云/栏杆/戒指/十字架/酒杯/白鸭车象，191-317 倒立猫/鹿角/抱头/地砖/枯叶/机器人/甘蔗/杯子/熊猫/LOGO 等）",
      "note": "物体/动物/场景/颜色态 取象断语库。取象断法（第四断法）的数据源。每条带 page。"
    },
    "rules": [
      {
        "id": "obj_sharp",
        "object": "尖锐物体/带尖尖的物体",
        "category": "形态",
        "polarity": "凶",
        "judgement": "象不好、贵人不给力、犯小人。",
        "page": "12,13"
      },
      {
        "id": "obj_cannon_muzzle",
        "object": "炮口/枪口等凶器口（尤其黑色）",
        "category": "凶器",
        "polarity": "凶",
        "judgement": "做财/官其象凶——离的离、伤的伤（对应六亲损）。",
        "page": "29"
      },
      {
        "id": "obj_wavy_hair",
        "object": "波浪卷发/头发打卷太多（黑发水成波浪）",
        "category": "人体",
        "polarity": "凶",
        "judgement": "财和感情婚姻不稳定。",
        "page": "13"
      },
      {
        "id": "obj_hands_together",
        "object": "双手合十（面对乾宫）",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "伤婚姻、伤祖上男人（乾宫代表男人和祖业）。",
        "page": "14"
      },
      {
        "id": "obj_door_hole",
        "object": "门洞/黑洞（作财）",
        "category": "场景",
        "polarity": "凶",
        "judgement": "财随着门走掉；在兑宫则破兑宫、头婚不好、第一次婚姻失败坎坷。",
        "page": "13,24"
      },
      {
        "id": "obj_tree_healthy",
        "object": "绿色的树（健康、鲜绿、面积大）",
        "category": "植物",
        "polarity": "吉",
        "judgement": "作财/对象：妻子质量好、格局高、有能力有个性（男命）。",
        "page": "26,28"
      },
      {
        "id": "obj_tree_withered",
        "object": "绿树上挂枯黄/树干变枯黄（颜色变质/败气）",
        "category": "植物",
        "polarity": "凶",
        "judgement": "对应六亲（财=妻）质量下滑：不能过生活的离婚、能过的因病伤（得病/去世）。",
        "page": "27,28"
      },
      {
        "id": "obj_dark_cover",
        "object": "物体被阴暗颜色遮盖/暗影（暗影的树等）",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "病态之象：暗疾、说不清的病、隐形病。水过暗=肾虚腰不好；图片阴暗=本人身体不好。",
        "page": "28"
      },
      {
        "id": "obj_bg_dark_messy",
        "object": "背景色阴暗又乱/图片太乱（乱卦气）",
        "category": "背景",
        "polarity": "凶",
        "judgement": "心乱、心态不好、情绪乱情绪波动、事情不顺。",
        "page": "26"
      },
      {
        "id": "obj_scenery_dark_cold",
        "object": "风景画面一片阴暗、寒气重",
        "category": "场景",
        "polarity": "凶",
        "judgement": "负能量太强。",
        "page": "28"
      },
      {
        "id": "obj_color_bright_pure",
        "object": "颜色纯而亮、鲜艳",
        "category": "颜色态",
        "polarity": "吉",
        "judgement": "对应十神/六亲质量好、正能量（阳神）。",
        "page": "27,22"
      },
      {
        "id": "obj_abnormal_red",
        "object": "异常红色/病态红（如鼻头中宫异常红）",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "病态色，主对应六亲（印=母亲）身体不好、短寿。",
        "page": "13"
      },
      {
        "id": "obj_officer_on_head",
        "object": "官色（黄）圆形套在头部/戴头上、肩左右也有官色",
        "category": "构图",
        "polarity": "凶",
        "judgement": "女命：官戴头上=天天想感情事、因情被困因情所伤；肩左右官=左右有异性桃花；官过旺工作也有烦恼。",
        "page": "25"
      },
      {
        "id": "obj_red_pink_peach",
        "object": "红色/人脸上粉红色多（取象层，非太极点）",
        "category": "颜色态",
        "polarity": "中",
        "judgement": "红=桃花：脸上粉红多→无论男女都有异性缘、桃花（未婚有桃花正常）。取象直断法，花朵多亦=桃花。",
        "page": "35,36"
      },
      {
        "id": "obj_crescent_moon",
        "object": "月牙形（黄月牙作官等，圆缺一半）",
        "category": "形态",
        "polarity": "凶",
        "judgement": "圆缺一半→对应十神能量小、不圆满（如官为月牙=男人能量小、恋爱婚姻不稳）。",
        "page": "37"
      },
      {
        "id": "obj_earphone_wire",
        "object": "耳机线/电话线（黑色细线作财/别色作对应星）",
        "category": "构图",
        "polarity": "凶",
        "judgement": "耳机代表网络联系；黑细线=水作财=别的女人→与某异性一直网络联系（外遇信号）；线太细=信息弱=见面机会少（网恋/异地情人）。结合线所在宫位与水旺流年定应期。",
        "page": "38"
      },
      {
        "id": "obj_stairs_bridge_down",
        "object": "楼梯/台阶/桥 向下走低（作官/婚姻星等）",
        "category": "形态",
        "polarity": "凶",
        "judgement": "台阶一步步向下→对应事项（婚姻/事业）逐渐低落、温度下滑（婚姻不好闹离婚）；向上走的象则逐步上升。物体冲某宫→按该宫地支定应期流年。",
        "page": "38,39"
      },
      {
        "id": "obj_shoulder_black_weight",
        "object": "肩膀上压着黑色物体（水作财）",
        "category": "构图",
        "polarity": "凶",
        "judgement": "财压肩→经济压力、因财烦恼；财亦代表女人→因感情烦恼。",
        "page": "38"
      },
      {
        "id": "obj_face_peach_red",
        "object": "人物脸上桃花红色（脸颊红润偏艳）",
        "category": "颜色态",
        "polarity": "中",
        "judgement": "异性桃花多、早恋、常换对象（取象直断，重看人物脸色表情）。",
        "page": "39"
      },
      {
        "id": "obj_temple_buddha_gen",
        "object": "小庙/佛像/寺庙（尤在艮宫）",
        "category": "场景",
        "polarity": "中",
        "judgement": "本人有信仰、信佛烧香。",
        "page": "45"
      },
      {
        "id": "obj_cloud_press_tree",
        "object": "白色的云低压绿色的树（白=金=比肩 压 绿=木=财）",
        "category": "构图",
        "polarity": "凶",
        "judgement": "比肩压财→交不好的流年时因财烦恼（云若往上则解）。属大缺点，但世上无完美图片。",
        "page": "45"
      },
      {
        "id": "obj_candle_small_flame",
        "object": "蜡烛/红火面积很小（烛体大而烛头小）",
        "category": "形态",
        "polarity": "中",
        "judgement": "作财：财能量小、不太旺，但燃烧时间长→财细水长流、持久而不大。",
        "page": "44"
      },
      {
        "id": "obj_pole_down_thrust",
        "object": "竖杆/物体由上至下冲向本人（如黄色竖杆）",
        "category": "构图",
        "polarity": "凶",
        "judgement": "冲己→压力大。若为比肩色（黄冲金等）=朋友来给自己挖坑/坑害。",
        "page": "47"
      },
      {
        "id": "obj_crossroad_signpost",
        "object": "路标/人头对着路的标志/站在十字路口",
        "category": "场景",
        "polarity": "凶",
        "judgement": "迷茫、不知往何处去、方向不定（象不好，常为该图最大缺点）。",
        "page": "47"
      },
      {
        "id": "obj_night_impure_dark",
        "object": "夜幕/夜景『变态的暗色』（不纯的黑，非标准黑）作财等",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "财迷茫；整片夜色压盖本人/物体→因财困住自己、阴气太旺、心情不好。",
        "page": "47"
      },
      {
        "id": "obj_wither_yellow_on_green",
        "object": "绿色（荷叶/树叶）带枯干枯黄、绿变黄浑浊",
        "category": "植物",
        "polarity": "凶",
        "judgement": "绿变黄=脱气败气→财质量下滑：看似财多，其实挣的都是小钱（颜色好的荷叶价值胜过万片枯叶）。",
        "page": "46"
      },
      {
        "id": "obj_hand_grabbing",
        "object": "手去抓某色物/花（手作抓取之象）",
        "category": "姿态",
        "polarity": "中",
        "judgement": "主动去攀求所抓十神之事（抓黄花=主动找工作/男人）；抓住不放=纠缠不放手。以手所在宫位定应期流年（如手在坎=2020子年）。",
        "page": "54,55"
      },
      {
        "id": "obj_flower_black_heart",
        "object": "花心/主体核心为黑暗色（如向日葵葵花心发黑）",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "核心有暗→本人脾胃不好、有暗疾；作感情=处的对象心黑会欺骗自己（黑象不好）。",
        "page": "54,55"
      },
      {
        "id": "obj_officer_wrap_peer",
        "object": "官色（黄）包围比肩色（黑）",
        "category": "构图",
        "polarity": "凶",
        "judgement": "女命：自己的男人（官）身边围着别的女人（比肩）→交的对象都有别的女人。",
        "page": "54"
      },
      {
        "id": "obj_black_press_top",
        "object": "黑色/阴暗色占据图片上半、压住本人（占近一半空间）",
        "category": "构图",
        "polarity": "凶",
        "judgement": "阴暗之气压制本人→常有压力、身体虚、常生病、易被阴邪之物缠身惊吓、喘不过气；黑=比肩→常破财退财耗财（有财就有事）。",
        "page": "65"
      },
      {
        "id": "obj_arms_no_hands",
        "object": "人物两臂下垂、不见手（手=艮卦，代表兄弟姊妹）",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "不见手→不得兄弟姊妹之力；在坎宫不见手→祖业不好。",
        "page": "65"
      },
      {
        "id": "obj_horizontal_line",
        "object": "横线/横杆/横过图片中间的长条物体",
        "category": "构图",
        "polarity": "凶",
        "judgement": "横线横贯=冲腰→对腰不好；若落震宫（主腰腿）更验。",
        "page": "71"
      },
      {
        "id": "obj_theme_sits_palace",
        "object": "头像主题物/主体（如红色米老鼠）坐落某宫",
        "category": "构图",
        "polarity": "中",
        "judgement": "主体坐某宫=本人与该宫六亲一起生活/关系近（红鼠=财=父，坐乾宫→本人跟父亲过生活）；主体色为某十神=该六亲之象披在自己身上。",
        "page": "73"
      },
      {
        "id": "obj_back_facing_window",
        "object": "人物背影面对窗/门/墙（被困之象）",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "被困、走不出去→事业/感情受困、走不出、憋闷。",
        "page": "75"
      },
      {
        "id": "obj_round_qian",
        "object": "圆形物体（圆形硬币、圆盘等）",
        "category": "形态",
        "polarity": "中",
        "judgement": "圆=乾象→主自己跟父亲一起生活、喜欢成熟的男人（乾=天/圆/老男人）。",
        "page": "75"
      },
      {
        "id": "obj_officer_cover_face",
        "object": "官色物（黄葵花/物体）盖住脸/眼、或手拿官盖眼",
        "category": "构图",
        "polarity": "凶",
        "judgement": "女命：感情郁闷迷茫、看男人眼光水平差、容易看错男人、没脸见人、婚姻烦恼。以官所在/所对应流年定应期（如手拿官盖眼对应2020→当年离婚）。",
        "page": "76,77"
      },
      {
        "id": "obj_big_necklace",
        "object": "脖子上戴很大的官色（黄）项链",
        "category": "人体",
        "polarity": "凶",
        "judgement": "自己拜金；也代表因感情所困、感情纠缠（被套在脖子上）。",
        "page": "77"
      },
      {
        "id": "obj_clothes_droop",
        "object": "衣服下垂/露肩（衣服=印）",
        "category": "人体",
        "polarity": "凶",
        "judgement": "败象→婚变（从婆家回娘家）、有别的男人出现；衣服下垂落某宫→对应流年应期（落艮=2021/22）。",
        "page": "77"
      },
      {
        "id": "obj_bg_cold_qi",
        "object": "背景寒气重/画面太冷（冷色阴寒）",
        "category": "背景",
        "polarity": "凶",
        "judgement": "本人体寒、腰疼、生闷气、情绪不稳定、爱发脾气。",
        "page": "77"
      },
      {
        "id": "obj_butterfly_knot",
        "object": "蝴蝶结/结状物",
        "category": "形态",
        "polarity": "凶",
        "judgement": "结=心结→心里有心结不开、纠结困于心；落坎宫→对应坎年（子年）心情不好、感情打结不通。",
        "page": "90"
      },
      {
        "id": "obj_line_thrust_palace",
        "object": "白描线条/衣服条纹/长条纹冲向某宫",
        "category": "构图",
        "polarity": "凶",
        "judgement": "线条冲宫=冲该宫：冲乾→不利工作、对父亲不利；冲坎→运气不稳。冲乾又冲坎→对应流年（如子年衣纹冲坎兼冲乾）运气都不稳。",
        "page": "91"
      },
      {
        "id": "obj_eyes_look_palace",
        "object": "人物眼睛看向某宫/某色",
        "category": "姿态",
        "polarity": "中",
        "judgement": "眼睛看向哪个宫/十神=时时关注该事（女孩眼睛看震=时时看着男朋友、想感情的事）。",
        "page": "92"
      },
      {
        "id": "obj_hand_gen_in_palace",
        "object": "手（艮=少男）半举/半握，落在某宫",
        "category": "姿态",
        "polarity": "中",
        "judgement": "手=艮卦=少男→手所在宫对应之流年出现男朋友/少男之事（手在乾宫→2018/19谈男友）；结合手势状态（半握=不牢/短暂）断成败。",
        "page": "95"
      },
      {
        "id": "obj_lips_red_heavy",
        "object": "嘴唇红色过重（嘴=说话）",
        "category": "人体",
        "polarity": "中",
        "judgement": "红=印=语言→说话直、有脾气；粉红多亦犯桃花。",
        "page": "96"
      },
      {
        "id": "obj_wheel_ball_spin",
        "object": "球/车轮形物体在震宫转动（震主动）",
        "category": "形态",
        "polarity": "中",
        "judgement": "震主动+球/车轮转动→本人经常外出、出差、走动奔波。",
        "page": "96"
      },
      {
        "id": "obj_hat_cover_head",
        "object": "戴帽子盖住头（尤黑帽）",
        "category": "人体",
        "polarity": "凶",
        "judgement": "压力大、心情时时郁闷。",
        "page": "96"
      },
      {
        "id": "obj_cover_face_half",
        "object": "捂着脸/捂着眼/只露半个脸/头像缺一半",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "背景阴暗又捂脸捂眼→感情都不好。自古头像缺一半=左右阴阳缺→感情婚姻不完整。头=乾卦（父亲/老公/男友）；左=男人（青龙）、右=女人（白虎），缺哪边即伤哪边之人。",
        "page": "101"
      },
      {
        "id": "obj_zodiac_clash_year",
        "object": "头像中的生肖动物与当年流年地支相冲",
        "category": "择像宜忌",
        "polarity": "凶",
        "judgement": "生肖头像与流年地支相冲→该年不利（如子年忌用带马的头像，午马冲子鼠）；换头像时避开与本年及自身相冲之生肖物。",
        "page": "100"
      },
      {
        "id": "obj_hold_child_pet",
        "object": "抱小孩/抱宠物的头像",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "感情孤独、坎坷；做生意的人用抱小孩头像→犯小人（取象直断）。",
        "page": "102"
      },
      {
        "id": "obj_blade_pierce_body",
        "object": "刀剑/尖锐物插入或冲向人物身体部位；强光打射某部位",
        "category": "凶器",
        "polarity": "凶",
        "judgement": "该部位受伤（刀剑插胸=胸闷气短、胸部受伤）；任何物体冲身体某部位、或光线打射某部位→该部位身体不好。",
        "page": "103"
      },
      {
        "id": "obj_limb_shape",
        "object": "胳膊/腿的形态不好、弯曲（人物肢体）",
        "category": "人体",
        "polarity": "凶",
        "judgement": "简单直断=肢体所主部位不好；深度分析看胳膊腿落在什么宫位——有什么形态就有什么信息（腿弯在乾宫→影响父亲与工作）。",
        "page": "103"
      },
      {
        "id": "obj_crease_fold",
        "object": "图中/地面/背景出现明显折纹、折痕",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "折痕=身体出现问题→对应所在部位/宫位受伤（把整图当人体看，折痕落何处即伤何处）。（仅作受伤征象，不作寿命判断）",
        "page": "105"
      },
      {
        "id": "obj_wrap_neck",
        "object": "绳/布/物体缠住脖子或身体，落某宫",
        "category": "构图",
        "polarity": "凶",
        "judgement": "该宫代表之人缠着自己不放（兑宫红布缠脖=女人/情敌缠着不放，兑对应流年2017为应期）。主体物（如小兔）=图主本人。",
        "page": "106"
      },
      {
        "id": "obj_blade_notch_teeth",
        "object": "斧/刀器之刃有豁口、缺口（落巽等宫）",
        "category": "凶器",
        "polarity": "凶",
        "judgement": "刃之豁口=牙不好、掉了几颗牙；斧头把冲乾→父亲身体不好。",
        "page": "106"
      },
      {
        "id": "obj_finger_point_palace",
        "object": "手指/手势（如手指像手枪）指向某宫；张大嘴/捂嘴",
        "category": "姿态",
        "polarity": "中",
        "judgement": "手指指向某宫=图中人物的动机指向该宫之事（手枪指兑=针对女人/口舌）；张大嘴/捂嘴=口舌之事。图片动作有连贯性，一个动作代表一个人的思想行为。",
        "page": "107"
      },
      {
        "id": "obj_mouth_fire_metal",
        "object": "红嘴喷火/手枪（火枪）指向金属、铁器（兑=小金属、乾=大金属）",
        "category": "构图",
        "polarity": "中",
        "judgement": "职业取象：火对金属→从事『火烧金属』之业（焊接、微电焊等）；红嘴喷火=说话带火、肝火旺、喉咙有时不好。",
        "page": "108"
      },
      {
        "id": "obj_head_clash_qian",
        "object": "娃娃/人物之头与另一物或乾宫『头对头对冲』",
        "category": "构图",
        "polarity": "凶",
        "judgement": "犯口舌、官司；冲乾（乾=汽车）→车祸之象（书例2019开车撞人、打官司）。",
        "page": "109"
      },
      {
        "id": "obj_person_in_mirror",
        "object": "人在镜子中（黑色框框）",
        "category": "场景",
        "polarity": "凶",
        "judgement": "被困之象；落震/艮→感情被困、心归于男人；背后有书→因工作有烦恼。",
        "page": "109"
      },
      {
        "id": "obj_flower_bloom",
        "object": "红花/花朵盛开正艳（如红百合）",
        "category": "植物",
        "polarity": "中",
        "judgement": "情窦初开、内心感情在动、有感情/生理需要；红花=火=文章→想象力好、文章写得好。",
        "page": "110"
      },
      {
        "id": "obj_coin_rings_linked",
        "object": "铜钱/环状物四环相套相连（落震宫等）",
        "category": "构图",
        "polarity": "中",
        "judgement": "四环相套相连=通过网络挣钱（网络营销）；体现一种挣钱方式。",
        "page": "111"
      },
      {
        "id": "obj_wheel_travel",
        "object": "车轮/轮子（尤在震宫）",
        "category": "形态",
        "polarity": "中",
        "judgement": "经常外出、出外挣钱、奔波劳碌；黄轮=出外学习。缺绿财+车轮→外地求财。",
        "page": "112"
      },
      {
        "id": "obj_red_officer_tattoo",
        "object": "红色官煞图案（红克金构成的伤符图案，落震等宫）",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "红=官煞=伤的符号→对方身上有纹身/伤疤。",
        "page": "112"
      },
      {
        "id": "obj_immortal_aura",
        "object": "人在花丛/桃花后蹲坐、图有仙气、似神话仙家出没之象（坤有红色）",
        "category": "场景",
        "polarity": "中",
        "judgement": "出马仙、修仙修道、有信仰之信号；坤有红=修仙信佛/家里出有道法之人（坤=母亲娘家）。仅作信仰倾向之断象，不涉具体仪式作法。",
        "page": "115"
      },
      {
        "id": "obj_net_grid",
        "object": "网格/白色格格图案（白=印，落乾坎等宫）",
        "category": "构图",
        "polarity": "中",
        "judgement": "从事网络工作/网络销售、长期网络联系客户、经常学习/公司开会；乾宫有网格 + 交官运之年→网恋。",
        "page": "116"
      },
      {
        "id": "obj_lollipop_loop",
        "object": "棒棒糖/物体形成圈圈（嘴咬着，落坎等宫）",
        "category": "形态",
        "polarity": "凶",
        "judgement": "财打圈圈=为财周转、经济压力（如买房钱周转）；结合所在宫对应流年断应期。",
        "page": "116"
      },
      {
        "id": "obj_shrinking_object",
        "object": "物体由某宫向某宫（如乾到艮）逐渐变小",
        "category": "构图",
        "polarity": "凶",
        "judgement": "该事信号逐渐变弱（工作石头进艮渐小→工作信号弱、准备辞职、行业变动）。",
        "page": "120"
      },
      {
        "id": "obj_objects_merge",
        "object": "两/多物体相并、相连、逐渐进入某宫",
        "category": "构图",
        "polarity": "中",
        "judgement": "合作/合伙之意；黄石带红=要有新投资且是合伙的；物体逐渐进艮等宫→对应流年（如2021）有合作生意、别人找自己合作。",
        "page": "120,121"
      },
      {
        "id": "obj_white_hair",
        "object": "白头发之象（把头发愁白了）/白印在头上",
        "category": "人体",
        "polarity": "凶",
        "judgement": "为很多事发愁操心（愁白了头）；白印在头上→为娘家人操心。图片乱→心乱、迷茫、缺主见；人物逼着眼睛→迷茫找不到方向。",
        "page": "130"
      },
      {
        "id": "obj_net_wrap_tree",
        "object": "网络/线缠绕树干（树=事业/男人之象）",
        "category": "构图",
        "polarity": "凶",
        "judgement": "事业有纠缠的事（男人后面树干缠网络→男人事业纠缠）。",
        "page": "134"
      },
      {
        "id": "obj_hand_hide_flower",
        "object": "手放在自己背后且带有花",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "之前有别的异性、有隐瞒（男人手背后有花→之前另有别的女人隐瞒）。",
        "page": "134"
      },
      {
        "id": "obj_paired_flowers",
        "object": "花成双/两朵红花；花杆交叉；花高起到某宫开花",
        "category": "植物",
        "polarity": "中",
        "judgement": "两朵红花（财）=财来两路、两个项目；花杆交叉在一起=恋爱之象；花高起到某宫开花有气势→该宫六亲（如巽=女儿）优秀。",
        "page": "135"
      },
      {
        "id": "obj_white_dot_on_red",
        "object": "白点落在红色（红事/喜事之色）之上",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "白点=病人/身体不适之征象，落红事之上→家里有好事的同时也反映出不好的事（如建房子/办喜事的同时有人生病），喜忧并见。（白点仅作身体不适征象，不作寿命死亡判断）",
        "page": "139"
      },
      {
        "id": "obj_broken_utensils",
        "object": "破碗、破盆、破裂的古董、开关、变压器",
        "category": "场景",
        "polarity": "凶",
        "judgement": "开关/变压器等物体不好；破碗、破盆=败气；破裂的古董→漏财。窗/洞口在某宫→本宫之气漏掉。",
        "page": "142"
      },
      {
        "id": "obj_blood_red",
        "object": "像血一样的红色（血红的叶/物）",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "主血光之灾；但若本人从事医院、整容院、屠宰等见血行业，则职业应之、自己无事（凶象被职业化解）。",
        "page": "144"
      },
      {
        "id": "obj_red_flower_open",
        "object": "展开奔放的红花（尤中年人用）",
        "category": "植物",
        "polarity": "中",
        "judgement": "桃花诱惑、生理需求强；男命红=官杀又代表桃花→官杀色做桃花给自己带来烦恼和压力。",
        "page": "145"
      },
      {
        "id": "obj_crack_sprout",
        "object": "地面裂痕/裂缝中有暗色（食伤/子女色）如小草破土冒出",
        "category": "构图",
        "polarity": "凶",
        "judgement": "偷生的子女/私生子（暗色从隐藏的土里出来=偷生）；落辰位等→对应生肖年（辰=龙年）之子女应期。",
        "page": "146"
      },
      {
        "id": "obj_backpack_highstand",
        "object": "人背着包/背包；人站在高山、站得很高",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "背包=压力、负担（任何头像人背包都是不好之象）；站得高=压力大；登高+背包=去远方做事、外出奔波。人物腿不直/腿弯落某宫（如坎）→该流年运坎坷。",
        "page": "147"
      },
      {
        "id": "obj_red_eyes_cry",
        "object": "两眼发红/戴红色镜片眼镜（红=印=母，多见于土命）；手托下巴",
        "category": "人体",
        "polarity": "凶",
        "judgement": "红入眼=哭之象；红=印=母→哭母之象、为母忧愁；手托下巴+眼红更验。头发冲坎宫（坎主母亲）→冲母亲。",
        "page": "149"
      },
      {
        "id": "obj_split_structure",
        "object": "图片大结构从中间左右劈开（一条路/线/劈痕把画面分成两半）",
        "category": "构图",
        "polarity": "凶",
        "judgement": "分离之象：图左=父亲、右=母亲，左右分开→父母不合/离婚（年龄小者尤验，中间一条路把父母两色分开=父母离婚）；已婚者=离婚或分居；恋爱中者=异地恋、难走到一起、中间有人或事阻碍。头像阴阳分开=男女分开。",
        "page": "153"
      },
      {
        "id": "obj_food_in_mouth",
        "object": "红财在动物/人的嘴、口中（如红舌头在犬嘴里）",
        "category": "构图",
        "polarity": "中",
        "judgement": "从人（男人）身上得财、被人供养（之前男人经常给她钱）；但红财在犬嘴里对父亲不好。犬（乾卦）落坎宫且亮→头胎生子。",
        "page": "154"
      },
      {
        "id": "obj_glasses_reflection",
        "object": "眼镜镜片里/脸部小太极里出现人影",
        "category": "构图",
        "polarity": "中",
        "judgement": "镜片里/脸部小太极出现人影→身边有喜欢、追求自己的人（左眼镜里女性=有女性追她）；镜片里男女位置颠倒（左应男、右应女却相反）=阴盛阳衰、出现的对象不给力。脸部是整张图的一个小太极，很重要。",
        "page": "157"
      },
      {
        "id": "obj_object_press_head",
        "object": "圆形楼房/物体压在头顶",
        "category": "构图",
        "polarity": "凶",
        "judgement": "压头顶→头部不好、偏头痛、身体不好；白蓝色物体压自己=经济有压力。人背后房子多=多搬家之象。",
        "page": "158,159"
      },
      {
        "id": "obj_crane_construction",
        "object": "吊车/大吊/塔吊（尤金水组合图）",
        "category": "场景",
        "polarity": "中",
        "judgement": "从事建筑、工程、高架桥等行业（图片五行与象结合断行业）。横过图片的长物：在肩颈处→肩颈不好、在腰部→腰不好、在下部→腿脚不好。",
        "page": "160"
      },
      {
        "id": "obj_dark_fills_palaces",
        "object": "阴暗/黑气占据九宫每一个宫位（阴乱背景色遍布）",
        "category": "背景",
        "polarity": "凶",
        "judgement": "家财必退、六亲不合、闲气多、上当受骗、破财负债累累；每个宫都暗→各宫对应之流年都不好。",
        "page": "164"
      },
      {
        "id": "obj_animal_in_water",
        "object": "动物（如虎）落水/在水中；头/物体朝下",
        "category": "构图",
        "polarity": "凶",
        "judgement": "落水=被困之象、发挥不了能力、运气低下、有失职之意；印色之物（黄虎）落水→上学落榜、家运低落、母亲操心。头/物体朝下（虎头向下）→运气向下；朝上=运气向上。",
        "page": "166,167"
      },
      {
        "id": "obj_mouth_red_zhuque",
        "object": "嘴唇红润/嘴上有红（朱雀=火=说话）；印挂嘴上",
        "category": "人体",
        "polarity": "中",
        "judgement": "靠嘴、说话、口才挣钱的行业（朱雀代表说话；红=印挂嘴=需靠嘴说话挣钱）。",
        "page": "166"
      },
      {
        "id": "obj_missing_head_limbs",
        "object": "头像缺头/缺手（头部、手臂如被刀切掉一半）",
        "category": "构图",
        "polarity": "凶",
        "judgement": "缺头=与父亲缘分薄（额头=乾=父/丈夫/工作事业）→工作事业与感情皆不顺、易失恋晚婚；缺头又缺手（少一半）→对六亲不利、六亲缘薄。震位（男人/感情宫）缺→感情不顺；巽（钱财/姑姑）缺→财运差、伤姑姑。",
        "page": "170"
      },
      {
        "id": "obj_white_woman_helper",
        "object": "白色女性图像/人影（白=印=贵人/母亲）",
        "category": "构图",
        "polarity": "吉",
        "judgement": "有女性贵人相助；落坎宫（中年/男人宫）→帮忙的是中年或比自己大、带点男人性格的女性。",
        "page": "170,171"
      },
      {
        "id": "obj_mask_cover_chin",
        "object": "戴口罩/物体遮盖下巴（下巴属坤位）；印色物在坤宫缺一半",
        "category": "人体",
        "polarity": "凶",
        "judgement": "遮盖下巴→对母亲不利；白口罩/白手机壳（印=母亲）在坤宫缺一半，坤位的手也缺一半→坤宫问题大、母亲身体不好。",
        "page": "172"
      },
      {
        "id": "obj_qian_hand_clash_father",
        "object": "乾宫手/物体冲父位",
        "category": "构图",
        "polarity": "凶",
        "judgement": "乾手冲父亲→父亲身体不好。",
        "page": "172"
      },
      {
        "id": "obj_missing_green_gen_clash",
        "object": "缺绿色食伤、艮宫受冲",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "头像缺绿色食伤，又艮宫受冲→不容易怀孕，结婚几年未孕。",
        "page": "172"
      },
      {
        "id": "obj_skin_yellow_red",
        "object": "皮肤黄色带红色",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "皮肤黄色带红色，黄色是官、男人→老公有外遇；同时经济有纠缠、负债累累。",
        "page": "173"
      },
      {
        "id": "obj_hair_braid_clash_qian",
        "object": "头发辫子冲乾",
        "category": "人体",
        "polarity": "凶",
        "judgement": "头发辫子冲乾→男人位置不好，对男人、父亲、丈夫信息不利。",
        "page": "173"
      },
      {
        "id": "obj_sunglasses_confusion",
        "object": "戴墨镜/黑色眼镜遮眼",
        "category": "人体",
        "polarity": "凶",
        "judgement": "眼被遮挡→看事迷茫、判断不清；女命若人在青龙位，可兼看女汉子、有个性之象。",
        "page": "173"
      },
      {
        "id": "obj_crescent_center_gap",
        "object": "中宫黄色月牙/月牙缺一口",
        "category": "形态",
        "polarity": "凶",
        "judgement": "月牙为官星时，居中代表感情/工作常挂心；缺口代表官星不完整、能量减弱，对象或工作呈现条件不圆满、稳定度下降。月牙独亮则仍可保留阳光、有能力的一面。",
        "page": "174-178"
      },
      {
        "id": "obj_crescent_mouth_zhen",
        "object": "黄色月牙缺口/口向震宫",
        "category": "形态",
        "polarity": "中",
        "judgement": "月牙口向震宫，震主震、代表有脾气→本人说话比较直。",
        "page": "176"
      },
      {
        "id": "obj_cloud_exam_count",
        "object": "白云/白色云彩数量明显",
        "category": "场景",
        "polarity": "中",
        "judgement": "白云作印，可取考试、证件、贵人与房产；临时问考试时，云的数量可作为考试次数参考，大小不等则过程/结果不均。",
        "page": "179,180"
      },
      {
        "id": "obj_military_badge_shape",
        "object": "肩膀上黄色军警/制服标识形状",
        "category": "符号",
        "polarity": "中",
        "judgement": "黄色为官，形似军警/制服标识→对象或本人有当兵、公检法、监狱、公门单位信息。",
        "page": "180,181"
      },
      {
        "id": "obj_glasses_blue_wisdom",
        "object": "天蓝色眼镜/镜片颜色清亮",
        "category": "人体",
        "polarity": "吉",
        "judgement": "眼镜是天蓝色→代表人的智慧。",
        "page": "181"
      },
      {
        "id": "obj_rail_clash_gen",
        "object": "铁栏杆/栏杆状长条由乾宫冲向艮宫",
        "category": "构图",
        "polarity": "凶",
        "judgement": "铁栏杆冲艮宫→冲子息宫，直接影响生育功能，容易流产、不容易怀孕；同时冲腰腹，腰也不好。",
        "page": "182,183"
      },
      {
        "id": "obj_weak_mixed_green",
        "object": "淡绿色、黄中带绿、绿色转枯黄且不明显",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "绿色弱极、化成枯黄、杂色太重→子女信息弱，怀孕率降低。",
        "page": "182,183"
      },
      {
        "id": "obj_broken_ring",
        "object": "戒指/环状物破损、有暗影、切分官色",
        "category": "饰物",
        "polarity": "凶",
        "judgement": "戒指代表感情，戒指破损→因为感情的事不开心；戒指把黄色官虚拟分开→两个男人的象。",
        "page": "183,184"
      },
      {
        "id": "obj_cross_symbol",
        "object": "十字架/十字符号",
        "category": "符号",
        "polarity": "中",
        "judgement": "十字架代表信仰，也代表受伤、手术、医院之象；落什么宫位，就伤该宫位代表的人物。",
        "page": "184,185"
      },
      {
        "id": "obj_red_yellow_speckles",
        "object": "红色点点中夹黄色点点/杂色斑点",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "红色是财也是父亲，红色点点中夹黄色点点→父亲身体不好，脾胃肠胃不好。",
        "page": "183,184"
      },
      {
        "id": "obj_xun_cross",
        "object": "巽宫十字架/十字符号",
        "category": "符号",
        "polarity": "凶",
        "judgement": "巽宫有十字架→对姑姑身体不好，对自己的财不利，退财多。",
        "page": "185"
      },
      {
        "id": "obj_wine_glass_stem_white_light",
        "object": "红酒杯脚/器物脚有白光或白点",
        "category": "器物",
        "polarity": "凶",
        "judgement": "器物脚、腿脚位置带白光白点，结合乾艮等足腿宫位，可取腿脚摔伤、足膝不适、下肢受冲之象。",
        "page": "187,188"
      },
      {
        "id": "obj_wine_glass_catering",
        "object": "红酒杯/酒杯之象",
        "category": "器物",
        "polarity": "中",
        "judgement": "图中酒杯明显→酒店、餐饮、酒食行业之象。",
        "page": "187"
      },
      {
        "id": "obj_yellow_black_mixed",
        "object": "黄色官色中夹黑色/暗部",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "黄色官多且中间夹黑色→官旺官多，工作辛苦忙碌，婚姻质量不好；黑暗的地方都是不好的信息。",
        "page": "187"
      },
      {
        "id": "obj_white_duck_vehicle",
        "object": "小女孩骑白色鸭/白色动物承载人物",
        "category": "动物",
        "polarity": "中",
        "judgement": "白色承载物可取白色车辆、印星、娘家、房产、证件；人物骑乘其上，表示与车房证件或娘家资源关联较深。",
        "page": "188"
      },
      {
        "id": "obj_split_legs_kan",
        "object": "两条腿在坎宫分开",
        "category": "人体",
        "polarity": "凶",
        "judgement": "腿在坎宫分开，取分离之象；结合感情星所在宫位，可断对应坎年附近旧关系分开或情感阶段切换。",
        "page": "189"
      },
      {
        "id": "obj_duck_tail_qiankun_clash",
        "object": "鸭鸭后面的脚/线条冲乾坤",
        "category": "构图",
        "polarity": "凶",
        "judgement": "鸭鸭后面的脚冲乾，上面的字后面的条条冲坤→乾坤受冲，父母不合、父母离婚。",
        "page": "189"
      },
      {
        "id": "obj_yellow_foot_gen_mouth_zhen",
        "object": "黄色脚在艮、嘴冲震",
        "category": "构图",
        "polarity": "凶",
        "judgement": "黄色脚在艮，辛丑年官印组合→领证结婚；脚冲艮、嘴冲震→阳宫被破，男孩信息弱，震主口舌官司。",
        "page": "189"
      },
      {
        "id": "obj_abnormal_red_self_photo",
        "object": "本人照片脸上红色异常",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "本人照片太极点土，红色是印；脸上红色异常→本人有桃花，母亲身体也要看。",
        "page": "190"
      },
      {
        "id": "obj_small_person_in_frame",
        "object": "小人/人物符号在框框里",
        "category": "构图",
        "polarity": "凶",
        "judgement": "小人在框框里→被困之象；若为婚姻星小人，则婚姻弱、感情被困。",
        "page": "190"
      },
      {
        "id": "obj_green_person_white_dot",
        "object": "绿色小人旁边有白点",
        "category": "构图",
        "polarity": "凶",
        "judgement": "绿色小人代表老公婚姻，绿色小人旁边有白点→凶的符号组合，婚姻弱、被困。",
        "page": "190"
      },
      {
        "id": "obj_bracelet_ring_gen",
        "object": "手镯/圆圈落艮宫或手部艮象明显",
        "category": "饰物",
        "polarity": "中",
        "judgement": "手在艮宫有手镯圆形的圈→男人有牢狱之灾的信息；同时兼看艮宫子息事。",
        "page": "190"
      },
      {
        "id": "obj_face_neck_abnormal_red",
        "object": "脸上/脖子上异常红色",
        "category": "颜色态",
        "polarity": "凶",
        "judgement": "脸上和脖子红色不正常，虽来桃花但桃花有问题；红色异常亦作破财、官司口舌之象。",
        "page": "191"
      },
      {
        "id": "obj_wood_frame_clash_zhen",
        "object": "木框/木制边框冲震，震位木象缺半",
        "category": "构图",
        "polarity": "凶",
        "judgement": "木框冲震，震宫木少一半→对家里男人、儿子或青龙方男人信息不利。",
        "page": "191"
      },
      {
        "id": "obj_yellow_surround_body",
        "object": "黄色官色包围全身",
        "category": "构图",
        "polarity": "凶",
        "judgement": "黄色官色基本围住整个人→为情所困；九宫各宫见官色，则各宫对应流年都容易出现感情、工作或官事牵扯。",
        "page": "192,193"
      },
      {
        "id": "obj_two_yellow_dragons",
        "object": "两个黄色龙/黄色龙成对分开",
        "category": "动物",
        "polarity": "中",
        "judgement": "两个黄龙既可取两个男人、两次感情，也可取两份工作事业；龙象高，所应之人或事业有能力、有气势。",
        "page": "195"
      },
      {
        "id": "obj_white_background_seal",
        "object": "白色背景/白色印星大面积托住主体",
        "category": "背景",
        "polarity": "吉",
        "judgement": "白色印旺作学历、学校、证件、贵人、房车与靠山；印旺生身，学习工作上有扶助。",
        "page": "195,196"
      },
      {
        "id": "obj_self_photo_black_head_money",
        "object": "本人照片头部有黑色/蓝黑财色",
        "category": "人体",
        "polarity": "中",
        "judgement": "本人照片太极点土，黑色为财；财在头上→脑子里想钱、想着挣钱。财色均衡则可作财运不错，过重则成压力。",
        "page": "196,197"
      },
      {
        "id": "obj_iron_rail_clash_gen_self_photo",
        "object": "本人靠白色铁栏杆，栏杆冲艮",
        "category": "构图",
        "polarity": "凶",
        "judgement": "白色栏杆为食伤子女，栏杆冲艮子息宫→不利怀孕、生育和子女缘；身体靠栏杆亦有为子女付出、因子女操心之象。",
        "page": "197"
      },
      {
        "id": "obj_green_trees_split_two",
        "object": "绿色树木分成两片/被栏杆隔开",
        "category": "植物",
        "polarity": "凶",
        "judgement": "绿树为女命食伤、桃花与婚姻变化之象；树分两片主关系分开、两段关系；树在栏杆外，男人或桃花在外，被子女/阻隔之物挡住。",
        "page": "198,199"
      },
      {
        "id": "obj_old_man_withered_tree",
        "object": "高树、老树、白色或枯败的树",
        "category": "植物",
        "polarity": "凶",
        "judgement": "高树可取老男人、年龄大的男人；树带白、枯败或病态色，则所应之人状态弱、身体或运气不好。",
        "page": "200"
      },
      {
        "id": "obj_road_kan_look_back",
        "object": "人在路上行走并回头看，路落坎宫",
        "category": "场景",
        "polarity": "中",
        "judgement": "路是出行、变动和离开的象；人在坎宫路上回头看→对应坎年工作、住处或房产事项纠结，想走又走不掉。",
        "page": "201,202,203"
      },
      {
        "id": "obj_shortpants_three_holes",
        "object": "短裤/臀部位置出现三个洞点",
        "category": "人体",
        "polarity": "中",
        "judgement": "臀部位置有三个洞点，可直取屁股上有三颗痣或三处印记。",
        "page": "202"
      },
      {
        "id": "obj_red_road_dark_shadow",
        "object": "红色路面暗淡、有黑影",
        "category": "场景",
        "polarity": "凶",
        "judgement": "红路作印与房子，色暗则房子信息不新、不纯；路带暗影，出行、房产、学习、母亲或贵人事上有阻力。",
        "page": "202,203"
      },
      {
        "id": "obj_bad_text_words",
        "object": "图片中的不吉文字/黑暗残缺字",
        "category": "文字",
        "polarity": "凶",
        "judgement": "头像文字本身带负面含义，或文字黑暗、残缺、压身→心情不开心、事情不顺，语言口舌信息也重。",
        "page": "204"
      },
      {
        "id": "obj_axe_clash_qian",
        "object": "斧头倾斜、斧柄或斧身冲乾宫",
        "category": "凶器",
        "polarity": "凶",
        "judgement": "斧头形不好、冲乾→对父亲、工作、头部和口舌官非信息不利；斧刃有缺口亦主牙齿不好。",
        "page": "215,216"
      },
      {
        "id": "obj_dark_building_prison",
        "object": "阴暗、封闭、被遮盖的房屋建筑",
        "category": "场景",
        "polarity": "凶",
        "judgement": "暗色封闭建筑可取牢狱、拘束、被困之象；若宫位与官杀、口舌、凶器组合，应看官非拘束信息。",
        "page": "216"
      },
      {
        "id": "obj_doll_dark_surrounded",
        "object": "娃娃/小人躺倒，被暗色围住",
        "category": "人物",
        "polarity": "凶",
        "judgement": "小人躺倒、四周阴暗包围→本人运气低迷，被事困住，容易有小人、官司口舌或拘束信息。",
        "page": "217"
      },
      {
        "id": "obj_hands_crossed_trapped",
        "object": "双手交叉，人物背后有圆圈/框圈",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "双手交叉为受束缚，背后圈框为被困；组合后取牢狱、官非、不得自由或事情被套住之象。",
        "page": "217"
      },
      {
        "id": "obj_black_clothes_split",
        "object": "黑色衣服分成两片/黑色财色分裂",
        "category": "人体",
        "polarity": "凶",
        "judgement": "黑色分裂为两片，可取两段桃花、两份财事；黑财色过重又分裂，易因女人、钱财或欲望引出烦恼。",
        "page": "218"
      },
      {
        "id": "obj_tree_firecracker_factory",
        "object": "树木旁有枪、红灯笼、爆竹火器组合",
        "category": "场景",
        "polarity": "凶",
        "judgement": "枪、火、红灯笼、爆竹等组合烧木，可取火器、爆竹、烟花、火性行业；木被火枪冲烧，兼看伤灾、爆炸、头部或肝胆火气之象。",
        "page": "219,220"
      },
      {
        "id": "obj_gun_qian_to_li",
        "object": "枪/火器从乾宫冲向离宫",
        "category": "凶器",
        "polarity": "凶",
        "judgement": "枪从乾出发冲离，离火克乾金；乾代表男人、丈夫、父亲、工作，组合后看男人、丈夫、父亲或工作出事、受伤、官非。",
        "page": "221"
      },
      {
        "id": "obj_balcony_glass_trapped",
        "object": "人站阳台望外，被玻璃/栏台挡住",
        "category": "场景",
        "polarity": "凶",
        "judgement": "想出去又被玻璃和阳台挡着→被困之象；若身上财色过多，则为因财而困、负债或资金回不来。",
        "page": "222"
      },
      {
        "id": "obj_fists_in_zhen",
        "object": "两拳/双手握拳落震宫",
        "category": "姿态",
        "polarity": "中",
        "judgement": "两拳在震，震主动、口舌、争斗；配坎宫被困姿势，可看争执、压力、想动不能动。",
        "page": "222"
      },
      {
        "id": "obj_inverted_yellow_cat",
        "object": "黄色猫倒立、闭眼、躺着",
        "category": "动物",
        "polarity": "凶",
        "judgement": "黄色猫为官星，倒立为官倒行，闭眼为迷茫；官旺流年引动官司口舌，也主工作和感情迷茫、运势下滑、对象不给力。",
        "page": "223,224"
      },
      {
        "id": "obj_closed_eyes_vehicle",
        "object": "动物/人物闭眼，且坎象车船明显",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "闭眼为看不清、迷糊；坎为船也为车，闭眼加倒立凶象，可取开车、行路时迷糊失误、车事官非。",
        "page": "224"
      },
      {
        "id": "obj_dark_deer_horns",
        "object": "阴暗背景中的梅花鹿，鹿角尖多",
        "category": "动物",
        "polarity": "凶",
        "judgement": "鹿角尖多为尖刀煞；角冲坤对母亲不利，鹿头为乾又带尖，兼伤父亲信息；整体阴暗则运气和身体信息都弱。",
        "page": "224"
      },
      {
        "id": "obj_dark_bg_white_dots",
        "object": "阴暗背景中很多白点",
        "category": "背景",
        "polarity": "凶",
        "judgement": "阴暗头像加白点为凶象；落子女信息时，子女身体时常不好或易受惊吓；也主整体运气不稳。",
        "page": "224"
      },
      {
        "id": "obj_water_wash_head",
        "object": "头被水冲/水淹头部",
        "category": "构图",
        "polarity": "凶",
        "judgement": "水多冲头，水旺成病→肾虚肾弱；头部受冲又牵父母，坎先天为坤看母亲，头为乾看父亲。",
        "page": "225,226"
      },
      {
        "id": "obj_hands_hold_head",
        "object": "双手抱头/手捂头",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "双手抱头有派出所、拘束、牢狱、官非之象；手为艮，手在坎高举，可取为朋友、兄弟或同辈争斗。",
        "page": "225,226"
      },
      {
        "id": "obj_neck_loop_gen",
        "object": "脖子艮位有环扣/套子/挂件",
        "category": "人体",
        "polarity": "凶",
        "judgement": "脖子艮位有物套着，配双手抱头和坎位受冲，拘束、派出所、官非象更明显；艮也可取狗、少男、朋友之象。",
        "page": "225,226"
      },
      {
        "id": "obj_unstable_toetip_pose",
        "object": "坐姿似坐非坐，两脚尖着地",
        "category": "姿态",
        "polarity": "凶",
        "judgement": "身体姿势不稳、两脚尖着地→脚踝扭伤、脚下不稳；脚尖冲坎，亦冲母亲位。",
        "page": "227"
      },
      {
        "id": "obj_can_lower_abdomen_scissor_legs",
        "object": "小腹位置有易拉罐/物体，双腿形成剪刀煞",
        "category": "人体",
        "polarity": "凶",
        "judgement": "小腹部位有物，双腿叉开成剪刀煞→小腹、子宫、妇科、手术之象；脸带笑容时可兼看良性。",
        "page": "227"
      },
      {
        "id": "obj_broken_yellow_floor_tiles",
        "object": "黄色地板砖凌乱、破碎，尤兑乾宫",
        "category": "场景",
        "polarity": "凶",
        "judgement": "女命黄色为官，黄色地砖多而乱、破碎→感情婚姻不稳、男人破败；兑乾破碎也主父亲、男人、投资工程、口舌破财。",
        "page": "230,231"
      },
      {
        "id": "obj_empty_chair",
        "object": "空椅子/椅子无人坐",
        "category": "场景",
        "polarity": "凶",
        "judgement": "椅子空没人坐，好像有人走开的意思；配病色、破碎宫位时，看家中有人离开、病灾或关系空缺。",
        "page": "230"
      },
      {
        "id": "obj_center_well",
        "object": "中宫类似井/井口的物体",
        "category": "场景",
        "polarity": "凶",
        "judgement": "中宫有类似井的东西，中宫看母亲和家宅核心→母亲脾胃不好，家中核心气场弱。",
        "page": "231"
      },
      {
        "id": "obj_long_messy_yellow_hair",
        "object": "金黄色长发很长很乱并压头",
        "category": "人体",
        "polarity": "凶",
        "judgement": "黄色官色压头、头发乱→因感情婚姻的事压得难受、烦恼多；官运流年更明显。",
        "page": "232"
      },
      {
        "id": "obj_zhen_triangle",
        "object": "震宫三角形/三角结构",
        "category": "形态",
        "polarity": "凶",
        "judgement": "震为婚姻、男人、青龙位，震有三角形→三角恋、外遇或第三方牵扯；也不利婚姻沟通。",
        "page": "232"
      },
      {
        "id": "obj_dark_cloud_net",
        "object": "阴暗云雾构成网状/天网之象",
        "category": "背景",
        "polarity": "凶",
        "judgement": "云构成天网，宫位阴暗重，配阴暗房屋与财色暗影，主被困、经济纠纷、官非拘束。",
        "page": "232"
      },
      {
        "id": "obj_dark_house_prison",
        "object": "乾坎艮等宫阴暗房子/暗房",
        "category": "场景",
        "polarity": "凶",
        "judgement": "阴暗的房子形成牢房、被困之象；与经济纠纷、暗财、官杀、凶器同现时，看牢狱或拘束信息。",
        "page": "232"
      },
      {
        "id": "obj_missing_head_qian",
        "object": "先天乾位缺头/头像缺头",
        "category": "构图",
        "polarity": "凶",
        "judgement": "缺头所在宫位对该宫代表人物不利；先天乾位没有头，父亲宫位有问题。若后天乾再有插座、暗影等凶符号，父亲信息共振加重。",
        "page": "233,234"
      },
      {
        "id": "obj_socket_qian",
        "object": "乾宫插座/插头/电器符号",
        "category": "器物",
        "polarity": "凶",
        "judgement": "后天乾宫有插座等电器凶符号，主父亲身体信息不好；与先天乾缺头同见时，先后天共振。",
        "page": "234"
      },
      {
        "id": "obj_withered_yellow_leaves_palace",
        "object": "枯干枯黄、下垂的树叶花草落宫",
        "category": "植物",
        "polarity": "凶",
        "judgement": "枯黄、下垂、卷形、败气的叶子花草落任一宫位，都是败落衰败之气；按宫位和十神断运气、身体、婚姻、财运下滑。",
        "page": "235,236"
      },
      {
        "id": "obj_xuanwu_reverse",
        "object": "玄武位过高、破损或过暗",
        "category": "四象",
        "polarity": "凶",
        "judgement": "玄武要有靠山但不能过高，坎宫不能破损和过暗；破损破祖业、贵人不给力，坎不好影响子年运气。",
        "page": "237"
      },
      {
        "id": "obj_qinglong_reverse",
        "object": "青龙位太低/空缺",
        "category": "四象",
        "polarity": "凶",
        "judgement": "青龙反局不利男人、事业、男丁；女图青龙空，男人不给力；青龙高而秀丽，男人得力、得男贵人帮助。",
        "page": "237,238"
      },
      {
        "id": "obj_zhuque_reverse",
        "object": "朱雀位太乱、太满、挡阳光",
        "category": "四象",
        "polarity": "凶",
        "judgement": "朱雀反局影响学业、文采和事业发展；离宫过满，阳光不透，阴气旺，运气受阻。",
        "page": "238"
      },
      {
        "id": "obj_baihu_reverse",
        "object": "白虎位高过青龙或太空",
        "category": "四象",
        "polarity": "凶",
        "judgement": "白虎高过青龙，女人压男人、伤男人；白虎太空，则留不住女人、女人不给力。",
        "page": "238"
      },
      {
        "id": "obj_red_teapot_zhen",
        "object": "红色茶壶落震宫，壶把在震、壶口向乾",
        "category": "器物",
        "polarity": "吉",
        "judgement": "茶壶为主题物，红色官在震得木生；震为青龙、权利、地位，主有管事地位。壶口对茶杯，可取开会、招待、商谈。",
        "page": "238,239"
      },
      {
        "id": "obj_white_teapot_zhen",
        "object": "白色茶壶落震宫",
        "category": "器物",
        "polarity": "凶",
        "judgement": "白色金在震宫，金克震木，震代表权利功能被压住；青龙位有白色克青龙，喜事容易受阻。",
        "page": "239"
      },
      {
        "id": "obj_bridge_powerline_home",
        "object": "桥、高架桥、高压线、电线杆等落某宫",
        "category": "场景",
        "polarity": "中",
        "judgement": "头像论住宅周围风水物体：桥、高架、高压线、电线杆落何宫，现实家里或家附近对应方位有相类物；形像什么，现实就有什么。",
        "page": "240,241,242"
      },
      {
        "id": "obj_big_head_dark_palace",
        "object": "大头像脸部某宫位暗淡/凹陷/暗影",
        "category": "人体",
        "polarity": "凶",
        "judgement": "本人大头像要在脸部头部打九宫格；某宫暗淡凹陷，流年有波动，该宫代表的人物和事受影响。乾暗对父亲不利，坤兑暗易耗财损财。",
        "page": "243,244"
      },
      {
        "id": "obj_big_head_missing_ear_chin",
        "object": "大头像缺耳朵、缺头、缺下巴",
        "category": "人体",
        "polarity": "凶",
        "judgement": "大头像缺耳朵头都不好，缺头对父亲不利，缺下巴对母亲不利；左右脸明暗可体现父母、妻子信息。",
        "page": "244"
      },
      {
        "id": "obj_withered_yellow_leaf_waterdrops",
        "object": "黄色枯叶/枯黄叶子上有水珠",
        "category": "植物",
        "polarity": "凶",
        "judgement": "枯黄叶子为主题，大象不好；叶子是木而枯黄败气，主肝不好、精神状态不好。黄色作官时，感情姻缘质量下跌；中宫叶子也看母亲身体。",
        "page": "245,246"
      },
      {
        "id": "obj_peeling_ground_around_leaf",
        "object": "枯叶四周地面破损、掉皮、白地黑斑",
        "category": "场景",
        "polarity": "凶",
        "judgement": "中宫枯叶周围地面破损掉皮，头像格局下降；家宅风水不好，家人易有身体不适，财气不好。",
        "page": "245,246"
      },
      {
        "id": "obj_yellow_table_plates_press",
        "object": "黄色桌面/桌子上有盘子压着",
        "category": "器物",
        "polarity": "凶",
        "judgement": "女命黄色桌子为官、感情；桌面上盘子压着，重感情但感情被压制，有长期交往而不轻松的关系。",
        "page": "247"
      },
      {
        "id": "obj_yellow_background_seal_male",
        "object": "男命黄色背景大面积，黑色文字同见",
        "category": "背景",
        "polarity": "中",
        "judgement": "男命金太极，黄色土为印；印多思想固执、古板较真、恋家，黑字水为食伤，食伤又喜自由，形成矛盾性格。",
        "page": "248"
      },
      {
        "id": "obj_sanguan_zhong_three_marks",
        "object": "中宫三个标志/三个明显数象",
        "category": "数字",
        "polarity": "中",
        "judgement": "断本人兄弟姊妹数时，先看震宫和中宫；震宫字太多无法取数时，看中宫数象。中宫三个标志，可取兄弟姊妹三人。",
        "page": "249,250"
      },
      {
        "id": "obj_sanguan_half_word_damage",
        "object": "六亲个数位置出现半个字/半个物体/残缺数象",
        "category": "数字",
        "polarity": "凶",
        "judgement": "六亲个数位置出现半个字、半个物、残缺数字，可作折损数看；对应辈分六亲有病伤、残缺、缘分不全或折损信息。",
        "page": "251,252,258,272"
      },
      {
        "id": "obj_sanguan_vehicle_plate",
        "object": "车牌号/连续数字位于母亲下半部",
        "category": "数字",
        "polarity": "中",
        "judgement": "看母亲姊妹个数时，图片下半部车牌号等连续数字可作为母亲辈数象参考；按明显数字取数。",
        "page": "255"
      },
      {
        "id": "obj_van_tail",
        "object": "面包车后面/车尾作头像",
        "category": "车辆",
        "polarity": "中",
        "judgement": "面包车作头像格局较低，多为辛苦挣钱之象；红官克金、火炼金时，兼有技术、维修、水电、水钻等行业信息。",
        "page": "253,254"
      },
      {
        "id": "obj_yellow_wood_strips_many",
        "object": "黄色木条很多、成片成支在身上",
        "category": "植物/构图",
        "polarity": "凶",
        "judgement": "女命黄色木条为官，支数多、分布多→桃花多、感情经历多；黄色暗淡则男方不给力，恋爱难成。",
        "page": "256,257"
      },
      {
        "id": "obj_person_walk_out_shed",
        "object": "人物从棚子/木架中走出来",
        "category": "场景",
        "polarity": "中",
        "judgement": "从棚子里走出来，取从家里走出来、离家创业、自己出来做事之象。",
        "page": "257"
      },
      {
        "id": "obj_robot_black_white_bg",
        "object": "黑色机器人居中，白色背景生扶",
        "category": "人物/器物",
        "polarity": "吉",
        "judgement": "黑色机器人为水象，白色印背景生黑水，金生水组合明显；从事金水、水器材、制冷电器等行业，且有贵人和单位扶助。",
        "page": "259"
      },
      {
        "id": "obj_robot_yellow_shoulders",
        "object": "机器人肩膀有黄色物体",
        "category": "构图",
        "polarity": "中",
        "judgement": "黄色官在肩膀，官有但偏弱；配白印生身，可取公司职位、管理能力，男方或官星能力偏弱。",
        "page": "259,260"
      },
      {
        "id": "obj_coin_four_ring_big_xiang",
        "object": "震宫四个铜钱圆环互套成一个大图",
        "category": "饰物/数字",
        "polarity": "中",
        "judgement": "四圆铜钱互套可取父亲姊妹四人；若四环成一个大图，断本人姊妹时按大象取一，再合旁边字数取总数。",
        "page": "261,262"
      },
      {
        "id": "obj_flower_lines_count_peach",
        "object": "艳花/花枝条数明显",
        "category": "植物",
        "polarity": "中",
        "judgement": "几条艳花可取几个桃花；花枝、果实、中宫偏右大花等，也可作为父母姊妹个数的数象。",
        "page": "262,263"
      },
      {
        "id": "obj_book_point_qian_leaf_zhen",
        "object": "书尖冲乾、尖叶冲震",
        "category": "文具/植物",
        "polarity": "凶",
        "judgement": "书尖冲乾、尖叶冲震，乾震同为父亲相关位，主父亲受伤、身体不利；震主腰腿，亦看父亲腰不好。书落某宫，则该宫对应流年有证件、考试、学习之事。",
        "page": "263,264"
      },
      {
        "id": "obj_broccoli_white_plate",
        "object": "绿色菜花在白色盘子中，颜色暗淡",
        "category": "食物",
        "polarity": "凶",
        "judgement": "男命绿色菜花为财和感情，白盘金克绿木且绿财暗淡→财与感情受克、不稳。",
        "page": "265,266"
      },
      {
        "id": "obj_red_meat_girl",
        "object": "红色肉做的女孩/肉质人物",
        "category": "食物/人物",
        "polarity": "凶",
        "judgement": "红色肉做的女孩在中间，表示心中有女孩；红色官杀多克身，易为女人、感情或工作辛苦所伤，也可取海鲜养殖、肉食水产生意。",
        "page": "266"
      },
      {
        "id": "obj_qian_plate_gap",
        "object": "盘子乾宫有缺口",
        "category": "器物",
        "polarity": "凶",
        "judgement": "盘子乾宫有缺，乾代表祖业、父亲、上代，乾缺则祖业不好、上代信息弱。",
        "page": "266"
      },
      {
        "id": "obj_li_two_horns",
        "object": "头上两个角落离宫，离位高强",
        "category": "人体/数字",
        "polarity": "中",
        "judgement": "离位高强，头上两个角成双数→头胎女儿信息；头上两个角也可取姐妹二人。",
        "page": "268,269"
      },
      {
        "id": "obj_lower_two_hands",
        "object": "下方两只手/坎宫有手有物体",
        "category": "人体/数字",
        "polarity": "中",
        "judgement": "坎有手有物体且不空，可看二胎儿子；下方两手也可取两个弟弟。",
        "page": "268,269"
      },
      {
        "id": "obj_sugarcane_green_leaves",
        "object": "甘蔗上绿色叶多，叶在图片顶部/外边",
        "category": "植物",
        "polarity": "中",
        "judgement": "女命绿叶为食伤子女，绿色多子女信息强；绿叶在外边、图片顶部，主子女在外地上学或在外。",
        "page": "270,271"
      },
      {
        "id": "obj_yellow_bamboo_slips_two",
        "object": "两根黄色竹简，一短细一粗长",
        "category": "植物/器物",
        "polarity": "中",
        "judgement": "黄色竹简为官和婚姻；细短者信息弱，可取第一任丈夫或第一段婚姻弱；粗长者能力较强，可取第二段婚姻。",
        "page": "271"
      },
      {
        "id": "obj_sugarcane_dark_red_rod",
        "object": "甘蔗杆暗红色",
        "category": "植物",
        "polarity": "凶",
        "judgement": "暗红色财代表父亲时，父亲身体不好，心脏、血压、脑部方面要看。",
        "page": "271"
      },
      {
        "id": "obj_water_wood_no_officer",
        "object": "水多、水旺生木，土官不出现",
        "category": "颜色态",
        "polarity": "中",
        "judgement": "水旺生木，食伤旺而官不现；女命婚姻弱、男人吸引力不足，同时旺子女、喜小孩、喜自由。",
        "page": "273,274"
      },
      {
        "id": "obj_qian_road_husband_out",
        "object": "乾宫有路",
        "category": "场景",
        "polarity": "中",
        "judgement": "乾宫有路，乾为丈夫/男人/父亲，路为外出，女图可取丈夫顺路外出、常年在外。",
        "page": "274"
      },
      {
        "id": "obj_bug_eaten_branch",
        "object": "枝叶被虫咬、破损",
        "category": "植物",
        "polarity": "凶",
        "judgement": "枝叶被虫咬烂，落在六亲个数或对应宫位，代表该辈分六亲有病伤折损；木主肝胆，落巽可看姑姑肝胆。",
        "page": "275,276"
      },
      {
        "id": "obj_white_print_bright_dark_house",
        "object": "白色印星明暗不同",
        "category": "颜色态",
        "polarity": "中",
        "judgement": "女命水太极，白色金为印和房产；明亮白印为新房，暗淡白印为老房或二手房，白印明显可取多套房子。",
        "page": "276"
      },
      {
        "id": "obj_dead_tree_zhen",
        "object": "震宫大树但为死树",
        "category": "植物",
        "polarity": "凶",
        "judgement": "震宫大树为老大、哥哥或父亲位，死树为病败之象，对老大/哥哥/父亲一辈健康不利。",
        "page": "277"
      },
      {
        "id": "obj_single_white_flower",
        "object": "独白花一枝/孤枝白花",
        "category": "植物",
        "polarity": "凶",
        "judgement": "独白花一枝为孤独之象；白花为印，配淡黄官弱、蓝水冲官，主婚姻弱、感情不稳。",
        "page": "279"
      },
      {
        "id": "obj_pale_yellow_rod_clash_kan_zhong",
        "object": "淡黄色杆冲坎并冲中宫",
        "category": "植物/构图",
        "polarity": "凶",
        "judgement": "淡黄杆为官，色太淡太模糊官弱；杆冲坎，坎为女性生殖和生产宫，主流产或生殖事项；冲中宫土，脾胃不好。",
        "page": "279,280"
      },
      {
        "id": "obj_flower_center_shadow_chest",
        "object": "小花中心有暗影，落胸腹中部",
        "category": "植物/人体",
        "polarity": "凶",
        "judgement": "花心有暗影，又在图片胸腹中部，主胃部、脾胃不适；提示看图中细节。",
        "page": "280"
      },
      {
        "id": "obj_single_object_split_left_right",
        "object": "单一主题物需要划分左右上下",
        "category": "方法/构图",
        "polarity": "中",
        "judgement": "一张图片只有一个物体时，把该物体自身划分左右和上下：左父右母、上父下母，再取形、象、数。",
        "page": "281"
      },
      {
        "id": "obj_three_fingers_zhen",
        "object": "震位三个伸开的手指",
        "category": "人体/数字",
        "polarity": "中",
        "judgement": "震位三个伸开的手指可取本人姊妹三个；若其中一个方向不同、未伸开，不代表本人姊妹数。",
        "page": "281,282"
      },
      {
        "id": "obj_apple_qian_scar",
        "object": "红苹果乾位/乾坎间有伤疤",
        "category": "果实",
        "polarity": "凶",
        "judgement": "红苹果乾位有伤，乾坎之间有疤；乾为父亲，坎为爷爷、祖业，主父亲上面或祖上缘分浅、祖业不丰。",
        "page": "283"
      },
      {
        "id": "obj_cup_like_body",
        "object": "杯子作为主题物",
        "category": "器物",
        "polarity": "中",
        "judgement": "杯子主题物可类比本人的长相和身体形态，书例取本人微胖；主题物小于背景时，可缩小太极套在杯子上断。",
        "page": "285,286"
      },
      {
        "id": "obj_ice_cube_faces_count",
        "object": "杯子里的冰块面数",
        "category": "数字/器物",
        "polarity": "中",
        "judgement": "杯子左侧冰块有三个面，可取本人姊妹三人；杯子上下划分，上为父下为母，冰块形面可取父母姊妹数。",
        "page": "286,287"
      },
      {
        "id": "obj_yellow_theme_print_male",
        "object": "男命黄色主题色多，财不明显",
        "category": "颜色态",
        "polarity": "中",
        "judgement": "男命黄色土为印，黄色主题多、财不亮，官印明显→爱学习研究，偏工作单位路线；交印运可办证、考编、工作事项。",
        "page": "288,289"
      },
      {
        "id": "obj_dark_water_male_toetip",
        "object": "男命暗水多，脚尖在坎宫着地",
        "category": "人体/颜色态",
        "polarity": "凶",
        "judgement": "男命暗水多，食伤多而阴暗，主肾虚、负债、感情不顺；脚尖着地落坎宫，坎年脚踝易扭伤。",
        "page": "290,291"
      },
      {
        "id": "obj_lamp_pole_three_lines",
        "object": "电线灯杆上三横/三角形",
        "category": "器物/数字",
        "polarity": "中",
        "judgement": "左侧电线灯杆上三横或三角，可取父亲姊妹三人；复杂图先取大结构，再取关键象数。",
        "page": "292"
      },
      {
        "id": "obj_floor_tiles_five_lanes",
        "object": "地面砖分五道/五个大分割块",
        "category": "场景/数字",
        "polarity": "中",
        "judgement": "地面砖很多时，不按细小竖条，而先取大结构；地面分五个道，可取母亲姊妹五人。",
        "page": "293"
      },
      {
        "id": "obj_messy_cartoon_impure_colors",
        "object": "卡通人物颜色笔画乱，黄红不正，眼睛迷茫",
        "category": "人物/颜色态",
        "polarity": "凶",
        "judgement": "图乱如卦乱，颜色乱、头发衣纹乱、眼睛迷茫→情绪波动、心乱、想得多、精神状态不好、小人多；火旺流年口舌多。",
        "page": "294,295"
      },
      {
        "id": "obj_impure_green_qian_hand",
        "object": "乾宫绿不绿蓝不蓝，乾宫有手出来",
        "category": "构图/颜色态",
        "polarity": "凶",
        "judgement": "男命乾宫财色变质，又有手（比肩/朋友）伸出→感情不顺，女友或财被别人、朋友介入。",
        "page": "294,295"
      },
      {
        "id": "obj_kun_wall_corner_clash_head",
        "object": "坤宫墙角/木物冲头",
        "category": "场景/人体",
        "polarity": "凶",
        "judgement": "坤宫墙角冲头、木物从上来打头→偏头痛、头部受伤、精神受刺激；头为父亲，坤冲头也作父母不合。",
        "page": "296,297"
      },
      {
        "id": "obj_black_wavy_clothes_male",
        "object": "男命身上黑色波浪形衣服",
        "category": "人体/颜色态",
        "polarity": "凶",
        "judgement": "男命黑色为财和感情，黑衣波浪形→恋爱不稳，女朋友情绪不稳。",
        "page": "297"
      },
      {
        "id": "obj_panda_eating_western_food",
        "object": "白色熊猫吃西餐",
        "category": "动物/食物",
        "polarity": "中",
        "judgement": "熊猫吃东西，取本人爱吃、爱享受；西餐为西方国家之象，取向往国外或西方生活。",
        "page": "298"
      },
      {
        "id": "obj_window_green_tree_li",
        "object": "离宫窗户外淡绿色树",
        "category": "场景/植物",
        "polarity": "凶",
        "judgement": "男命淡绿为财，色淡则感情弱；离宫窗户有财，财顺窗户跑出去，兼取外出、漏财、恋爱不稳。",
        "page": "298,299"
      },
      {
        "id": "obj_kun_yellow_picture_certificate",
        "object": "坤宫黄色画/黄色印象",
        "category": "符号/颜色态",
        "polarity": "中",
        "judgement": "黄色画为印，印代表学习、证件、考试；坤宫对应未申流年，印旺或火生土时可办证、学习、找临时工作。",
        "page": "299,300"
      },
      {
        "id": "obj_gen_half_pot",
        "object": "艮宫盆子少一小半",
        "category": "器物",
        "polarity": "凶",
        "judgement": "盆子少一半，落艮宫丑寅位→2021/2022 收入成就少一些，不完整、不圆满。",
        "page": "300"
      },
      {
        "id": "obj_four_square_windows_count",
        "object": "两个四方窗户/四方口取数",
        "category": "场景/数字",
        "polarity": "中",
        "judgement": "一个四方口可取四个人，两个四方窗可取八；形数取象可用于父亲姊妹个数等三关。",
        "page": "302"
      },
      {
        "id": "obj_flower_center_seven",
        "object": "花心七数/花心明显七点",
        "category": "植物/数字",
        "polarity": "中",
        "judgement": "花心形成七数，可取父亲姊妹七人；内父外母或左右内外分法需按图形大局灵活划分。",
        "page": "303"
      },
      {
        "id": "obj_head_missing_parent_weak",
        "object": "男性头像缺头且缺财色/印色弱",
        "category": "构图/颜色态",
        "polarity": "凶",
        "judgement": "男命缺绿色财又财弱、黄色印淡而不正，头部又缺→父母缘分薄、学业不利；暗紫红也可取烧烤火性行业。",
        "page": "304"
      },
      {
        "id": "obj_hands_zhen_technical",
        "object": "手在震宫、靠手做事",
        "category": "人体",
        "polarity": "中",
        "judgement": "手在震，震主动、事业、工作、技术→靠手干技术活挣钱；手臂冲坎，坎年运气受冲不稳。",
        "page": "304"
      },
      {
        "id": "obj_dark_male_avatar_pressure",
        "object": "男性头像整体阴暗、表情忧郁",
        "category": "背景/人物",
        "polarity": "凶",
        "judgement": "图片太阴暗，本人状态不好、忧郁、有压力；表情忧伤，恋爱易失恋。",
        "page": "305,306"
      },
      {
        "id": "obj_red_teapot_zhen_level",
        "object": "红色茶壶在震宫（格局章复讲）",
        "category": "器物",
        "polarity": "吉",
        "judgement": "红色茶壶官在震宫得生，震为能力、权利、地位，主管事地位；象与颜色宫位搭配到位，格局较好。",
        "page": "309"
      },
      {
        "id": "obj_water_wood_cloud_press_tree",
        "object": "水生木但白云压绿树",
        "category": "场景/植物",
        "polarity": "凶",
        "judgement": "水生木组合有财，但白云金压绿色树木，金克木，经济受困；水旺通关可缓解。",
        "page": "310"
      },
      {
        "id": "obj_blurry_muddy_image",
        "object": "背景与主题物模糊、浑浊、不清晰",
        "category": "背景",
        "polarity": "凶",
        "judgement": "图片模糊、结构杂乱、浑浊，格局低，发挥不了好的作用；头像浑浊，心境与状态也不清爽。",
        "page": "311"
      },
      {
        "id": "obj_flying_theme_zhen_to_qian",
        "object": "主题物展翅腾飞，从震飞向乾",
        "category": "构图",
        "polarity": "吉",
        "judgement": "火生土官印相生、地面有财、主题物展翅腾飞有力度，从震飞向乾，象有力、层次较高。",
        "page": "311,312"
      },
      {
        "id": "obj_logo_palace_missing",
        "object": "LOGO 某宫图案缺少",
        "category": "LOGO",
        "polarity": "凶",
        "judgement": "LOGO 某宫图案缺少，该宫气场变弱，对应流年变弱。",
        "page": "313"
      },
      {
        "id": "obj_logo_palace_cross_blade",
        "object": "LOGO 某宫图案过乱、交叉、像刀剑",
        "category": "LOGO",
        "polarity": "凶",
        "judgement": "LOGO 宫位图案过乱、交叉、像刀剑或不好的象，该宫对应流年不佳；每横每竖都要看是否冲宫。",
        "page": "313,314"
      },
      {
        "id": "obj_logo_kodak_zhen_clash",
        "object": "LOGO 震宫受冲（柯达例）",
        "category": "LOGO",
        "polarity": "凶",
        "judgement": "震宫代表地位、名气，LOGO 震宫受四剑冲，震对应流年出现大不顺；红色火冲震，可取被别的信息、软件或竞争形态冲破。",
        "page": "314"
      },
      {
        "id": "obj_logo_apple_gap_arc",
        "object": "苹果 LOGO 圆弧凸起、缺口、变小",
        "category": "LOGO",
        "polarity": "中",
        "judgement": "LOGO 圆弧凸起、缺口、向下变小等形态可配九宫流年看市场名气、震荡、热度下降；可用倒九宫或常规九宫。",
        "page": "315"
      },
      {
        "id": "obj_logo_smile_clash_qian_dui",
        "object": "笑脸 LOGO 冲兑乾，坎位开口",
        "category": "LOGO",
        "polarity": "凶",
        "judgement": "笑脸图案冲兑宫和乾宫，兑乾对应流年或人物事项不顺；坎位开口也不是好象。可把笑脸放大用小九宫分析。",
        "page": "316"
      }
    ]
  },
  "jiugong": {
    "module": "avatar-jiugong",
    "version": 1,
    "source": {
      "book": "边永涛2024微信头像铁口断（317页）",
      "pagesCovered": "22-317 起（含八卦九宫详解、九宫六亲定位本位图、人体九宫/整图当人体、先后天对应、阴阳宫、白点煞、单宫分析法、九宫配流年地支/流月、跨宫追色技法、中宫小太极、艮宫受冲、震宫阳象、十字架落宫、四象反局、大头像九宫、头像看住宅风水、三关取数与 LOGO 九宫同法）",
      "note": "九宫八卦方位在头像中的定位与吉凶、六亲宫位。每条规则保留 page 出处。"
    },
    "palaces": [
      {
        "id": "qian",
        "gua": "乾",
        "wuxing": "阳金",
        "yinYang": "阳宫",
        "dir": "西北/头部",
        "person": "父亲、伯叔、男性长辈、领导、老男人、女人的老公（一家之主/最高首领）；女人未嫁时『天/乾』代表父亲，出嫁后代表公公（公公亦是父亲）。头部代表父亲辈分的人。",
        "xiang": "权利、工作/工作的地方、祖业、汽车（古代为马）、天、圆形金属物；人体主头部；婚姻（头部代表婚姻）",
        "good": "乾宫色彩明亮为好（阳宫）；秀丽=父亲/老公/工作佳",
        "bad": "忌红色过重（红入乾=色克宫）→对父亲/工作/老公及流年不利；乾暗淡=阴气克阳宫→对男人、工作不利、父亲身体不利。女断婚姻以震为主、乾为辅。",
        "page": "22,62"
      },
      {
        "id": "kan",
        "gua": "坎",
        "wuxing": "水",
        "yinYang": "阳位/玄武",
        "dir": "北/下",
        "person": "中男",
        "xiang": "祖上家业（爷爷辈）、泌尿系统、肾、男女生殖器、北方极冷之地、冬季",
        "good": "坎宫明亮→所生男孩有出息、受祖上遗传基因好；坎代表祖业",
        "bad": "坎乱→爷爷辈家业不好、留给父亲的少；坎暗淡→肾与泌尿不好；坎暗乱→男女生殖病症；坎受冲→易流产；不宜过低（靠山不得力）也不宜过高；坎水年（如2020）逢坎暗淡乱→运气波动不稳。",
        "page": "22,62"
      },
      {
        "id": "gen",
        "gua": "艮",
        "wuxing": "土",
        "yinYang": "阳/生产宫",
        "dir": "东北",
        "person": "少男（父亲所生第三子/小儿子）",
        "xiang": "子息宫/生儿子的生产宫（阳气所在与开始之地）、银行/存款、鬼门（鬼神之地、坟墓、寺院庙宇）、信仰；人体主腿脚、膝盖、脾胃",
        "good": "艮宫明亮有势（配震）→所生男孩有出息、头胎生男几率高；艮有信仰→对自己有保护作用",
        "bad": "艮不能破损/有枯干树杆（败气之象）；艮破损/物体冲/路冲→流产、不易生男丁、伤男丁（几代男丁逐渐变弱）；艮破→存款存不住、因流产影响财运；艮色受克→腿脚膝盖伤、脾胃不好。铁栏杆/腿脚/嘴等物体冲艮→直接影响生育功能。",
        "page": "52,53,61,62,63,182,183,189,190"
      },
      {
        "id": "zhen",
        "gua": "震",
        "wuxing": "阳木",
        "yinYang": "阳宫/青龙位",
        "dir": "东/左",
        "person": "长子；父亲和老公的位置；女命夫宫（代表丈夫）",
        "xiang": "雷、地位与权利、统领男人的气息；人体主足、腿、腰、肝",
        "good": "震宫喜高、色泽到位、明亮→家中男人得气、丈夫有力、长子能量发挥、头胎男孩几率高；震宫有亮光、三横阳象→有儿子信息、事业有气势。",
        "bad": "女用图震被破/冲→丈夫运气下滑、婚姻不稳；震有门（门=漏气）→男人运气下滑；震喜高不喜低（低→男人不得气、丈夫力弱、长子受抑）；震有伤→人物腰腿有伤、肝不好；阳宫色不能暗淡（暗淡压阳气）。",
        "page": "22,63,183,188"
      },
      {
        "id": "xun",
        "gua": "巽",
        "wuxing": "阴木",
        "yinYang": "阴卦/财帛宫",
        "dir": "东南",
        "person": "长女、长媳、大姑姑（父年长时长女伺候父）",
        "xiang": "主财、财帛宫、银行/经济、名气、玄学宫位、文采（细长木代表文采）、绳子/弯曲木条（先天卦在坤）；身体主风湿、筋骨",
        "good": "巽宫色彩好→带来挣钱机会、名气好、收入好",
        "bad": "巽宫颜色图案凶→伤长女和大姑姑、自己常存不住财；巽暗淡乱→情绪不稳、精神状态易出问题、影响收入与名气；巽宫带煞/白点→风湿筋骨不好、身体易歪。",
        "page": "22,62,63,99"
      },
      {
        "id": "li",
        "gua": "离",
        "wuxing": "火",
        "yinYang": "阴卦",
        "dir": "南/上",
        "person": "中女",
        "xiang": "头部、眼睛、心脏、学历/学习（离主学习、巽主文采）",
        "good": "离宫明亮不满→头部/心脏好、学习佳",
        "bad": "离受冲/破损→头部有伤或血液不好、心脏问题、学历学习不好；离宫物体多→有压力；不宜物体过满。",
        "page": "63"
      },
      {
        "id": "kun",
        "gua": "坤",
        "wuxing": "土",
        "yinYang": "阴卦",
        "dir": "西南",
        "person": "母亲（九宫女主人之宫）、老男人的配偶、女人的娘家",
        "xiang": "地、生养万物、汽车（大气车）、主领巽离兑；艮坤为滋养万物之地",
        "good": "坤宫明净→母亲安康；艮坤有红色/星象符合→有信佛或别的信仰",
        "bad": "坤暗水→母亲脾胃不好；坤火多→母亲心脏、血压不好。",
        "page": "63"
      },
      {
        "id": "dui",
        "gua": "兑",
        "wuxing": "阴金",
        "yinYang": "阴卦/白虎位",
        "dir": "西/右",
        "person": "少女（坤的小女儿，坤在上护之）；男命妻宫（代表妻子）",
        "xiang": "白虎位（代表女人）；口舌、喜悦",
        "good": "兑宫整齐秀丽→妻优秀、婚姻好、对方有能力",
        "bad": "男兑宫破损/门洞/剪刀煞/物体冲/路冲/枯黄/暗影/色克宫/白点→妻子身体与婚姻质量受损、头婚不好、第一次婚姻坎坷难到头。",
        "page": "22,24,63,64"
      },
      {
        "id": "zhong",
        "gua": "中宫",
        "wuxing": "土",
        "dir": "中央",
        "person": "自己/本人（照片本人=土居中宫）、母亲",
        "xiang": "本人主体、内心、家",
        "good": "中宫有黄色土物居中增力→母亲在家当家作主；官色居中→感情、男人、工作在心中挂着。",
        "bad": "中宫异常色主本人/母亲身体（如异常红=病态）；中宫不能有水（中宫五行土，水入中宫=『水破天心』、水冲土）→母亲受克、脾胃不好。",
        "page": "13,64,175,176"
      }
    ],
    "liuqinTable": {
      "note": "九宫定位本位图（洛书数+方位+六亲）——断六亲落宫的总表。",
      "positions": [
        {
          "gua": "巽",
          "luoshu": 4,
          "dir": "东南",
          "liuqin": "长女、长媳"
        },
        {
          "gua": "离",
          "luoshu": 9,
          "dir": "南",
          "liuqin": "中女、二女儿"
        },
        {
          "gua": "坤",
          "luoshu": 2,
          "dir": "西南",
          "liuqin": "老母（母亲）、老男人的配偶"
        },
        {
          "gua": "震",
          "luoshu": 3,
          "dir": "东",
          "liuqin": "长男、长子、父亲；女人的配偶宫（夫宫）"
        },
        {
          "gua": "中宫",
          "luoshu": 5,
          "dir": "中央",
          "liuqin": "代表母亲/本人"
        },
        {
          "gua": "兑",
          "luoshu": 7,
          "dir": "西",
          "liuqin": "少女、小女儿；妻子位（男命）"
        },
        {
          "gua": "艮",
          "luoshu": 8,
          "dir": "东北",
          "liuqin": "少男、小儿子、幼子"
        },
        {
          "gua": "坎",
          "luoshu": 1,
          "dir": "北",
          "liuqin": "中男、二男"
        },
        {
          "gua": "乾",
          "luoshu": 6,
          "dir": "西北",
          "liuqin": "老父、父亲；女人的丈夫位"
        }
      ],
      "page": "122"
    },
    "bodyMap": {
      "note": "人体九宫对应（人象/自拍头像可套人体八卦定伤病部位）：离=头/目，巽=左肩，坤=右肩，震=左胁，兑=右胁，艮=左足，乾=右足，坎=下窍/生殖器，中宫=太极（躯干中枢）。对应宫位色暗/受冲/带煞→该身体部位有伤病。",
      "wholeImageAsBody": "整图当『小人』：把一张图看作一个人体，图片上下左右位置对应人体部位（上=头、下=下肢/下身、左右对应四肢）。该位置出现折痕/折纹/受克/破损→对应身体部位有问题（缺头部=与父亲缘分不好，头=乾=父亲）。（仅作身体征象参考，不作寿命死亡判断）",
      "map": {
        "离": "头、目",
        "巽": "左肩",
        "坤": "右肩",
        "震": "左胁",
        "兑": "右胁",
        "艮": "左足",
        "乾": "右足",
        "坎": "下窍/生殖器",
        "中宫": "太极/躯干"
      },
      "page": "64"
    },
    "xianHouTian": {
      "note": "先后天宫位对应/先后天八卦通气（断六亲身体时并参）：后天坎宫位=先天坤宫（坤=母亲）——故冲后天坎位（如背部三角形冲坎）=冲母亲之象，主母亲受冲、身体不好。巽先天卦在坤。分析父母身体最好先天后天同时参考——太极点五行十神法常与先后天八卦通气产生共振，可更深入挖掘信息。",
      "page": "63,65,142"
    },
    "siXiangPositions": [
      {
        "id": "qinglong",
        "name": "青龙",
        "dir": "左",
        "meaning": "代表男人、男贵人、事业、父亲与男性气场；青龙位高而秀丽=男人得力、有能力、有特殊技能、得男贵人帮助。青龙太低为青龙反局，不利男人、事业、男丁；无论男女，震/青龙位都是事业关键宫位。",
        "page": "22,237,238"
      },
      {
        "id": "baihu",
        "name": "白虎",
        "dir": "右",
        "meaning": "代表女人、妻子、女性娘家；白虎位可高，但不宜高过青龙。白虎高过青龙则女人压男人、白虎伤青龙；白虎位太空则留不住女人、女人不给力。",
        "page": "22,224,238"
      },
      {
        "id": "zhuque",
        "name": "朱雀",
        "dir": "前/上",
        "meaning": "四象之上/前方，居离宫，主文明、学习、文采、事业前景。朱雀位不能太乱、不能物体太满；太满为朱雀反局，学习事业受阻，阳光不透而阴气旺。",
        "page": "58,238"
      },
      {
        "id": "xuanwu",
        "name": "玄武",
        "dir": "后/下",
        "meaning": "四象之下/后方，主靠山、贵人、祖业与家族根基。玄武宜有靠山但不能过高，坎宫可略有物体为好；坎破损、暗淡、过乱则破祖业、贵人不给力，影响子年运气。",
        "page": "58,237"
      }
    ],
    "siXiangReversePattern": {
      "note": "四象反局：四象不是越高越满越好，要合阴阳、合高低、合明暗。",
      "rules": [
        "玄武位要有靠山、贵人，但不能过高；坎宫不能破损，不能过暗，坎不好则祖业、家族与子年运势受影响。",
        "青龙宜高而秀丽，不宜太低；青龙反局不利男人、事业、男丁，女性图青龙位空则男人不给力，想增桃花须青龙起且宫位相生秀丽。",
        "朱雀位不宜太乱、太满；朱雀反局影响考学、文采与事业发展。",
        "白虎位不能高过青龙，也不能太空；白虎过高压男人，白虎太空则女人不给力、留不住女人。"
      ],
      "page": "237,238"
    },
    "siXiangYinYang": {
      "note": "青龙=阳、白虎=阴；青龙白虎会受色彩明暗影响（明亮增其力、阴暗减其力）。用于断头胎男女：青龙阳高有气=男、白虎阴高=女；配奇数阳/偶数阴之物体数。",
      "page": "58,59"
    },
    "baguaYinYang": {
      "note": "八卦阴阳宫：阳宫=乾、坎、艮、震；阴宫=巽、离、坤、兑。断头胎时青龙白虎不明显则看阳宫/阴宫谁旺谁亮：阳宫独亮/阳气旺→头胎男，阴宫旺→头胎女。艮宫=生儿子的『生产宫』（阳气之地），破损/路冲→伤男丁、易流产。",
      "yangPalaces": [
        "乾",
        "坎",
        "艮",
        "震"
      ],
      "yinPalaces": [
        "巽",
        "离",
        "坤",
        "兑"
      ],
      "page": "60,61"
    },
    "taijiScale": {
      "note": "大太极与小太极：整图与脸部两个层级。",
      "big": "大太极=整张图套九宫——男人对象宫位=兑，女人对象宫位=震。",
      "small": "小太极=把脸部分成震兑（脸部左右）——男人观察右边，女性观察左边，灵活运用深入分析。",
      "nested": "大太极套小太极：可对图中『单个物体/单官』再画一层小太极（如乾宫一个苹果，其内部再分九宫，苹果的巽位=乾宫之人的姑姑）；把人的脸部、月牙、戒指等单独当小太极分区亦然。大太极套小太极能提取更丰富的信息。",
      "bigHeadRule": "分析本人头像，尤其是本人大头像，要在脸部头部打九宫格，重点看脸部每个宫位颜色变化和明暗。大头像颜色单一时，重九宫八卦宫位明暗，次重太极点。",
      "page": "31,140,175,243,244"
    },
    "faceFeatures": {
      "note": "面相/五官在头像中的取象（小太极层）。",
      "features": [
        {
          "id": "left_eye_female_man",
          "condition": {
            "gender": "female"
          },
          "text": "图片左眼（震位）代表男人/对象；左眼闭着/被头发遮盖→交往男人不给力、看男人看不准、易上当受骗、感情识别力差。",
          "page": "30,31"
        },
        {
          "id": "right_eye_male_woman",
          "condition": {
            "gender": "male"
          },
          "text": "图片右眼（兑位）代表女人/对象；右眼受损→对女人识别不好。",
          "page": "31"
        },
        {
          "id": "tear_mole",
          "text": "眼下黑痣=泪痣→伤心流泪之象（对应面部同位置有痣）。",
          "page": "33"
        },
        {
          "id": "big_head_dark_palace",
          "text": "大头像脸部某宫位暗淡、凹陷、有暗影→对应流年有波动，且该宫代表的人物和事情受影响；乾暗对父亲、工作和男人信息不利，坤兑暗多主耗财损财。",
          "page": "243,244"
        },
        {
          "id": "big_head_missing_parts",
          "text": "大头像缺耳朵、缺头、缺下巴都不好；缺头对父亲、工作、婚姻不利，缺下巴对母亲不利；左右脸明暗亦可体现父母、妻子信息。",
          "page": "244"
        }
      ]
    },
    "palaceHazards": {
      "note": "宫位受损的煞与征象（任何宫位通用，落在对应六亲宫则伤对应六亲）。以九宫出现的颜色与宫位生克 + 煞，断九宫流年及本宫对应六亲吉凶；本宫太凶也会影响对宫。",
      "hazards": [
        "剪刀煞",
        "物体冲",
        "路冲",
        "枯黄",
        "暗影(颜色过暗)",
        "色克宫",
        "白点",
        "门洞(黑洞)",
        "尖锐物",
        "尖角煞",
        "枯干/破败的物体",
        "门/窗(破本宫旺气)",
        "开关/插座/停车牌",
        "十字架/十字符号",
        "形态不好/歪扭的凶姿势"
      ],
      "doorWindowSwitch": "任何宫位有门、有窗→破本宫旺气（震有门破父亲之旺气）。任何图片有开关、插座、停车牌等符号→本宫对应之人身体不好；形态不好（姿势歪扭、有凶结构）者更甚。（本类仅作身体不适之征象，一律不作寿命死亡判断）",
      "effect": "宫位破/带煞→该宫代表的六亲身体差、事项坎坷、婚姻质量降；颜色暗淡=意外破财/凶变。宫位整齐秀丽鲜艳=对应六亲/事项优。",
      "whiteDot": "白点=非常凶的煞，代表病人、代表白事（丧事）。任何宫位都不能有白点，有白点的宫位会伤本宫位人物；本宫有白点→本宫（及对宫）对应的九宫流年会出现伤人、破财之事，尤其行至本宫或对宫之流年时。",
      "crossSymbol": "十字架/十字符号=信仰，也代表医院、手术、伤灾病灾；落什么宫位，就看该宫位代表的人物和事情。",
      "page": "22,24,64,184,185"
    },
    "singlePalaceMethod": {
      "note": "单宫分析法：把某一宫位放大，重点分析该宫内物体的组合与聚集的十神色，则该宫对应流年多发生该十神代表之事（如官印聚乾宫→乾宫对应流年搞工作事）。",
      "rule": "本宫破损（如石头有裂痕、带煞、暗影）=破败之气→本宫对应的流年办事破损、不成；『本宫不好，其对应流年也不好』（无论用哪种流年方法皆然）。任何事情要前后两年连贯分析（事情发生与前一年、后一年的流年影响有关）。",
      "page": "84,85"
    },
    "palaceYearMapping": {
      "note": "九宫（后天方位）配流年地支——物体/煞落某宫、或该宫色动，则以对应地支之流年为应期（太极点+九宫流年断法）。",
      "map": [
        {
          "palace": "坎",
          "dizhi": "子",
          "example": "坎宫受冲/黄桥下冲坎→子年（如2020子年）应事"
        },
        {
          "palace": "艮",
          "dizhi": "丑、寅"
        },
        {
          "palace": "震",
          "dizhi": "卯"
        },
        {
          "palace": "巽",
          "dizhi": "辰、巳"
        },
        {
          "palace": "离",
          "dizhi": "午"
        },
        {
          "palace": "坤",
          "dizhi": "未、申"
        },
        {
          "palace": "兑",
          "dizhi": "酉"
        },
        {
          "palace": "乾",
          "dizhi": "戌、亥",
          "example": "耳机线在乾宫→2018戌/2019亥年应外遇"
        }
      ],
      "note2": "另可直接以流年地支五行入图：如2021辛丑，丑=土=官→当年因婚姻（官）事揪心。",
      "cycle": "地支12年一循环对应同一宫位（如2008子、2020子同落坎宫）；书中提示此法偏死板，须结合各人年龄阶段，且以太极点流年（天干地支同参，可各自单独断事）为主、九宫流年为辅。流月同理配宫（如子月落坎、卯月落震）。",
      "diagram2008": {
        "坎": "子月/子年(2008,2020)",
        "艮": "丑月2009、寅月2010",
        "震": "卯月2011",
        "巽": "辰月2012、巳月2013",
        "离": "午月2014",
        "坤": "未月2015、申月2016",
        "兑": "酉月2017",
        "乾": "戌月2018、亥月2019"
      },
      "page": "38,39,40,41"
    },
    "avatarHomeFengshui": {
      "note": "头像九宫可映射住宅周围与家中物体，重在象、宫位和方位相配。",
      "rules": [
        "东方/震有树，家里东边墙里墙外可有树；兑宫房屋略高，家西边可有高房或高物。",
        "巽宫有树枝、天线、高物，东南方可见树枝、天线或高物；离坤有花草、家具、书，南方和西南方可有花草、家具、书本之类。",
        "图片有桥、高架、高压线、电线杆、房屋、车库、超市等象，落何宫位，现实家宅相应方位常有相类物。",
        "阴暗宫位对应方向易有不好的场所、医院或阴暗之物；电器、灯泡也容易坏。"
      ],
      "page": "240,241,242"
    },
    "pendingExtraction": {
      "pages": "已补至 317",
      "note": "九宫、四象、大头像九宫、住宅风水映射、LOGO/招牌同法已续补到全书末页；后续可细化为可视化标注字段。"
    }
  },
  "domains": {
    "source": {
      "book": "边永涛2024微信头像铁口断（317页）",
      "pagesCovered": "20-317（婚姻/桃花外遇、财运/投资合伙、事业官运/工作调动/行业十神、父母健康/六亲身体总纲、房产/买房买车、子息/头胎男女、考试看印、三关取数、头像格局、LOGO/名片/招牌同法等案例规则）",
      "note": "分领域断法（感情婚姻/桃花、财运、事业、父母健康、房产等）。每条规则带 page 出处，供本地/AI 分析按领域检索。"
    },
    "safetyRules": {
      "note": "本头像库沿用八字项目『安全铁律』——凡涉以下内容，抽取时一律排除、本地/AI 分析输出中一律不判：",
      "excluded": [
        "寿命、死亡、短寿、去世、意外身亡等生命预测（书中『白点=白孝/短寿/去世』等寿命死亡断法一律不入库、不输出）",
        "红线词：横死/自杀/自残/夭折/丧命/必死等",
        "民俗仪式/超度/改命作法等整章内容",
        "同性恋等隐私性向断法、以及贩毒黑社会等指控性内容",
        "白点/白光等仅可作『身体不适之征象』温和提示，绝不引申为生命/死亡结论"
      ]
    },
    "domains": {
      "marriage_love": {
        "label": "感情婚姻·桃花",
        "coreRule": "断男女桃花感情婚姻，以太极点『男看财、女看官』为主，以宫位为辅（男妻宫=兑、女夫宫=震、参乾）；有突出的象则取象，没有突出的象就以太极点方法定论（太极点与取象互换）。稳定婚姻=男财女官颜色面积平衡、色泽均匀鲜艳或宫色相生。",
        "rules": [
          {
            "id": "av_mar_male_wealth",
            "condition": {
              "gender": "male"
            },
            "text": "男人对象/桃花/恋爱/婚姻，看『财』面积大小及颜色深浅明暗——财颜色深浅明暗=感情质量高低。",
            "page": "21,22"
          },
          {
            "id": "av_mar_female_officer",
            "condition": {
              "gender": "female"
            },
            "text": "女性恋爱/桃花/婚姻/老公，看『官』面积大小及颜色深浅明暗——官颜色明暗=恋爱婚姻质量高低。",
            "page": "21,22"
          },
          {
            "id": "av_mar_male_wealth_balance",
            "condition": {
              "gender": "male"
            },
            "text": "稳健婚姻：男图财不严重受克、财面积平衡（不过旺也不过少）、颜色明亮。",
            "page": "22"
          },
          {
            "id": "av_mar_male_wealth_excess",
            "condition": {
              "gender": "male",
              "tenGodStrong": "财"
            },
            "text": "男财面积过多→财变桃花；老婆有个性、有异性桃花；财分布几处→本人桃花多、犯二婚、恋爱次数多、结婚后有外遇。",
            "page": "22,23"
          },
          {
            "id": "av_mar_male_wealth_weak",
            "condition": {
              "gender": "male",
              "tenGodWeak": "财",
              "tenGodStrong": "比劫"
            },
            "text": "男财面积太少→婚姻信息弱、留不住。比肩面积大而财面积太小→婚姻不稳、夫妻摩擦吵架、最后离婚。",
            "page": "22"
          },
          {
            "id": "av_mar_male_peer_excess",
            "condition": {
              "gender": "male",
              "tenGodStrong": "比劫"
            },
            "text": "男比肩多→克财克感情、恋爱不稳、婚后妻子/老人有意见、夫妻摩擦分居闹离婚、离婚破财。未婚男比肩旺→女方/女方家人/老丈人对自己有意见（财=父亲/妻子/女友/桃花/老丈人）。",
            "page": "23"
          },
          {
            "id": "av_mar_male_wealth_dark",
            "condition": {
              "gender": "male",
              "tenGodStrong": "财",
              "color": "暗淡"
            },
            "text": "男财很多但颜色暗淡→也离婚破财。",
            "page": "23"
          },
          {
            "id": "av_mar_male_food_peach",
            "condition": {
              "gender": "male",
              "tenGodStrong": "食伤"
            },
            "text": "男头像食伤过多也有桃花（食伤生财、食伤=自由恋爱）。明食伤为好，暗食伤有负能量。",
            "page": "21"
          },
          {
            "id": "av_mar_female_officer_strong",
            "condition": {
              "gender": "female",
              "tenGodStrong": "官杀"
            },
            "text": "女官面积大→老公强、常管自己、婚前有人追、丈夫管制自己。官分布几处（官多）→犯二婚、烂桃花多、有异性缘、因情被困因情所伤。",
            "page": "23,25"
          },
          {
            "id": "av_mar_female_officer_weak",
            "condition": {
              "gender": "female",
              "tenGodWeak": "官杀"
            },
            "text": "女官面积太小/过淡→婚姻信息弱、留不住男人或分居、男人体贴不够、婚姻不稳。",
            "page": "23,25"
          },
          {
            "id": "av_mar_female_food_kill_officer",
            "condition": {
              "gender": "female",
              "tenGodStrong": "食伤"
            },
            "text": "女食伤多克官→婚姻感情不稳；未婚女谈恋爱较真、感情不稳、异地恋；已婚为子女操心、感情摩擦、找老公麻烦、易生气分居闹离婚。食伤围克官太重→第一次婚姻难保、丈夫有病/身体不好/常破财；官色暗淡丈夫有牢狱之灾。",
            "page": "23,24"
          },
          {
            "id": "av_mar_female_wealth_officer_combo",
            "condition": {
              "gender": "female"
            },
            "text": "女财官组合在一起的颜色=官耗财结构→女人倒贴给男人花钱（财生官、财被官吸收）。",
            "page": "23"
          },
          {
            "id": "av_mar_officer_wealth_distinction",
            "text": "官旺≠官多：官旺=官面积大；官多=官色分成几片分布几个位置。",
            "page": "25"
          },
          {
            "id": "av_mar_female_head_missing",
            "condition": {
              "gender": "female",
              "palaceBroken": "头/乾"
            },
            "text": "女性头像（本人照片或别人人头）头部代表婚姻（头=先天乾），缺头部对恋爱婚姻不好。",
            "page": "22"
          },
          {
            "id": "av_mar_dui_broken_male",
            "condition": {
              "gender": "male",
              "palaceBroken": "兑"
            },
            "text": "男兑宫破损（门洞/剪刀煞/物体冲/路冲/枯黄/暗影/色克宫/白点）→妻子身体与婚姻质量受损、头婚不好、第一次婚姻坎坷难到头。兑宫整齐秀丽→妻子优秀婚姻好对方有能力。",
            "page": "22,24"
          },
          {
            "id": "av_mar_zhen_broken_female",
            "condition": {
              "gender": "female",
              "palaceBroken": "震"
            },
            "text": "女震宫破损/乱/带煞→丈夫身体与婚姻质量受损。震宫整齐秀丽→婚姻好对方有能力。断女图兼乾宫（乾=老公/工作），以震为主乾为辅。",
            "page": "22"
          },
          {
            "id": "av_mar_peach_timing",
            "text": "太极点流年：女出现官/男出现财→有桃花；流月也出现桃花→当下会发生同居的事。看男结婚流年逢财旺或食伤生财；看女结婚流年主要以交官运及生助官的流年。",
            "page": "23"
          },
          {
            "id": "av_mar_multi_regions",
            "text": "财（男）/官（女）分成几大区域→多婚结构（分几区≈几次婚）；但分区多而面积太小→婚姻信息弱、站不住。",
            "page": "26,27,29"
          },
          {
            "id": "av_mar_spouse_color_absent",
            "text": "配偶星颜色不上图/信息弱→夫妻容易分居、感情一热一凉、意见不好合。",
            "page": "26",
            "condition": {
              "distribution": "配偶星不上图"
            }
          },
          {
            "id": "av_mar_who_controls",
            "text": "谁管制谁看男财女官旺弱：男财面积大→找的女人有个性、男人管制不住女人；女官面积大→老公强常管自己。",
            "page": "23,26"
          },
          {
            "id": "av_mar_self_photo_special",
            "condition": {
              "ownPhoto": true
            },
            "text": "本人照片（太极点土）特殊案例：黑色水=自己的财=婚姻；水（黑）明暗与分布定婚姻稳定与次数。",
            "page": "29"
          },
          {
            "id": "av_mar_officer_wealth_mixed",
            "text": "官（黄）财（红）混合粘在一起→别的女人/第三者：女谈的男朋友被别的女人勾走，或遇二手男、离过婚的男人、渣男。",
            "page": "30",
            "condition": {
              "distribution": "官财两色混合粘连"
            }
          },
          {
            "id": "av_mar_color_depth_time",
            "text": "配偶星颜色深浅=时间远近：明显色=现在的婚姻/感情；淡色=经历过、已过去的感情。",
            "page": "32"
          },
          {
            "id": "av_mar_hand_gesture_affair",
            "text": "手在嘴边似咬似托/手势抓某人（配偶星色在手臂手上）→婚姻之外另一个男人、犯外遇、想抓住某人。手在震青龙方=男人有能力。",
            "page": "32",
            "condition": {
              "object": "手"
            }
          },
          {
            "id": "av_mar_star_split",
            "text": "配偶星被别色一分为二/被分割→多次恋爱、一段感情被第三者（女人）破坏。",
            "page": "32",
            "condition": {
              "distribution": "配偶星被分割"
            }
          },
          {
            "id": "av_mar_illusory",
            "text": "图片虚幻模糊、桃花虚幻→追求的对象假心假意、桃花一晃而过、感情禁不起考验。",
            "page": "33",
            "condition": {
              "distribution": "虚幻模糊"
            }
          },
          {
            "id": "av_mar_leave_qian",
            "text": "人物从乾宫离开/背对→离家离婚之象（乾=婚姻/老公的家）。",
            "page": "33",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_mar_food_kill_officer_late",
            "condition": {
              "gender": "female",
              "ownPhoto": false,
              "tenGodStrong": "食伤"
            },
            "text": "绿色伤官克官→谈恋爱关键点容易断、结婚早会离婚，晚婚为宜。",
            "page": "32"
          },
          {
            "id": "av_mar_timing_officer_year",
            "text": "流年天干地支官/财来+图片对应色量足→婚恋应期；食伤旺之流年与图中食伤构成食伤克官→失恋。",
            "page": "32"
          },
          {
            "id": "av_mar_affair_multi_region",
            "text": "外遇桃花：男财面积区域多=本人有桃花/外遇、未婚谈好几次恋爱；女官颜色区域多=婚前有男人追、婚后感情不稳易外遇、旧对象还惦记自己。男交财女交官旺之流年流月→交桃花或外遇。",
            "page": "35,36",
            "condition": {
              "distribution": "星色多区域分布"
            }
          },
          {
            "id": "av_mar_affair_bright_dark",
            "text": "感情色鲜艳亮丽=开心/浪漫/公开的恋爱；暗淡=不愉快/耗财没结果；暗色=暗恋（有人暗恋/自己暗恋）。流年结合颜色所在宫位。",
            "page": "35,36"
          },
          {
            "id": "av_mar_star_dark_dull",
            "text": "配偶星（男财女官）颜色暗淡：男→妻子身体不好生闷气、未婚易失恋损财被骗、因女人破财；女→对方有隐瞒/运气差/条件差/身体不好/情绪不好、感情易被忽悠。",
            "page": "36",
            "condition": {
              "distribution": "配偶星色暗淡"
            }
          },
          {
            "id": "av_mar_star_shape",
            "text": "配偶星的『象/形状』反映配偶现实状态：如官为月牙（圆缺一半）=男人能量小/不圆满；官被水冲/木克=男人运气衰退。",
            "page": "37",
            "condition": {
              "object": "月牙"
            }
          },
          {
            "id": "av_mar_star_surrounded_peer",
            "text": "配偶星被比肩包围/在比肩中间→周边有第三者（别的女人/男人）。",
            "page": "37",
            "condition": {
              "surroundedBy": "配偶星被比肩包围"
            }
          },
          {
            "id": "av_mar_star_forehead",
            "text": "配偶星在额头（额头代表天）→天天想这个人。",
            "page": "37"
          },
          {
            "id": "av_mar_color_track_break",
            "text": "打九宫格沿年份宫位追踪配偶星色（如兑宫绿财=某年恋爱）：色出现=当年起恋爱；色枯黄暗淡=恋爱不稳/不如愿；色跨宫间断消退=对象逐渐消退、分手。整图配偶星色枯黄模糊→恋爱不稳、婚姻不好成。",
            "page": "50,51",
            "condition": {
              "palace": "兑"
            }
          },
          {
            "id": "av_mar_star_split_two",
            "text": "配偶星色被一分为二/分成两份（如背景绿官分两份）→第一次婚姻天天吵架、一直闹离婚（多婚之象）。",
            "page": "56",
            "condition": {
              "distribution": "配偶星一分为二"
            }
          },
          {
            "id": "av_mar_food_year_divorce",
            "condition": {
              "gender": "female"
            },
            "text": "女命：食伤为克婚姻之十神（食伤克官）。逢食伤旺之流年（天干食伤又坐旺其之地支，如辛金坐丑土使辛金旺）→离婚机率增强、婚姻/工作办事不顺。",
            "page": "56,57"
          },
          {
            "id": "av_mar_dui_high",
            "text": "兑宫过高（白虎旺）→女人强、妻子强、妻子娘家强势；兑太高克震→无论男女用图，夫妻多摩擦。",
            "page": "64",
            "condition": {
              "palace": "兑"
            }
          },
          {
            "id": "av_mar_yinyang_inverted",
            "text": "阴阳颠倒（阴=女在上、阳=男在下，女上男下）→男女性格颠倒（女孩有男孩性格、男孩有女孩性格）；女人常折腾男人、跟男人生气。阴少阳多/黄官被黑严重压盖→婚姻不好。",
            "page": "65"
          },
          {
            "id": "av_mar_star_behind",
            "text": "配偶星（官/财）在人物背后→对方在背后粘着自己、背后有别的人/丰富感情故事；自己背后有感情苦却无处诉说。",
            "page": "66"
          },
          {
            "id": "av_mar_officer_covered_crime",
            "text": "官（女命之男人）被暗色财遮盖、变成暗淡无光之象→男人能量运气被压、心力不足、易想偏门；有经济纠纷，重则因经济犯罪坐牢。逢食伤旺流年（食伤克官）→丈夫出事/入狱应期。",
            "page": "66,67"
          },
          {
            "id": "av_mar_officer_wealth_mix_unclean",
            "text": "官（黄）带红财混杂、又带暗红→对象跟前任还没断干净、纠缠不清；黄红混+红变暗红=进财耗尽、婚姻不好、易二婚、交往男人多为二手或当下另有别的女人。",
            "page": "70,71"
          },
          {
            "id": "av_mar_star_unstable_spot",
            "text": "配偶星落在『不牢靠』之位（如动物尾巴、边缘、飘动/悬空处）→对应流年感情不牢靠、恋爱很不稳定。分析须结合当下图片宫位 + 当下流年天干地支之十神力量。",
            "page": "74"
          },
          {
            "id": "av_mar_pillar_thrust_qian",
            "text": "黄柱/物体冲乾宫（乾=父亲/女命之男人）→冲丈夫、婚姻失败之应期（乾坎同冲则运不稳）。",
            "page": "76",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_mar_officer_dark_old_man",
            "text": "官色暗淡老成、乾宫暗→所交为老男人/老成的男人（离婚后再交往之象）。",
            "page": "76",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_mar_officer_year_secondhand",
            "text": "配偶星流年干支组合断对象背景：官（女命对象）流年若坐比肩（比肩=官星之女人=前妻/前任）→该对象是有过婚姻的人、二手男（男命财坐比肩同理=二手女）。缺官之年交官运→易失恋，同年另交往。",
            "page": "87"
          },
          {
            "id": "av_mar_knot_palace_divorce",
            "text": "心结物（蝴蝶结/花）在头上=脑子有心结；落某宫（如离宫）→对应流年心坎重、感情打结；若红印（证件）同入该宫→办证件=离婚证之应期（书例蝴蝶结入离、离对应甲午年→当年离婚）。官星流年坐下泄耗（如甲木官坐午火）→婚姻不稳。",
            "page": "95",
            "condition": {
              "palace": "离"
            }
          },
          {
            "id": "av_mar_officer_wrapped_wealth",
            "text": "女命官（男人）被红财包围/包含→男朋友老在外边找别的女人；官受食伤克→对感情不利、易约束对方或找对方的事。",
            "page": "110"
          },
          {
            "id": "av_mar_water_clash_earth",
            "text": "水多冲土（土=官/婚姻，如女命本人土、黄官在坎受水冲）→感情婚姻不稳；逢水旺流年给原图水加力冲土（官）→离婚应期（书例2019结婚、2020水年离婚）。",
            "page": "130",
            "condition": {
              "surroundedBy": "水冲土官"
            }
          },
          {
            "id": "av_mar_officer_around_suitors",
            "text": "官色（绿，女命之官/桃花）四周都有→结婚前追求她的人多；官/财色压在自己和配偶头顶→自己和配偶有压力。",
            "page": "133",
            "condition": {
              "surroundedBy": "官色四周"
            }
          },
          {
            "id": "av_mar_officer_around_wealth_family",
            "text": "配偶星（女命之官）周围都是红财→所找的对象是有家庭的男人（男命财周围围官/比肩同理断对方背景）。女抓住配偶（配偶=自己的财/官）→靠配偶给自己挣钱/依附对方。",
            "page": "134,135"
          },
          {
            "id": "av_mar_pink_face_peach",
            "text": "脸上粉红色/红色=招桃花（桃花的表现）；好好的脸被粉红桃花遮盖住→有『没脸见人』的感觉。（脸红须分辨：桃花之艳 vs 病态泛红=心脑血管，见健康域）",
            "page": "143",
            "condition": {
              "object": "脸"
            }
          },
          {
            "id": "av_mar_star_faint_long_distance",
            "text": "配偶星（绿官/财等）淡、暗、被暗色遮盖、破裂、信号不强→异地恋、婚姻弱、头婚易离；乾/坎位配偶星淡暗破裂→所交对象多为二手（离过婚）。",
            "page": "147"
          },
          {
            "id": "av_mar_food_dark_affair",
            "text": "食伤暗（暗水多、暗淡食伤色）→搞暗情/私情、感情走私、桃花旺（男命食伤旺又暗）。兑宫有物体（兑=少女）→易找比自己年龄小的对象。",
            "page": "161",
            "condition": {
              "palace": "兑"
            }
          },
          {
            "id": "av_mar_hair_cover_zhen",
            "text": "头发/物体遮盖震位（青龙方，代表老公/婚姻）、尤其遮住震位眼睛→婚姻不给力、青龙方阴暗、男人不给力、婚姻不好。黄官多、四个黄物→二婚信息明显（甚至二婚+外遇）。",
            "page": "164,165",
            "condition": {
              "object": "头发"
            }
          },
          {
            "id": "av_mar_star_weak_clash_year",
            "text": "配偶星弱（如坎偏艮仅一小片绿、婚姻能量弱）+ 逢克婚之流年（如辛丑年辛金坐丑土比庚金旺、克婚严重）→夫妻天天吵架、当年或次年离婚。缺头/缺配偶星宫者，逢交官/财运之流年才有合适对象出现。",
            "page": "170,171",
            "condition": {
              "palace": "流年"
            }
          },
          {
            "id": "av_mar_self_photo_green_weak",
            "condition": {
              "ownPhoto": true,
              "tenGodWeak": "官杀"
            },
            "text": "本人照片太极点土，绿色为官杀/婚姻。头像中绿色基本看不到，或坎偏艮只有很少绿色→感情和姻缘弱、婚姻能量弱。",
            "page": "171"
          },
          {
            "id": "av_mar_yellow_regions_shallow",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "distribution": "多处浅色"
            },
            "text": "女命黄色官分布几个位置→恋爱时会谈三四次；黄色分布区域多但颜色浅→婚姻不稳定。",
            "page": "172"
          },
          {
            "id": "av_mar_skin_yellow_red_affair",
            "condition": {
              "gender": "female",
              "tenGod": "官杀"
            },
            "text": "皮肤黄色带红色，黄色是自己的官、自己的男人→老公有外遇；同时有经济纠缠、负债累累。男人位置都不好，又冲乾→男人信息不好。",
            "page": "173"
          },
          {
            "id": "av_mar_officer_center_heart",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "palace": "中宫"
            },
            "text": "女命官色居中宫/图片中心→男人、感情或工作在心中常常挂着；官色面积小、形体有缺、周围被比肩旺水围冲→婚姻感情和工作都不稳定。",
            "page": "174-178"
          },
          {
            "id": "av_mar_officer_water_surrounded",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "surroundedBy": "比劫/水"
            },
            "text": "女命官星（土/黄色）被旺水比肩包围或冲克→男人经济不好、感情不稳、工作不稳；官星越小、越暗、越破，感情和工作越弱。",
            "page": "174-178"
          },
          {
            "id": "av_mar_officer_center_home",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "palace": "中宫"
            },
            "text": "黄色的官在中宫，中宫代表家→自己的官恋家，男人在家里管一些事情、为家人付出。",
            "page": "176,177"
          },
          {
            "id": "av_mar_ring_split_officer",
            "condition": {
              "object": "戒指",
              "tenGod": "官杀"
            },
            "text": "戒指或环状物把官色虚分为两份，或官色多而围绕戒指→两个男人之象；戒指破损、有暗影→因为感情事不开心、感情纠缠。",
            "page": "183-185"
          },
          {
            "id": "av_mar_scattered_officer_regions",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "distribution": "多处少量"
            },
            "text": "女命官色分布在多个宫位但每处少而淡→恋爱或婚姻信息分散，容易有多段正式恋爱/反复关系；以官色所在宫位对应流年判断应期，官印组合流年可见领证/成婚信息。",
            "page": "188,189"
          },
          {
            "id": "av_mar_yellow_surround_body",
            "condition": {
              "gender": "female",
              "tenGod": "官杀"
            },
            "text": "黄色官基本包围整个人身体→为情所困；相当于九宫每个宫都有黄色，各宫对应流年都会出现感情事情，或都会想感情事。",
            "page": "192,193"
          },
          {
            "id": "av_mar_palace_officer_year_love",
            "condition": {
              "gender": "female",
              "tenGod": "官杀"
            },
            "text": "九宫对应位置出现官色，该宫对应流年即使天干地支不交官，也会出现恋爱、谈情之事。官色在丑位→己丑年喜欢人；官色在震卯位→辛卯年恋爱。",
            "page": "193,194"
          },
          {
            "id": "av_mar_food_year_break",
            "condition": {
              "gender": "female",
              "tenGod": "食伤"
            },
            "text": "女命流年天干透食伤，食伤克官→感情受克、断断合合、失恋；两年连续食伤流年要连着看，前一年开始克感情，后一年接着克，事情更明显。",
            "page": "193,194"
          },
          {
            "id": "av_mar_officer_year_flash_marriage",
            "condition": {
              "gender": "female",
              "tenGod": "官杀"
            },
            "text": "原图官旺，交天干地支都是官星、官很旺的流年→结婚时间到，容易闪婚。",
            "page": "194"
          },
          {
            "id": "av_mar_two_yellow_dragons",
            "condition": {
              "gender": "female",
              "object": "龙",
              "tenGod": "官杀"
            },
            "text": "左右两个黄色的龙→两个黄色的官，二婚信息明显；两个带黄色的动物分别在左右两个位置，代表两个男人、两次婚姻。两个黄色在一起不一定就是两个男人。",
            "page": "195"
          },
          {
            "id": "av_mar_green_trees_split_peach",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "object": "树"
            },
            "text": "本人照片太极点土，绿色为官；绿色树很多且被本人从中宫分成两大片→桃花旺、两次婚姻明显，也有外遇信息。绿色官旁边都是水财→认识的男人多有婚姻有女人，原有男人也会有外遇。",
            "page": "198,199"
          },
          {
            "id": "av_mar_zhen_qian_husband_state",
            "condition": {
              "gender": "female",
              "object": "暗影"
            },
            "text": "女命后天震宫和乾宫都代表丈夫位置；震宫、乾宫颜色明暗影响丈夫能力和状态。震宫官得本位但带暗影→原有丈夫能力弱；乾宫地砖破损→男人气息被破、败落之象。",
            "page": "199"
          },
          {
            "id": "av_mar_count_peach_objects",
            "text": "男女桃花旺时，可根据代表桃花的五行物体结构数量，大致分析有几个桃花。绿色官在栏杆外边→外边有几个男人；被白色栏杆隔开，因子女原因不容易和别的男人结婚。",
            "page": "199",
            "condition": {
              "object": "杆"
            }
          },
          {
            "id": "av_mar_old_sick_man_tree",
            "text": "红花也是桃花；面前高树带白枯色→年龄大的男人，枯色代表年龄老或身体不好的男人。",
            "page": "200",
            "condition": {
              "object": "树"
            }
          },
          {
            "id": "av_mar_hand_phone_cover_face",
            "condition": {
              "gender": "female"
            },
            "text": "手拿手机盖住脸，大象突出内心；黑暗背景寒气重，水多冲黄色官→姻缘不稳，早恋不好成婚。黄色手指显示七个→恋爱七八次，断断续续不成。",
            "page": "209"
          },
          {
            "id": "av_mar_yellow_hand_grab_peer",
            "condition": {
              "gender": "female"
            },
            "text": "黄色手代表官，抓住黑色比肩（手机）→男朋友有别的女人；黄色官里带红色，或暗红指甲与黄色手指相连→找的男人有别的女人，容易碰到二手男、离过婚男人。",
            "page": "209,210"
          },
          {
            "id": "av_mar_yellow_bg_trapped",
            "condition": {
              "gender": "female"
            },
            "text": "整个背景都是黄色官，女性人物在黄色背景中→被情所困，男人对自己管得严；黄色中带红色→找的男人有别的女人、有家庭。",
            "page": "210"
          },
          {
            "id": "av_mar_self_photo_missing_green_dark_zhen",
            "condition": {
              "ownPhoto": true,
              "palace": "震"
            },
            "text": "本人照片太极点土，缺绿色官，震宫太暗、阴压阳，婚姻弱；头发冲乾，婚姻受冲，第一次婚姻弱、占不住。",
            "page": "211"
          },
          {
            "id": "av_mar_wall_corner_lonely",
            "condition": {
              "ownPhoto": true,
              "object": "暗影"
            },
            "text": "本人照片缺绿色官，人靠墙角，比较孤独、缺爱；从坤到乾都有暗影→婚姻不开心、分居冷战。",
            "page": "212"
          },
          {
            "id": "av_mar_food_tree_late_marriage",
            "condition": {
              "gender": "female",
              "tenGodStrong": "食伤"
            },
            "text": "女命绿色食伤多，克制婚姻明显，婚姻信息弱，结婚晚；食伤旺的图片不结婚还好，一结婚就容易出事。",
            "page": "219"
          },
          {
            "id": "av_mar_food_excess_husband_accident",
            "condition": {
              "gender": "female",
              "tenGodStrong": "食伤"
            },
            "text": "女命原图绿色食伤过旺，食伤克官、克婚姻、克男人；逢官星弱而被食伤克的流年，丈夫或感情容易出事故、官非、病灾等不顺。",
            "page": "221"
          },
          {
            "id": "av_mar_inverted_yellow_cat",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "object": "猫"
            },
            "text": "黄色倒立的猫为官倒行，官色状态颠倒、闭眼迷茫→感情、对象和工作都迷茫，运气下滑；官旺流年引动官司口舌。",
            "page": "223,224"
          },
          {
            "id": "av_mar_broken_yellow_floor",
            "condition": {
              "gender": "female",
              "tenGod": "官杀"
            },
            "text": "女命黄色官多而凌乱，兑乾黄色地砖破碎→感情婚姻不稳定，第一次婚姻难到头；官多而乱，也主姻缘多、男人问题多。",
            "page": "230,231"
          },
          {
            "id": "av_mar_yellow_floor_second_man",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "palace": "震"
            },
            "text": "青龙方黄色可取第一次婚姻，白虎方黄色可取第二个男人；白虎侧黄官破碎、暗淡又耗财，常见第二段关系里的男人投资破财、纠纷多，且对方与原配或别的女人牵扯。",
            "page": "230,231"
          },
          {
            "id": "av_mar_yellow_hair_press_head",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "object": "头发"
            },
            "text": "金黄色头发很长、很乱并压头→官色压头，为感情婚姻烦恼压身；交官运年份，婚姻烦恼更明显。",
            "page": "232"
          },
          {
            "id": "av_mar_missing_green_separation",
            "condition": {
              "ownPhoto": true,
              "tenGodWeak": "官杀"
            },
            "text": "本人照片太极点土，缺绿色官杀→姻缘婚姻弱；若震乾又受冲，夫妻语言沟通不顺，容易分居、不同床或关系疏离。",
            "page": "232"
          },
          {
            "id": "av_mar_zhen_triangle_affair",
            "text": "震宫有三角形，震为婚姻/男人位→感情上有三角恋、外遇或第三方牵扯，震受冲则婚姻沟通更不顺。",
            "page": "232",
            "condition": {
              "palace": "震"
            }
          },
          {
            "id": "av_mar_withered_leaf_officer",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "object": "叶"
            },
            "text": "黄色枯叶作女命官星，叶子枯黄病态、无气息→姻缘质量下跌，感情对象状态不好，不易找到合适对象。",
            "page": "245,246"
          },
          {
            "id": "av_mar_yellow_table_pressed",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "object": "桌"
            },
            "text": "黄色桌子为女命官、感情；黄色桌面上有盘子压着→本人重感情，但感情有被压制的感觉，可见一段交往多年的关系。",
            "page": "247"
          },
          {
            "id": "av_mar_yellow_wood_many_love",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "object": "木条"
            },
            "text": "女性头像黄色木条多、身上四支都是黄色官→官多桃花多，恋爱坎坷，经历感情过程多；黄色所在宫位对应流年易有异性出现。",
            "page": "256,257"
          },
          {
            "id": "av_mar_yellow_wood_dark_break",
            "condition": {
              "gender": "female",
              "tenGod": "官杀",
              "palace": "震"
            },
            "text": "震宫、兑宫黄色木条暗淡→对应流年的男朋友不给力，恋爱结果不乐观；逢食伤流年克官，容易失恋。",
            "page": "257"
          },
          {
            "id": "av_mar_robot_officer_weak",
            "condition": {
              "gender": "female",
              "tenGodWeak": "官杀",
              "object": "机器人"
            },
            "text": "机器人图金生水、水旺，黄色官弱→本人能力强，男人能力弱；官弱则婚姻经常分居。",
            "page": "259,260"
          },
          {
            "id": "av_mar_broccoli_plate_wealth_ke",
            "condition": {
              "gender": "male",
              "tenGod": "财",
              "object": "菜花"
            },
            "text": "男命绿色菜花为财、感情，绿菜花在白盘中且暗淡，白金克绿木→感情运不好；绿色出现在兑乾等宫位，对应流年有恋爱但不稳。",
            "page": "265,266"
          },
          {
            "id": "av_mar_red_meat_girl_center",
            "condition": {
              "gender": "male",
              "tenGod": "官杀",
              "palace": "中宫"
            },
            "text": "红色肉做的女孩居中，自己心里一直有女孩；红色官杀多克身，容易被女人或感情所伤，工作也辛苦。",
            "page": "266"
          },
          {
            "id": "av_mar_sugarcane_food_kill_officer",
            "condition": {
              "gender": "female",
              "tenGodStrong": "食伤"
            },
            "text": "甘蔗图绿色食伤多而旺，木克黄色官→婚姻受克，二婚信息重；食伤多、官受克的女图，远嫁可减轻克婚力量。",
            "page": "270,271"
          },
          {
            "id": "av_mar_bamboo_slips_two_marriages",
            "condition": {
              "gender": "female",
              "tenGod": "官杀"
            },
            "text": "黄色竹简为官、婚姻；下边细短竹简为第一任丈夫，信息弱，第一次婚姻难占住；上边粗长竹简为第二次婚姻，能力较强但食伤旺仍易分居。",
            "page": "271"
          },
          {
            "id": "av_mar_water_wood_no_officer",
            "condition": {
              "gender": "female",
              "tenGodStrong": "食伤",
              "tenGodWeak": "官杀"
            },
            "text": "水旺生木、食伤旺而官不现→婚姻弱，对男人吸引力低；生子女或食伤运明显时，容易与丈夫分居、丈夫外出。",
            "page": "273,274"
          },
          {
            "id": "av_mar_pale_yellow_rod_weak",
            "condition": {
              "gender": "female",
              "tenGodWeak": "官杀",
              "object": "杆"
            },
            "text": "淡黄色杆为官，黄色太淡太模糊，官弱信号弱；背景蓝水又冲黄色官，第一次婚姻不稳，早恋也不稳定。",
            "page": "279"
          },
          {
            "id": "av_mar_head_wall_black_waves",
            "condition": {
              "gender": "male",
              "tenGod": "财",
              "object": "波浪"
            },
            "text": "男命身上黑色衣服为财、感情姻缘；黑衣服呈波浪形，波浪代表恋爱不稳、女朋友情绪不稳。",
            "page": "296,297"
          },
          {
            "id": "av_mar_panda_pale_green_window",
            "condition": {
              "gender": "male",
              "tenGod": "财",
              "object": "窗"
            },
            "text": "男命窗外淡绿色树为财，绿色浅淡则感情信息弱；离宫窗户有绿色，财顺窗户跑出去，恋爱不稳也主外出。",
            "page": "298,299"
          },
          {
            "id": "av_mar_cartoon_impure_green_qian",
            "condition": {
              "gender": "male",
              "tenGod": "财",
              "object": "手"
            },
            "text": "男命乾宫绿色绿不绿、蓝不蓝，色变质，又乾宫有手出来（比肩/朋友象）→感情不顺，女友易被朋友或别人介入。",
            "page": "294,295"
          },
          {
            "id": "av_mar_dark_male_sad_expression",
            "condition": {
              "gender": "male"
            },
            "text": "男性头像阴暗、表情忧伤，恋爱容易失恋，留不住女人。",
            "page": "305"
          }
        ]
      },
      "wealth": {
        "label": "财运",
        "coreRule": "断一生财运以图中代表『财』的颜色面积大小与旺衰明暗为主，结合太极点流年与九宫流年。财多本人财旺、财少财弱；但财过多过旺→身弱不担财反而不好。",
        "rules": [
          {
            "id": "av_wea_area",
            "text": "图中财面积大颜色旺→本人财旺；财少→财弱。财鲜明为吉，暗淡模糊/有暗影→财运不旺、破财。",
            "page": "40",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_wea_excess_weak",
            "text": "财很多很多→身弱不担财，反而不好（守不住/因财受累）。",
            "page": "40"
          },
          {
            "id": "av_wea_food_generates",
            "text": "财旁有食伤紧贴生财→本人求财流畅。没有财但『比肩生食伤』结构也是财运结构（食伤=财之原神、食伤亦是财）。",
            "page": "40"
          },
          {
            "id": "av_wea_position_palace",
            "text": "财在何宫位→该宫对应之流年得财。财落巽/离/坤→本人外地（远方）求财。",
            "page": "40"
          },
          {
            "id": "av_wea_year_palace_clean",
            "text": "断本年财运须看本流年对应宫位：该宫不能太乱/路冲/物体冲/白点/剪刀煞/污点/色克宫；财色与所在宫位相生较好。",
            "page": "40",
            "condition": {
              "palace": "流年宫"
            }
          },
          {
            "id": "av_wea_shape_messy",
            "text": "财的形状不能乱，太乱则财不聚（如衣服作财、衣服纹皱太多→财不稳、求财波动）。",
            "page": "40",
            "condition": {
              "object": "衣服"
            }
          },
          {
            "id": "av_wea_no_wealth_good_structure",
            "text": "财不上图但图片结构合理、格局高→人生照样财多（后有『头像格局』专章）。",
            "page": "40"
          },
          {
            "id": "av_wea_peer_excess",
            "text": "比肩过旺→开支大、财来财去；此类头像异地求财较好，一生不宜往外借钱（借出难收回）。",
            "page": "40"
          },
          {
            "id": "av_wea_short_term_month",
            "text": "短期求财重视流月财的旺衰变化。",
            "page": "40"
          },
          {
            "id": "av_wea_consumed_dark_red",
            "text": "暗红色的财=被消耗的财→开支出去/借出去的财；明红为进项之财。",
            "page": "41,42"
          },
          {
            "id": "av_wea_bright_in_dark_out",
            "text": "财色鲜艳明亮=进财；暗淡/有暗影/暗红=出财、已花掉的财、负债（『暗淡』与『纯黑』不同论）。背景红变暗红且太多→有负债。",
            "page": "42",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_wea_year_stem_wealth",
            "text": "逢流年天干出现财→进/出财之时机；再以太极点地支流年结合所在宫位综合断（宫位乱/带煞则不吉）。",
            "page": "42"
          },
          {
            "id": "av_wea_two_liunian_conflict",
            "text": "九宫流年与太极点流年结论矛盾时综合断（如比肩之年：九宫说进财、太极点说开支→既进财又开支）。财星若为小火（丁）则能量小、进财有限；原局财色暗则财的级别下降。",
            "page": "42,43"
          },
          {
            "id": "av_wea_peer_dark_drain",
            "text": "比肩色（黑）过多克财→不旺财、退财耗财之象。",
            "page": "43"
          },
          {
            "id": "av_wea_flow_rich",
            "text": "图片五行相生流通（如天空蓝水生绿木、木生火、食伤生财）+财色鲜艳清晰+得宫位相助→财很多、可达大富（书例称上百亿级别）。财面积小则如小烛：能量小但持久（红面积多则木火发挥好、财更旺）。",
            "page": "44,45"
          },
          {
            "id": "av_wea_metal_water_smart",
            "text": "金水组合（金生水）→本人聪明；水作食伤=客源/财源，明水=进财、暗淡水=出财。财不上图但金水相生结构好→财照样不错。",
            "page": "44"
          },
          {
            "id": "av_wea_color_quality",
            "text": "财色优美、清晰度高、纯正→财旺（选/设计头像的条件之一）；财色带败气（绿带枯黄、浑浊模糊）→看似财多其实挣的都是小钱。财受所在宫位所生→这份财更有力、更能发挥。",
            "page": "46"
          },
          {
            "id": "av_wea_shadow_pervasive",
            "text": "代表财之色（如红）虽多但每一个宫位都带暗影/暗红→流年走到任何宫位都出现破财耗财，财运总是一会儿又低落；暗影过多→本人有负债不少。红黄杂色暗淡=财婚皆不清爽。",
            "page": "68,69",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_wea_invest_timing",
            "text": "投资/合伙应期：投资流年不能克财运；须同参本年 + 来年流年对财之吉凶（如2018戊戌土财旺投资兴、2019己土弱则转衰），断投资必析下一年财运旺衰。流年流月同交财运=投资有财。交比肩/比劫运→夺财、投资开支大、易破财、合伙被骗；交比肩+印→更防上当受骗；交比肩+食伤→自己出技术、让合伙人出资金较好。本头像财很弱却突然交流年财旺=过路的财（留不住）。",
            "page": "118,119",
            "condition": {
              "palace": "流年"
            }
          },
          {
            "id": "av_wea_invest_palace",
            "text": "合伙成败看当下流年对应宫位：该宫有财有食伤 + 色宫相生→合伙成功；宫位破损/物体冲/过暗过乱→合伙坎坷不顺。图中对应流年有财→投资有收获；宫位色宫相生则该宫对应流年也投资有财。",
            "page": "118,119"
          },
          {
            "id": "av_wea_water_clash_fire",
            "text": "水多冲火（蓝黑水色过多、水克火财）→冲财、缺钱；头像财星弱又暗、暗水太多→负债。",
            "page": "129",
            "condition": {
              "gender": "female",
              "tenGodStrong": "比劫",
              "tenGodWeak": "财"
            }
          },
          {
            "id": "av_wea_must_have_wealth",
            "text": "任何头像都必须有财（无论做何行业，目的都是收入）——头像有财是基本要求，财卦得位则财好。有钱人的头像不一定显示出明财，但图片格局级别一定高。比肩色克财色→开支较大。",
            "page": "138"
          },
          {
            "id": "av_wea_metal_water_rich_structure",
            "text": "金水相生、结构干净有层次（水=食伤=客户/财源，食伤生财）→即使绿财不上图，人也有层次、可达大富（书例几千万资产）。图片格局/组合结构好→本人层次就高。",
            "page": "161"
          },
          {
            "id": "av_wea_peer_bg_hardwork",
            "text": "背景为比肩色且旺（头像比肩多而旺）→开支大、挣钱辛苦；财色在身上披着→有财但挣得辛苦。本人照片太极点土，黄色背景为比肩、黑色衣服为财，亦主有财但挣钱辛苦。",
            "page": "171",
            "condition": {
              "object": "衣服"
            }
          },
          {
            "id": "av_wea_missing_wealth_peer_strong",
            "text": "财色不上图或财色很弱，同时比肩色过旺→收入与存钱能力偏弱、开支偏大，易有缺钱/负债压力；若去外地求财，须看外地方位宫位是否有财与生财结构。",
            "page": "177,181",
            "condition": {
              "tenGodWeak": "财",
              "tenGodStrong": "比劫"
            }
          },
          {
            "id": "av_wea_work_more_income_less",
            "text": "官色面积明显大于财色，且财色少或淡→工作劳累忙碌，收入不多，付出和回报不成正比。",
            "page": "187"
          },
          {
            "id": "av_wea_yellow_black_outwealth",
            "text": "黄色官中间夹杂黑色，黑暗的地方不好，代表出财、耗财。",
            "page": "187"
          },
          {
            "id": "av_wea_xun_cross_loss",
            "text": "巽宫有十字架→对自己的财不利，退财多。",
            "page": "185",
            "condition": {
              "palace": "巽"
            }
          },
          {
            "id": "av_wea_missing_color_outside",
            "text": "某十神色不上图，代表该十神信息弱；财弱可取外地财机会，官弱可取外地工作/创业机会。这里的外地以离开出生县市为口径，仍需结合目标宫位吉凶。",
            "page": "181"
          },
          {
            "id": "av_wea_self_photo_money_on_head",
            "condition": {
              "ownPhoto": true,
              "object": "镜"
            },
            "text": "本人照片太极点土，蓝天、黑发、黑眼镜、黑裤子、黑影、海水都是财；蓝天在头上、黑发黑眼镜在头部→脑子里想的都是钱。",
            "page": "196,197"
          },
          {
            "id": "av_wea_self_photo_balanced_wealth",
            "condition": {
              "ownPhoto": true
            },
            "text": "本人照片财旺，财在图片中平衡→收入不错。",
            "page": "197"
          },
          {
            "id": "av_wea_impure_red_purple_loss",
            "text": "红色花红不红、紫不紫，颜色暗淡杂乱，财不聚；红色变紫红不明、带暗影→破财。",
            "page": "213,214",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_wea_sick_officer_drain_wealth",
            "text": "枯黄暗影分布各部位，黄色官是耗财五行→有财也被官损耗，有财必破。",
            "page": "214",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_wea_self_photo_wealth_press_body",
            "condition": {
              "ownPhoto": true
            },
            "text": "本人照片太极点土，黑色水为财；上身下身都是水、身上全是财→财太多压身，因财而累、因财所困，钱财难驾驭。",
            "page": "222"
          },
          {
            "id": "av_wea_balcony_trapped_debt",
            "condition": {
              "ownPhoto": true
            },
            "text": "人站在阳台望外边，被玻璃和阳台挡住，配合财压身→想出去又出不去，财务受困、负债、追债压力大。",
            "page": "222"
          },
          {
            "id": "av_wea_yellow_floor_drain_wealth",
            "condition": {
              "gender": "female",
              "tenGodStrong": "官杀"
            },
            "text": "女命黄色官多而凌乱、破碎，官耗财→多因男人、感情、投资工程类事情破财；红色财暗淡又被官耗，钱财支出多。",
            "page": "230,231"
          },
          {
            "id": "av_wea_black_wealth_excess_spend",
            "condition": {
              "ownPhoto": true,
              "tenGodStrong": "财"
            },
            "text": "本人照片黑色财多而寒，自己驾驭不住→财来财去、开支大，有钱也容易花掉。",
            "page": "232"
          },
          {
            "id": "av_wea_dark_tree_debt_dispute",
            "condition": {
              "gender": "male",
              "tenGod": "财",
              "object": "树"
            },
            "text": "男命绿色财树暗影重、分布乾坎艮，并见阴暗房屋之象→破财、负债、经济纠纷，严重时有官非拘束信息。",
            "page": "232"
          },
          {
            "id": "av_wea_withered_leaf_family_wealth",
            "text": "枯黄叶子居中，四周地面破损掉皮→家宅风水差，家人身体不安，财气不好；本人多在外打工挣钱。",
            "page": "245,246",
            "condition": {
              "object": "叶"
            }
          },
          {
            "id": "av_wea_broccoli_plate_weak_wealth",
            "condition": {
              "gender": "male",
              "tenGod": "财",
              "object": "菜花"
            },
            "text": "男命绿色菜花为财，绿菜花暗淡又在白盘中受克→财和感情均不稳，财气被克。",
            "page": "265,266"
          },
          {
            "id": "av_wea_kan_small_red_gain_spend",
            "condition": {
              "gender": "female",
              "tenGod": "财",
              "palace": "坎"
            },
            "text": "女命红色财在坎宫少而受宫克，坎流年虽有进财，也会开支大、财不聚。",
            "page": "267"
          },
          {
            "id": "av_wea_no_fire_weak_wealth",
            "condition": {
              "gender": "female",
              "tenGodWeak": "财"
            },
            "text": "图片火不现，财弱；若有官有印而财不现，多取单位工作、工资性收入，不以大财投资为主。",
            "page": "279,280"
          },
          {
            "id": "av_wea_male_dark_water_debt",
            "condition": {
              "gender": "male",
              "tenGodStrong": "食伤"
            },
            "text": "男命暗水食伤多，若财色暗淡、父母星弱，又整体阴暗，容易负债、感情不顺，钱财压力重。",
            "page": "290,291"
          },
          {
            "id": "av_wea_gen_half_pot_income",
            "text": "艮宫盆子少一小半，艮对应丑寅流年，盆少半取收入、成就不全，2021/2022 附近收益少一些。",
            "page": "300",
            "condition": {
              "palace": "艮"
            }
          },
          {
            "id": "av_wea_water_wood_cloud_press",
            "condition": {
              "gender": "male",
              "object": "树"
            },
            "text": "男命水生木组合有财，但白云金压绿色树木，金克木→经济受困；若水旺通关，可缓解金克木带来的经济压力。",
            "page": "310"
          }
        ]
      },
      "career": {
        "label": "事业·官运",
        "coreRule": "看太极点『官杀』（黄）面积与明暗定事业能力大小，配九宫方位（官落宫）；官旺平衡=有能力、管理强，官过旺=辛苦官非官司，官弱=管理不到。『印』（白）代表工作证件/文凭/职位/权力/名誉，亦为事业依据。",
        "rules": [
          {
            "id": "av_car_officer_seal",
            "text": "事业官运看官（黄）面积明暗 + 印（白=工作证件/文凭/职位/权力/名誉）。官色明亮平衡=有能力有职位；官暗淡/受克=事业受阻、上司运差。",
            "page": "50,51"
          },
          {
            "id": "av_car_year_officer_stem",
            "text": "流年官透天干（如丁酉年丁火为金命之官）=当年有工作的事/工作变动；结合该年对应宫位官色明暗定升降。",
            "page": "51"
          },
          {
            "id": "av_car_seal_move",
            "text": "印旺之流年（如戊戌土为金命之印）→工作变动/内部调整（印动主职位、证件、文书之变）。",
            "page": "51"
          },
          {
            "id": "av_car_year_palace_track",
            "text": "打九宫格沿年份宫位追踪官/印色的演变：某宫官/印色出现=当年工作事起；色枯黄败气=虽变动但没涨/不理想；色间断消退=工作/职位中断。",
            "page": "50,51"
          },
          {
            "id": "av_car_officer_many_wealth_few",
            "text": "官（黄）多而财（红）少→工作辛苦不顺心、付出量大但收入很少、得财少；官过多亦耗财+图中阴暗位置多→负债。",
            "page": "55",
            "condition": {
              "tenGodStrong": "官杀",
              "tenGodWeak": "财"
            }
          },
          {
            "id": "av_car_qian_thrust",
            "text": "乾宫（代表老公/父亲/祖业/工作）受冲→对应流年工作变动；乾冲艮（子息宫）→怀孕难亦与男人/工作有关。",
            "page": "54",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_car_officer_strong_body_weak",
            "text": "官色过多、克太极点（官旺身弱）→因事业与感情所困、压抑多、失眠多梦、身体不好、心口压抑；官旺阴暗不协调更验。官多亦耗财→开支大。",
            "page": "75"
          },
          {
            "id": "av_car_finance_officer_seal_roles",
            "text": "分析工作以财官印为主：官=工作/工作地位，印=证件/名气/工作中的贵人，财=工资。官印都有力→有好工作；有印贴身相生→会有贵人相助；本人头像财旺→因挣钱劳累。",
            "page": "79"
          },
          {
            "id": "av_car_wealth_business",
            "text": "财旺缺官少印→本人做生意几率很强；财旺财多→喜欢做生意、老想投资的事（官印代表工作、财代表生意）。",
            "page": "79"
          },
          {
            "id": "av_car_food_free_trade",
            "text": "食伤旺、没有官→喜欢自由行业、服务行业（食伤=技术）；食伤旺又有印来配→喜欢虚拟行业（网络销售、网络培训等，图中若有类似网络格子状图案更主网络/虚拟销售）。印=想法/思想。颜色须结合图中构成的图象一起断。",
            "page": "79"
          },
          {
            "id": "av_car_year_stem_combine",
            "text": "取象断工作只能断明显之象、无法连贯推断每一年的流年，故断工作宜结合流年天干地支十神（更方便连贯）。",
            "page": "79"
          },
          {
            "id": "av_car_promotion_officer_seal",
            "text": "工作调动/升迁以官印为主：官=工作，印=工作手续/证件。原图官印颜色面积给力、官印相生→工作环境好、多贵人相助、本人可掌权。分析调动升迁须看当下流年 + 本流年对应宫位之象/物体形态/颜色十神：该宫整齐秀丽、色宫相生→利调动；破损/败气/路冲/煞冲→带来不顺、调动失败。",
            "page": "80"
          },
          {
            "id": "av_car_promotion_timing",
            "text": "工作调动应期：在官旺之流年、流年生助官印、或流年交官印之运→调动/升迁可成；交食伤运或官受克之流年→升迁难、易调动失败或下滑下岗离职。图中官色少而弱→工作多变动；官弱逢交官旺流年→反得升迁。短期调动参考流月（流月很关键）。",
            "page": "80"
          },
          {
            "id": "av_car_officer_seal_generate",
            "text": "官印相生（如红火官生黄土印，火生土）→有稳定工作、在单位上班；官印组合好而财（工资）少→工作不错但收入与付出不成正比。印（主体物，如冲锋号）姿态霸气=工作上进心强；印被物体从中间切断→名声/声望受损（印被断=没名声）。",
            "page": "82,83"
          },
          {
            "id": "av_car_year_stem_strength",
            "text": "流年官星透天干=当年交工作运、要发生工作之事；天干为阳干（如丙火）力强→工作提升成；阴干（如丁火）力弱→想提升中途没弄成。太极点流年（重天干也重地支、部分同八字流年）比九宫流年推断更丰富。",
            "page": "83"
          },
          {
            "id": "av_car_seal_year_documents",
            "text": "交印运（印星流年）=办证件、办身份、找领导办手续、想提升一把手/正职之事。印星流年若坐下地支无根（如己土印坐亥水、己土无根变弱）→找人办事无力、事情拖延办不成。官印聚集于同一宫（如皆聚乾宫）→该宫对工作起重要作用、有好工作。",
            "page": "84,85",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_car_officer_star_thrust",
            "text": "物体尖端/嘴（如冲锋号嘴）冲某宫→该宫受冲；若冲乾（工作宫）=工作运受冲、该流年工作受影响。",
            "page": "86"
          },
          {
            "id": "av_car_lack_officer",
            "text": "原图缺代表官之色（黄）→工作弱、婚姻弱；须逢交官运/交土年（土=官）之流年才有工作机会（原图没有之十神，逢交该十神流年方显）。流年十神坐下地支帮身则该事稳（如己土官坐丑土/巳火=稳），坐克泄（己土坐亥水）则弱→该事不稳、逐渐做不成。原图乾坎两宫各有一条红官→分对应之流年会做两个事业。",
            "page": "87"
          },
          {
            "id": "av_car_seal_ke_unstable",
            "text": "印（黄土，亦代表工作）被财（绿木，木克土）所克→原图印受克、工作不稳定。图中人物衣服颜色可作十神：官色衣（如游人红衣）很少→官弱、工作权利弱；乾宫太暗→不利工作质量。官少而弱者，遇火年（官）官弱受克时工作会变动（有时得贵人帮助）。",
            "page": "89",
            "condition": {
              "object": "衣服"
            }
          },
          {
            "id": "av_car_seal_food_education",
            "text": "行业取象：印+食伤组合（黄印+黑食伤）→搞教育/文职/服务行业（印=学习/教育/证件，食伤=技术/服务）；若图中有书本之象（如树皮纹像写字的本子）→办学校、教书（如教数学）。",
            "page": "108,109"
          },
          {
            "id": "av_car_officer_color_low",
            "text": "官色不正、五行颜色质量下滑→工作单位/工作地方质量不高（如基层、社区等档次不高之处）。",
            "page": "115"
          },
          {
            "id": "av_car_partnership_invest",
            "text": "合伙/合作投资断：以太极点流年、流月 + 本流年对应之宫位同时参考。本流年对应宫位=能量的表现（旺气则成、败气则败）；宫位吉凶直接影响本宫对应流年之成败。",
            "page": "117"
          },
          {
            "id": "av_car_industry_by_god",
            "text": "行业与十神对应（结合原图何种十神旺）：食伤旺/交食伤运→服务行业（餐厅、旅游、酒店、教育）；金水组合又交食伤运→建筑。印旺/交印运→教育、网络培训、地产/房产、工程、学校、汽车行业。食伤+印组合（如流年天干食伤、地支印）→保险、金融服务行业（印=靠脑子讲话的行业）。",
            "page": "118,119"
          },
          {
            "id": "av_car_officer_center_work",
            "text": "官色居图片中心→工作/事业也常在心中挂念；官色小、缺口、被旺水冲克或所在宫位克官色→工作不稳、手续/编制/岗位落实较慢。缺印时，证件、手续、入编、考试类助力不足。",
            "page": "174-178"
          },
          {
            "id": "av_car_officer_center_public_security",
            "text": "女孩头像黄色的官在中宫，一般本人会出现当兵的、或在公检法工作的对象和婚姻。",
            "page": "175"
          },
          {
            "id": "av_car_water_art_dui_music",
            "text": "水多代表艺术、运动；月牙象是兑卦，兑主音乐唱歌，月牙兑卦也是艺术的象。",
            "page": "176",
            "condition": {
              "object": "月牙"
            }
          },
          {
            "id": "av_car_exam_seal_core",
            "text": "考试运以原图印为中心：印面积大、有力、明亮→考试/证件运较顺；印少或弱→考试良机不稳，需等流年/流月印旺来助。技术证件还要看食伤是否旺，食伤旺配印更利技术考试。",
            "page": "178"
          },
          {
            "id": "av_car_exam_cloud_count",
            "text": "临时问考试，可把当下头像作为临时盘：流年天干为印、原图又有白云/白色印象时，为考试信息；突出白云数量可作考试次数参考，云大小不一则考试结果或过程不均。",
            "page": "179,180",
            "condition": {
              "object": "云"
            }
          },
          {
            "id": "av_car_spouse_job_officer_shape",
            "text": "配偶职业看官星所在宫位和官星形状：黄色官呈军人/公门标识之象，落肩膀或相关宫位→对象在军警、公检法、监狱、公门单位等地方工作。",
            "page": "180,181"
          },
          {
            "id": "av_car_wine_hotel_catering",
            "text": "图中酒杯/红酒等明显酒食之象，结合官旺工作忙→酒店经理、餐饮行业信息。",
            "page": "187",
            "condition": {
              "object": "杯"
            }
          },
          {
            "id": "av_car_soil_bright_work_years",
            "text": "头像中土多且土都是亮色→年龄大了仍干劲十足；2018、2019、2021 等土年交工作事业运，仍干个不停。",
            "page": "188"
          },
          {
            "id": "av_car_zhen_high_manage",
            "text": "震宫高、有亮光、有阳性结构→事业有气势，自己可以管事管人，有号召力；震代表事业，震高则事业有势。",
            "page": "188",
            "condition": {
              "palace": "震"
            }
          },
          {
            "id": "av_car_yellow_regions_change",
            "text": "黄色官分布区域多→工作多变动，或工作跳槽、有别的兼职项目。",
            "page": "188"
          },
          {
            "id": "av_car_two_dragons_two_careers",
            "condition": {
              "gender": "female",
              "object": "龙",
              "tenGod": "官杀"
            },
            "text": "左右两个黄色龙分开，官也代表事业→本人做两个事业。",
            "page": "195"
          },
          {
            "id": "av_car_officer_seal_education_school",
            "condition": {
              "gender": "female",
              "tenGod": "官杀/印"
            },
            "text": "女命图中有黄色官，背景又是白色印，官印相生→事业好、贵人多；官+印、印旺，搞教育，开办学校。",
            "page": "195,196"
          },
          {
            "id": "av_car_road_palace_change",
            "text": "人在路上，路是出人的地方；路在什么宫位，宫位对应流年就有变动。红色路在坎，人在坎路上走回头看→2020 年工作揪心、想走又走不掉。",
            "page": "201,202"
          },
          {
            "id": "av_car_red_road_travel",
            "text": "红色路为印，代表家、房子、母亲、学习、贵人，也代表外出旅游、坐高铁、坐飞机；路上有暗影，代表印的人和事有问题、有阻力。",
            "page": "202,203",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_car_bad_words_text",
            "text": "图片有不好的文字和词语都不好。黑色文字、右边兑宫字不全→内心不开心、不痛快。",
            "page": "204",
            "condition": {
              "palace": "兑"
            }
          },
          {
            "id": "av_car_money_symbol",
            "text": "图片中出现银子的符号→满脑子想银子。",
            "page": "213"
          },
          {
            "id": "av_car_food_excess_work_unstable",
            "condition": {
              "gender": "female",
              "tenGodStrong": "食伤"
            },
            "text": "女命食伤过旺不仅克婚姻，也克官星工作；逢官弱或食伤旺流年，工作事业容易出事故、不稳或受口舌牵连。",
            "page": "221"
          },
          {
            "id": "av_car_inverted_officer_work",
            "condition": {
              "gender": "female",
              "tenGod": "官杀"
            },
            "text": "黄色官星倒立、闭眼、躺着→工作迷茫、运气下滑；官旺流年容易有官司口舌或工作上的麻烦。",
            "page": "223,224"
          },
          {
            "id": "av_car_yellow_floor_investment",
            "condition": {
              "gender": "female",
              "tenGod": "官杀"
            },
            "text": "黄色官为男人也为事业，地板砖黄色凌乱破碎→工程、土方、工厂、投资类事情不顺，易亏损、破财和口舌。",
            "page": "230"
          },
          {
            "id": "av_car_qinglong_zhen_authority",
            "text": "震为青龙、权利、地位、能力宫位；主题物或官星在震得生，代表有地位权利、能管事、能开会主持事务。",
            "page": "238,239",
            "condition": {
              "palace": "震"
            }
          },
          {
            "id": "av_car_tea_pot_meeting",
            "text": "茶壶为主题物落震，壶把在震、壶口向乾，对面有茶杯→给几个人开会、招待、商谈或管理事务的象。",
            "page": "239",
            "condition": {
              "object": "壶"
            }
          },
          {
            "id": "av_car_van_hard_money_tech",
            "condition": {
              "gender": "male"
            },
            "text": "男性用面包车车尾作头像，红色官克比肩、火炼金→辛苦挣钱、技术信息；面包车本身格局较低，适合水电、水钻、修理等辛苦技术行业取象。",
            "page": "253,254"
          },
          {
            "id": "av_car_wood_shed_self_startup",
            "condition": {
              "gender": "female"
            },
            "text": "女性从棚子中走出来，代表自己从家里走出来创业；黄色木条多，感情与工作牵扯多。",
            "page": "257"
          },
          {
            "id": "av_car_robot_gold_water_industry",
            "condition": {
              "gender": "female",
              "object": "机器人"
            },
            "text": "黑色机器人为主题，白色印背景生黑水，金生水组合明显→从事金水、水制品、水器材、制冷电器等相关行业。",
            "page": "259"
          },
          {
            "id": "av_car_robot_officer_seal_manage",
            "condition": {
              "gender": "female",
              "object": "机器人"
            },
            "text": "黑色机器人居中，背后白印生身，肩膀有黄色官，虽官弱但有官有印→在公司有职位、管理能力和贵人帮助。",
            "page": "259,260"
          },
          {
            "id": "av_car_meat_girl_seafood",
            "condition": {
              "gender": "male",
              "object": "女孩"
            },
            "text": "肉做的女孩为主题，配红色官杀和食物象，可取海鲜养殖、肉食、水产、投资生意等行业象。",
            "page": "266"
          },
          {
            "id": "av_car_water_wood_finance_service",
            "condition": {
              "gender": "female"
            },
            "text": "水旺生木、食伤旺，金生水结构→喜欢自由、服务行业信息重；若印星明显，可取金融、银行等金水行业。",
            "page": "274,275"
          },
          {
            "id": "av_car_officer_seal_unit_work",
            "condition": {
              "gender": "female"
            },
            "text": "财不现，有官有印，印形较好→在单位工作、学习聪明；金生水的头像人聪明。",
            "page": "279,280"
          },
          {
            "id": "av_car_yellow_print_career_unit",
            "condition": {
              "gender": "male",
              "tenGodStrong": "印"
            },
            "text": "男命黄色土为印，黄色主题明显、官印明显而财不明显→爱学习研究，适合以官印工作为中心；交印运可考上事业单位或办工作事项。",
            "page": "288,289"
          },
          {
            "id": "av_car_cartoon_fire_oral_dispute",
            "condition": {
              "gender": "male",
              "palace": "兑"
            },
            "text": "卡通人物颜色笔画乱，黄色偏红、黄红色在额头，火旺流年官杀透出→口舌不断；兑宫乱，对应流年运坎坷。",
            "page": "294,295"
          },
          {
            "id": "av_car_hands_zhen_technical_work",
            "condition": {
              "gender": "male"
            },
            "text": "手在震，震代表事业、动、工作、技术；靠手干技术活挣钱。手臂冲坎，坎年运气受冲不稳。",
            "page": "304"
          },
          {
            "id": "av_car_panda_foreign_western",
            "condition": {
              "gender": "male",
              "object": "熊猫"
            },
            "text": "白色熊猫吃西餐，取爱吃、爱享受，也向往国外或西方生活；象信息须与财官印合看。",
            "page": "298"
          },
          {
            "id": "av_car_officer_seal_bad_combo",
            "text": "图片有官有印才有工作信息，但官印组合不好、搭配不到位，工作不够给力；看工作起伏须结合当下流年与官印生扶。",
            "page": "300"
          },
          {
            "id": "av_car_logo_palace_clash",
            "text": "LOGO、名片、招牌按九宫图案分析；某宫受冲、图案缺少、过乱、交叉或像刀剑，对应流年和该宫名气地位易不顺。",
            "page": "313,314,315,316",
            "condition": {
              "object": "LOGO"
            }
          }
        ]
      },
      "parents_health": {
        "label": "父母·健康",
        "coreRule": "印（白）=母、财（红）=父（男命财兼父）；对应颜色异常/暗影/带病色/受克→该六亲身体不好；本人身体看图片整体明暗与太极点五行的暗损。五行主脏腑：木=肝、火=心、土=脾胃、金=肺、水=肾。宫位主部位：艮=腿脚膝盖等（各宫部位续补）。",
        "healthMap": {
          "fiveOrgan": {
            "木": "肝(胆)",
            "火": "心(小肠)",
            "土": "脾胃",
            "金": "肺(大肠)",
            "水": "肾(膀胱)"
          },
          "palacePart": {
            "艮": "腿脚、膝盖"
          }
        },
        "rules": [
          {
            "id": "av_health_abnormal_color",
            "text": "六亲对应色异常（如异常红=病态色）→该六亲身体不好、短寿。",
            "page": "13"
          },
          {
            "id": "av_health_dark_hidden",
            "text": "图片阴暗/暗影/物体被阴暗遮盖→暗疾、说不清的病、隐形病；对应五行受损则该部位/六亲有病。",
            "page": "28",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_health_water_dark",
            "text": "水过暗（黑色暗）→自己肾虚、腰不好。",
            "page": "28"
          },
          {
            "id": "av_health_self_dark",
            "text": "图片整体阴暗→本人身体不好、负能量强。",
            "page": "28"
          },
          {
            "id": "av_health_color_change_illness",
            "text": "健康颜色（如绿树）变枯黄/变质→对应六亲得病或去世（能过生活的因病伤）。",
            "page": "27,28",
            "condition": {
              "object": "树"
            }
          },
          {
            "id": "av_health_organ_by_element",
            "text": "五行主脏腑断病位：木病=肝（如绿色带病色/受克→肝病）、火=心、土=脾胃、金=肺、水=肾。带病色的绿色=病痛缠身。",
            "page": "52"
          },
          {
            "id": "av_health_father_wealth_sick",
            "text": "男命财（红/绿作财随图）代表父亲：财色为病色且入受克宫→父亲得病（绿病=肝病），色败入墓库年→父亲去世（书例2017得肝病2018去世）。",
            "page": "52"
          },
          {
            "id": "av_health_seal_dull_mother",
            "text": "印/官色（如黄土）淡而模糊、落宫受克→对应六亲身体不好（黄在艮受克→母亲脾胃不好、膝盖受伤，艮代表腿脚）。",
            "page": "52"
          },
          {
            "id": "av_health_parent_palaces",
            "text": "父母健康看六亲宫：乾宫乱/头部缺→父亲身体不好（信号），震宫暗淡→父亲（主腰疼），坤宫树暗淡→母亲脾胃不好；头发盖住额头/额头有结（额头=父亲的位置）→对父亲不利。多宫结合分析更准。",
            "page": "57,116",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_health_face_red_heart",
            "text": "人物脸上发红（非桃花之艳，而是病态泛红）→心脏、血压不好；坤宫太乱→母亲辛苦操心、身体差。",
            "page": "67",
            "condition": {
              "palace": "坤"
            }
          },
          {
            "id": "av_health_red_impure_liver",
            "text": "红色阴暗不纯、色泽不正、阴暗红多（病火）→本人火气大、肝火旺盛。红色过多（尤脸/眼发红）→肝火旺、妇科不好、眼睛发红（犯桃花亦生肝火）。",
            "page": "70,96",
            "condition": {
              "distribution": "病态红"
            }
          },
          {
            "id": "av_health_white_ke_zhen_waist",
            "text": "白色（金）之物克震宫（木，主腰腿肝）→震受克：腰腿不好；图中有横线/横杆横贯（冲腰）→亦主腰不好。",
            "page": "70,71",
            "condition": {
              "object": "杆"
            }
          },
          {
            "id": "av_health_wealth_ke_seal_parents",
            "text": "财（红/父星）克印（白/母星）=父母星相克→父母不合、父母离婚；印受克亦主本人学历普通。",
            "page": "73",
            "condition": {
              "tenGodStrong": "财",
              "tenGod": "印"
            }
          },
          {
            "id": "av_health_kan_womb_tumor",
            "text": "坎宫=子宫（艮=生育子女官、坎=子宫）。坎宫有圆球/异物→主子宫有子宫肌瘤（书例反馈确有）。",
            "page": "78,79",
            "condition": {
              "object": "球"
            }
          },
          {
            "id": "av_health_father_dark_red_heart",
            "text": "红（财=父）为暗红色→父亲心脏、血液不好、破财连连；震宫暗红颜色不正→家里男人（如兄长）不争气、游手好闲。",
            "page": "79",
            "condition": {
              "palace": "震"
            }
          },
          {
            "id": "av_health_parents_divorce_not_separate",
            "text": "红财（父）与白印（母）分处两个区域、各自成家→父母离婚不离家、父亲外边有情人另有个家。",
            "page": "79",
            "condition": {
              "distribution": "财印分居两区"
            }
          },
          {
            "id": "av_health_head_dots_depression",
            "text": "头部/头发区域黑点点多（杂乱暗点）→精神状态不好、情绪不稳、情绪低落、有抑郁倾向。咽喉位置乱+暗影→扁桃体不好。（注：本类为情绪/身体征象，不作寿命死亡判断）",
            "page": "90,91",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_health_qian_zhen_father",
            "text": "父亲身体：后天乾宫、震宫（震乾+先天乾皆为父亲位）暗淡/被白光照射/带煞→父亲身体不好（金乾主肺、木震主肝，暗则肺肝之疾）。白点/白光落某宫→该宫对应之人身体不好（仅作身体征象参考，一律不作寿命死亡预测）。",
            "page": "98,99",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_health_metal_ke_wood_bones",
            "text": "金克木（如白球克绿草坪）→木主筋骨、四肢；木受克、或图中出现折痕/折纹→筋骨、四肢受伤；受克落图片下半部/艮位→主下肢受伤。（仅作受伤征象参考，一律不作寿命死亡预测）",
            "page": "104,105",
            "condition": {
              "object": "球"
            }
          },
          {
            "id": "av_health_speckle_spleen",
            "text": "图中多珠黄色杂色斑点色→本人脾胃不好、也有痔疮之症。",
            "page": "106"
          },
          {
            "id": "av_health_kun_belly_surgery",
            "text": "坤宫破碎→坤主腹部→腹部动手术/腹部之疾；后天坤 + 先天坤（先天坤在后天坎位、坎主泌尿/子宫）破碎或太暗→子宫、腹部疾患（如子宫肌瘤、腹部手术）。分析先后天结合更准。（仅作身体征象参考，不作寿命死亡判断）",
            "page": "115",
            "condition": {
              "palace": "坤"
            }
          },
          {
            "id": "av_health_six_relatives_framework",
            "text": "断六亲身体两角度：①太极点十神（印=母亲、财=妻子与父亲、食伤=子女、官=女命之夫、比肩=兄弟姐妹）；②九宫六亲宫位。母亲=印+坤宫（先后天）+中宫：印过旺/过弱→母亲身体失衡（印弱则母亲身体弱）；坤/中宫有破损/插座/剪刀煞/物体冲/白点→伤母亲身体。妻子（男命）=财星+兑宫：财色暗淡→妻子身体不好/生病，财阴暗→先天有暗疾，财枯黄破损→妻子生病生灾；兑宫色克宫/白点/破损/煞冲→妻子身体不好。父亲=财星+先后天震宫：诸宫有破损/插座/剪刀煞/物体冲/白点→父亲身体不好。应期以九宫对应流年 + 太极点财受克之流年流月看。（仅作身体征象参考，一律不作寿命死亡判断）",
            "page": "121",
            "condition": {
              "palace": "坤"
            }
          },
          {
            "id": "av_health_husband_officer_zhen",
            "text": "丈夫身体健康：以官星颜色为主、震宫为辅。官旺→丈夫身体强壮；官色枯黄/破损→丈夫生病生灾；震宫有煞/破损→丈夫身体出现问题；官色少 + 震宫又破损→丈夫生病较重。（仅作身体征象参考，一律不作寿命死亡判断）",
            "page": "122",
            "condition": {
              "palace": "震"
            }
          },
          {
            "id": "av_health_element_clash_relatives",
            "text": "颜色五行相克断六亲身体：某十神之色被上下或左右『夹克』（如黄土被绿木上下夹克=木克土）→该十神对应六亲身体严重受克（木克土→脾胃、母亲受克，土主脾胃）。某色位置=某六亲：树在中宫（土）=母亲，树干黑（金命之黑=食伤）=子女，绿树=财=妻子/父亲。总则：任何头像以五行相生、宫色相生为吉；颜色相克/色宫相克→受克十神对应之六亲身体不好，皆不吉。（仅作身体征象参考，一律不作寿命死亡判断）",
            "page": "126,127",
            "condition": {
              "surroundedBy": "夹克"
            }
          },
          {
            "id": "av_health_water_dark_waist",
            "text": "图片水色太暗又多→腰不好、腰间盘突出（水暗主肾腰）。乾宫太暗→自己不开心、对父亲不好、父亲有官司口舌/牢狱之灾（乾暗对父不利）。（仅作身体/事象征象参考，不作寿命死亡判断）",
            "page": "130",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_health_kun_green_mother_leg",
            "text": "坤宫有绿色（木克土）、暗淡有暗影→母亲脾胃不好；木代表筋骨风湿→母亲腿不好、类风湿。（仅作身体征象参考，不作寿命死亡判断）",
            "page": "134",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_health_red_face_mother",
            "text": "红色带在脸上、色不正（像喝过酒的重红）→因母亲之事：土命红=母亲（印）→母亲高血压、心脏病、脑部问题。任何代表六亲之色不正→该六亲身体不好。看本人头像每一张脸颜色略不同，可把脸单独当『小太极』提取信息。（仅作身体征象参考，一律不作寿命死亡判断）",
            "page": "140,141"
          },
          {
            "id": "av_health_seal_impure_study",
            "text": "印色不正（黄印绿不绿黄不黄、艮宫印色不正）→自己肝胆脾胃不好、印不好则学业/上学不好。背景阴暗又模糊→靠山不给力、父母家庭背景事情多。（仅作身体/事象征象参考，不作寿命死亡判断）",
            "page": "154",
            "condition": {
              "palace": "艮"
            }
          },
          {
            "id": "av_health_water_excess_cold",
            "text": "水太多/太旺→体寒怕冷；女子例假时间容易错位（月经不调）；男太寒=肾虚，女=妇科宫寒；水旺润湿九宫→肾虚、腰疼、耳鸣；图片下半部暗水过多=小时候爱尿床。（仅作身体征象参考，不作寿命死亡判断）",
            "page": "158,159"
          },
          {
            "id": "av_health_dark_messy_mind",
            "text": "图片阴暗又乱、逢流年克自己（如戊戌土克水命）→本人心理心情不好、情绪波动、精神状态易出问题。（仅作情绪征象参考，不作寿命死亡判断；若涉严重精神状况宜温和建议寻求专业帮助）",
            "page": "164"
          },
          {
            "id": "av_health_tree_at_palace",
            "text": "树/植物落在某宫代表该宫六亲：树在震=父亲（震木=权利，绿财在震→父亲有些能力）。绿财之树被白云（金）压克、或本身是黑暗的病态之树→父亲受克制、身体不好；黑树落兑宫（金克木）受克更重。（仅作身体征象参考，不作寿命判断）",
            "page": "123",
            "condition": {
              "palace": "兑"
            }
          },
          {
            "id": "av_health_wealth_father_first",
            "text": "财第一代表父亲、第二代表妻子（人一生先有父亲、长大后才挣钱）：具体是父还是妻，结合乾宫（父）/兑宫（妻）判断。青龙（震）=父亲、白虎（兑）=母亲/女人。震位=父亲亦因震为青龙方。",
            "page": "124",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_health_water_cold_female",
            "text": "女命头像水色过旺、整体偏寒，或官星被寒水包围→体寒、妇科寒凉、月经不调。",
            "page": "176,180"
          },
          {
            "id": "av_health_fire_on_head_liver",
            "text": "头部/脸部火色偏旺、红色偏重或不正→肝火旺、眼睛发红、心血压方面不好。",
            "page": "180,190"
          },
          {
            "id": "av_health_cross_palace",
            "text": "十字架/十字符号落某宫→该宫对应人物有手术、伤灾、病灾的信息；也代表信仰。乾有十字架→对父亲和丈夫身体不好，巽有十字架→对姑姑身体不好、对财不利。",
            "page": "184,185",
            "condition": {
              "object": "手"
            }
          },
          {
            "id": "av_health_white_light_feet",
            "text": "酒杯脚、器物脚或人体下肢部位有白光/白点→腿脚容易受伤；落乾艮等足腿宫位时更明显，以对应宫位流年看应期。",
            "page": "187,188",
            "condition": {
              "object": "白"
            }
          },
          {
            "id": "av_health_dark_spots_older",
            "text": "中老年头像中出现明显暗影、暗点、黑色夹杂或色泽混乱→暗影所在部位就是身体不好的体现；色彩明亮处仍代表干劲。",
            "page": "187,188",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_health_mother_center_kun",
            "text": "中宫/坤宫与印星共同看母亲：中宫有物体、黄色土居中增力→母亲在家当家作主；中宫物体偏右/白虎侧大→母亲强势，父亲在家不当家。",
            "page": "175",
            "condition": {
              "palace": "坤"
            }
          },
          {
            "id": "av_health_white_seal_mother_capable",
            "text": "女命白色为印代表母亲。白色很旺→母亲操心、能干；白色多也代表为娘家操心多。",
            "page": "180,188"
          },
          {
            "id": "av_health_zhen_white_dot_leg",
            "text": "震宫有白点，白点为金，金克木→腿不好。",
            "page": "188",
            "condition": {
              "palace": "震"
            }
          },
          {
            "id": "av_health_qian_kun_clash_parents",
            "text": "鸭鸭后面的脚冲乾，上面的字后面的条条冲坤→乾坤受冲，父母不合、父母离婚。",
            "page": "189",
            "condition": {
              "palaceBroken": "乾坤受冲"
            }
          },
          {
            "id": "av_health_kun_missing_half_mother",
            "text": "女命白色为印代表母亲。白口罩遮下巴、坤位手机缺一半、坤位手也缺一半→坤宫位置有很大问题，母亲身体不好；乾手冲父亲→父亲身体不好。",
            "page": "172",
            "condition": {
              "palace": "坤"
            }
          },
          {
            "id": "av_health_face_neck_abnormal_red",
            "text": "脸上和脖子上的红色不正常，虽会来桃花，但来的桃花有问题；这种红色也是破财、官司口舌的颜色。",
            "page": "191",
            "condition": {
              "object": "脸"
            }
          },
          {
            "id": "av_health_back_glass_empty",
            "text": "背后是玻璃空→靠山空、祖业空；坎宫不好，祖业不好。",
            "page": "191",
            "condition": {
              "palace": "坎"
            }
          },
          {
            "id": "av_health_kun_bag_fall_mother",
            "text": "坎有包下垂，像掉下来似的→母亲有摔伤；坤有瞳孔、坤有线冲→母亲身体不好。乾受冲→父亲身体不好。",
            "page": "211"
          },
          {
            "id": "av_health_sick_color_officer_disaster",
            "text": "图片中黄色枯黄、带暗色暗影，为病态颜色；枯黄暗影、破败物体都是败象、病象、灾象。流年交土运，土病态被引发，容易出病灾、官司。",
            "page": "213,214",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_health_impure_blue_body",
            "text": "天空蓝色不正、病态颜色→自己身体不好；颜色暗而不正，内心不开心。",
            "page": "204"
          },
          {
            "id": "av_health_axe_qian_father",
            "text": "斧头冲乾，斧头太斜、形不好→克父亲，父亲身体不好；宫位受冲，对应流年也会有口舌。",
            "page": "215,216"
          },
          {
            "id": "av_health_dark_deer_mother_father",
            "text": "阴暗头像背景乱、前景不明朗，鹿角带尖冲坤→对母亲身体不好；鹿头为乾又带尖，乾宫又暗→对父亲身体也不利。",
            "page": "224",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_health_dark_dots_child",
            "text": "阴暗颜色中有很多白点，若落子女或女儿信息处→子女身体时常不好、易受惊吓；整体阴暗亦主运气不佳。",
            "page": "224"
          },
          {
            "id": "av_health_water_excess_kidney",
            "text": "水太多、水旺成病→肾虚、肾不好、肾透支；头被水冲、双手抱头、坎宫受冲时更明显。",
            "page": "225,226",
            "condition": {
              "palace": "坎"
            }
          },
          {
            "id": "av_health_head_water_clash_parents",
            "text": "头在坎位受冲，坎先天为坤→母亲身体不好；头又为乾代表父亲，头受冲也要看父亲头部、血液、心脏方面不适。",
            "page": "226"
          },
          {
            "id": "av_health_pose_unstable_ankle",
            "text": "人物坐姿似坐非坐、两脚尖着地不稳→脚踝扭伤、脚下不稳；双脚尖冲坎，亦冲母亲位。",
            "page": "227"
          },
          {
            "id": "av_health_red_bg_liver_sleep",
            "text": "背景红色多→肝火旺、睡眠不好。",
            "page": "227"
          },
          {
            "id": "av_health_can_lower_abdomen_scissor",
            "text": "双手拿易拉罐在小腹位置，又双腿形成剪刀煞→小腹、子宫位置有病象或手术象；若脸带笑容，可兼看良性倾向。",
            "page": "227",
            "condition": {
              "object": "易拉罐"
            }
          },
          {
            "id": "av_health_horizontal_waist",
            "text": "有物体横过腰部→腰不好。",
            "page": "227"
          },
          {
            "id": "av_health_yellow_floor_father",
            "text": "乾宫黄色地砖破碎，乾为父亲，颜色和象皆破→父亲身体不好；黄砖破碎亦为男人破败之象。",
            "page": "230",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_health_center_well_mother_spleen",
            "text": "中宫有类似井的物体，中宫也看母亲→母亲身体不好，脾胃不好。",
            "page": "231"
          },
          {
            "id": "av_health_black_bg_cold_dream",
            "text": "黑色背景太多、寒气重→体寒、宫寒、多梦。",
            "page": "232"
          },
          {
            "id": "av_health_qian_zhen_clash_father_marriage",
            "text": "震受冲、乾受冲→对父亲身体不好，也对婚姻、语言沟通不利。",
            "page": "232"
          },
          {
            "id": "av_health_missing_head_father",
            "text": "先天乾位缺头是突出信息，先天乾代表父亲；若后天乾也有插座、暗影、破损等凶符号，先后天共振，父亲身体信息更重。",
            "page": "233,234",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_health_dark_palace_state",
            "text": "任何宫位有暗影都不好，会影响该宫代表六亲的身体状况和精神状态；阴暗宫位现实对应方位也容易有不好的物品或电器故障。",
            "page": "234",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_health_kun_dark_cold_mother",
            "text": "坤宫暗影、阴暗、寒气重→母亲体寒、关节炎、类风湿等寒湿不适。",
            "page": "234",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_health_withered_tree_palaces",
            "text": "枯干枯黄的树叶花草落任一宫位，都是败落衰败之气；落坤兑乾等宫，按该宫对应六亲和流年看身体、婚姻、财运下滑。",
            "page": "235,236",
            "condition": {
              "object": "枯"
            }
          },
          {
            "id": "av_health_withered_leaf_liver_mind",
            "text": "枯黄叶子是木而枯黄败气→肝不好，精神状态不好；黄色病态叶居中，还要看母亲身体。",
            "page": "245,246",
            "condition": {
              "object": "叶"
            }
          },
          {
            "id": "av_health_leaf_red_father_heart",
            "text": "枯叶左边带淡红、暗红，红色代表父亲时→父亲心脏、血压方面不好。",
            "page": "246",
            "condition": {
              "object": "叶"
            }
          },
          {
            "id": "av_health_yellow_bg_seal_mother",
            "condition": {
              "gender": "male",
              "tenGodStrong": "印"
            },
            "text": "男命黄色背景全是印，印多为母亲信息多→母亲操心辛苦；印旺恋家，但回家也容易心烦。",
            "page": "248"
          },
          {
            "id": "av_health_yellow_wood_foot_clash_kan",
            "text": "左脚在前、脚尖冲坎，坎为母亲娘家位，左为阳→冲母亲娘家男性；也作脚下冲坎之不稳。",
            "page": "257"
          },
          {
            "id": "av_health_flower_fruit_damaged_parents",
            "text": "六亲个数位置的花果、树枝、字数若破损、半露、枯黄下垂，代表对应辈分六亲有损伤、生病或缘分不全。",
            "page": "262,263,264,275,276,277",
            "condition": {
              "object": "破损"
            }
          },
          {
            "id": "av_health_book_leaf_clash_qian_zhen",
            "text": "书尖冲乾、尖叶冲震，乾震同时受冲共振→父亲身体受伤信息重；震也主腰腿，尖叶冲震看父亲腰腿不好。",
            "page": "263,264",
            "condition": {
              "object": "书"
            }
          },
          {
            "id": "av_health_qian_kan_dark_ancestry",
            "text": "乾坎颜色过暗淡、乱、破损，主祖业不好、上代或爷爷辈有折损病伤信息。",
            "page": "266"
          },
          {
            "id": "av_health_sugarcane_dark_red_father",
            "text": "甘蔗杆暗红，红色为财代表父亲时→父亲身体不好，心脏、血压、脑部方面要看。",
            "page": "271",
            "condition": {
              "object": "杆"
            }
          },
          {
            "id": "av_health_water_wood_cold_body",
            "text": "水多、水旺生木，整体寒气重→体寒、类风湿、颈椎和四肢容易寒凉、麻木。",
            "page": "274"
          },
          {
            "id": "av_health_dead_tree_zhen_elder_brother",
            "text": "震宫有一棵大树但为死树，震代表老大位置，男命图中可看哥哥身体信息不好。",
            "page": "277",
            "condition": {
              "palace": "震"
            }
          },
          {
            "id": "av_health_pale_rod_clash_kan_zhong",
            "text": "淡黄色杆冲坎，坎为女性生殖位置，也主子宫和生产宫，容易出现流产等生殖事项；杆冲中宫土，脾胃不好。",
            "page": "279,280",
            "condition": {
              "object": "杆"
            }
          },
          {
            "id": "av_health_flower_center_shadow_stomach",
            "text": "白花中心有暗影，又在图片胸腹中部→胃不好、脾胃不适。",
            "page": "280",
            "condition": {
              "object": "暗影"
            }
          },
          {
            "id": "av_health_small_taiji_finger_direction",
            "text": "震宫手指若三个伸开但有一个方向不同或未伸开，取数时需剔除；同时方向不一也作六亲缘分、状态不齐之象。",
            "page": "282",
            "condition": {
              "palace": "震"
            }
          },
          {
            "id": "av_health_apple_qian_kan_scar",
            "text": "红苹果乾位有伤疤，伤疤在乾坎之间→父亲、爷爷或祖上缘分浅，乾坎祖业不丰。",
            "page": "283"
          },
          {
            "id": "av_health_male_dark_water_kidney",
            "condition": {
              "gender": "male"
            },
            "text": "男命暗色水多，食伤多而阴暗→本人肾虚；绿色在兑又暗淡看父亲身体不好，黄色印暗淡看母亲脾胃弱。",
            "page": "290,291"
          },
          {
            "id": "av_health_left_foot_toe_kan",
            "text": "人物左脚在前、右脚在后，脚尖着地落坎宫→坎年容易扭伤脚，脚下不稳。",
            "page": "291",
            "condition": {
              "palace": "坎"
            }
          },
          {
            "id": "av_health_cartoon_messy_mind",
            "condition": {
              "gender": "male",
              "object": "卡通"
            },
            "text": "卡通人物颜色笔画乱、头发衣纹乱、眼睛迷茫、额头色泽不正→精神状态不好、心乱、想得多，小人也多。",
            "page": "294,295"
          },
          {
            "id": "av_health_kun_wall_corner_head",
            "condition": {
              "ownPhoto": true,
              "palace": "坤"
            },
            "text": "本人头像头部受坤宫墙角冲射，头部不利，偏头痛、头伤、学习压力；头为父亲，坤来冲头也取父母不合。",
            "page": "296,297"
          },
          {
            "id": "av_health_kun_clash_mother_strict",
            "condition": {
              "ownPhoto": true
            },
            "text": "坤位有物体冲头，也等于冲坤；坤为母亲，主母亲辛苦、身体不佳、管自己严，暗气射坤则母亲脾胃不好。",
            "page": "297"
          },
          {
            "id": "av_health_dark_avatar_pressure",
            "condition": {
              "gender": "male",
              "object": "手"
            },
            "text": "头像很阴暗，图片太阴暗本人状态不好，忧郁、有压力；坎有手可取弟弟信息。",
            "page": "306"
          }
        ]
      },
      "property": {
        "label": "房产·田宅·贵人",
        "coreRule": "印（白）代表房屋、房产、汽车、证件、贵人、母亲；看印的面积明暗与所落宫位。印明亮多=房产多、贵人多。",
        "rules": [
          {
            "id": "av_prop_seal_house",
            "text": "白色的房子/云彩=印=房产：印色多而明→房产较多、以印看房产不错。白云=印=贵人，白云多→贵人多。",
            "page": "53",
            "condition": {
              "object": "云"
            }
          },
          {
            "id": "av_prop_house_with_wealth",
            "text": "房子（印）上带红色的财→房产/房子会给自己带来财（以房生财、房产增值）。",
            "page": "53"
          },
          {
            "id": "av_prop_seal_position",
            "text": "印落中宫/兑宫等有两排房子→自己房产多；印受克/暗淡→房产少或不顺。",
            "page": "53",
            "condition": {
              "palace": "兑"
            }
          },
          {
            "id": "av_prop_seal_two_house",
            "text": "印色（红/白，代表房子/母亲/娘家）有两处明显→自己有两处房产；印落乾/坎（祖业/父亲宫）→恋娘家、得祖业之荫。",
            "page": "67"
          },
          {
            "id": "av_prop_seal_full_meaning",
            "text": "印代表母亲、学业/学历、房子、车子、证件、家。印旺→一生多与房子/车子/证件打交道；恋家。",
            "page": "73"
          },
          {
            "id": "av_prop_seal_year_buy",
            "text": "交印运/印星流年（如申金为水命之印年）=买房/买车/办证件之应期；印受克之流年（如丙火克申金印）→买房不能一步到位（交首付/分批付款）。",
            "page": "73"
          },
          {
            "id": "av_prop_seal_strong_personality",
            "text": "印旺（白背景多等）→思想有点固执、恋娘家、内心倔强；若配可爱图画→实际还不成熟。印多而旺（土多为印）→思想多、反复琢磨、较真、钻牛角尖、爱搞学术技术研究；年龄大的中老年人印多→为人比较唠叨。",
            "page": "87,106"
          },
          {
            "id": "av_prop_seal_center",
            "text": "买房买车/房产分析以图中『印』为中心：原图印旺→多搬家、多换住的地方；印旺 + 交印流年（流年天干亦印旺）→买房/买车之应期；九宫里有房/车之物的流年→跟房子车子打交道（这是象）。原图有几片印→有几处房产（过弱过小的面积算不上房产，只代表那间房子的信息）。",
            "page": "121"
          },
          {
            "id": "av_prop_seal_pattern_house",
            "text": "印色（黄）大面积=母亲的信息；黄色中形成明显的斑纹/纹路→自己的房产。巽宫也代表老婆的信息。",
            "page": "125",
            "condition": {
              "palace": "巽"
            }
          },
          {
            "id": "av_prop_house_shape_year",
            "text": "印色（火/红等生我之色）之物、形状像房子/新房结构，且落乾宫之戌位→戌年（如2018戊戌）家里建房/买房之应期（物体形状取象+宫位地支定应期）。",
            "page": "139",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_prop_seal_ke_by_wealth",
            "text": "印（房子）受财克（如水多克火印）→买房时机遇总不好、想买房却没有合适的入手、住的地方多变动（多搬家）；印受财克同时主母亲身体不好。人背后房子多=多搬家之象。",
            "page": "159"
          },
          {
            "id": "av_prop_seal_in_water",
            "text": "印（房子）落在水中/被水冲（黄虎在水中等）→现住的地方不稳、暂时租房、现住风水不好、住后家运不顺。取象买车：黄印物在乾宫（2018土旺年）→买车；虎从离方（离=午=马）来→买了宝马轿车（生肖/卦象取物）。",
            "page": "167",
            "condition": {
              "palace": "乾"
            }
          },
          {
            "id": "av_prop_white_cloud_exam_house",
            "text": "白云/白色印象既可取考试证件，也可取房产、车子、娘家与贵人；白色多而明亮→房产/车辆/证件信息较多，白色分布乱则相关事务多变或操心。",
            "page": "179,188",
            "condition": {
              "object": "云"
            }
          },
          {
            "id": "av_prop_white_vehicle_xiang",
            "text": "白色动物/载体被人物骑乘或承载时，可取白色车辆之象；白色为印，兼看房产、车、证件、娘家与母亲信息。",
            "page": "188"
          },
          {
            "id": "av_prop_white_ring_dui",
            "text": "兑宫有白色戒指，白色是印→2017 年买房买车。",
            "page": "184",
            "condition": {
              "object": "戒指"
            }
          },
          {
            "id": "av_prop_white_many_house",
            "text": "白色多→房产多；白色分布比较乱，逢庚辛印年可见搬新家。",
            "page": "188,189"
          },
          {
            "id": "av_prop_red_road_second_house",
            "text": "红色路为印，也代表房子；红色路暗淡，买房也是二手房。",
            "page": "202"
          },
          {
            "id": "av_prop_white_three_palaces_house",
            "text": "白色衣服照乾坎艮，白色印代表房子，乾坎艮三个宫位对应流年都会说房子车的事情；谈恋爱都会谈到房子上。",
            "page": "210",
            "condition": {
              "object": "衣服"
            }
          },
          {
            "id": "av_prop_red_lips_house",
            "text": "本人照片太极点土，红色是印；脸带红、嘴唇红→自己有好房子。",
            "page": "212"
          },
          {
            "id": "av_prop_home_fengshui_avatar",
            "text": "头像可论住宅周围风水物体：图片八卦方位有什么物体现实中家里或家附近对应方位常有什么物体。",
            "page": "240,241,242"
          },
          {
            "id": "av_prop_dark_palace_electric",
            "text": "什么宫位暗，现实对应方向的电器、灯泡容易坏，也易有阴暗物、不好的场所或医院等象。",
            "page": "241,242"
          },
          {
            "id": "av_prop_li_kun_house_move",
            "text": "离坤有房子、高物，或南方/西南方房屋象明显，逢巳午未等对应流年，可看搬家、买房或家宅变动。",
            "page": "241,242",
            "condition": {
              "object": "房屋"
            }
          },
          {
            "id": "av_prop_leaf_ground_bad_house",
            "text": "枯黄叶子居中，四周地面破损掉皮→家里的房子风水不好，家人容易生病，财气不好。",
            "page": "245,246"
          },
          {
            "id": "av_prop_robot_white_seal_support",
            "condition": {
              "gender": "female",
              "object": "机器人"
            },
            "text": "机器人背后白色印直接生身，印生身为贵人、单位、靠山，也可作房产证件类扶助。",
            "page": "259"
          },
          {
            "id": "av_prop_white_print_three_houses",
            "condition": {
              "gender": "female",
              "tenGod": "印"
            },
            "text": "女命水太极，白色金为印、房产；明亮白印可取新房，暗淡印可取老房或二手房，白印突出可见多套房产。",
            "page": "276"
          },
          {
            "id": "av_prop_kun_yellow_study_certificate",
            "condition": {
              "gender": "male",
              "tenGod": "印",
              "palace": "坤"
            },
            "text": "坤宫黄色画为印，印代表学习、证件、考试；坤宫流年印旺或火生土时，可见考证、办证、学习、临时工作等事。",
            "page": "299,300"
          },
          {
            "id": "av_prop_logo_sign_same_method",
            "text": "LOGO、名片、店面招牌和头像同法：按九宫、图案、符号、缺损、冲克、杂乱断流年旺衰和气场。",
            "page": "313,314,315,316"
          }
        ]
      },
      "children": {
        "label": "子息·生育·头胎男女",
        "coreRule": "艮宫=子息宫（子女/男丁）；女命子女兼看食伤（我生者）、男命看官杀。子息宫受冲/带煞/色克→求子难、不孕、子女缘薄。头胎男女以青龙（阳）白虎（阴）高矮强弱+图片明暗断（研究阴阳原理，贵在变通、卦象数互转）。",
        "rules": [
          {
            "id": "av_child_gen_palace",
            "text": "艮宫为子息宫。艮宫被路冲/物体冲/带煞→要男丁有点难、婚后几年不怀孕、子女缘薄。",
            "page": "53",
            "condition": {
              "palace": "艮"
            }
          },
          {
            "id": "av_child_male_officer",
            "condition": {
              "gender": "female"
            },
            "text": "女命子女兼看食伤（食伤=自己所生），男命看官杀为子；对应色明亮有位=子女缘好、聪明，暗淡受克=子女少或操心。子女色面积大→为子女操心多。",
            "page": "23,53,57"
          },
          {
            "id": "av_child_first_dragon_tiger",
            "text": "头胎男女：青龙（左·阳）方高而有气→头胎生儿子；青龙方低、白虎（右·阴）方高→头胎生女儿。",
            "page": "57"
          },
          {
            "id": "av_child_first_dark_female",
            "text": "头胎男女：图片整体阴暗→头胎生女儿（即使青龙高白虎低，图阴暗仍主女儿，阴压过阳）。",
            "page": "57"
          },
          {
            "id": "av_child_first_palace_thrust",
            "text": "头胎男女：艮宫（男丁宫）有物体冲→头胎生女儿；震宫受冲→头胎生女儿。",
            "page": "57",
            "condition": {
              "palace": "艮"
            }
          },
          {
            "id": "av_child_seal_food_burden",
            "condition": {
              "gender": "female"
            },
            "text": "女命食伤=子女：食伤色（如土命之白金）压在肩膀（艮）上→因子女而有压力/负担。",
            "page": "56"
          },
          {
            "id": "av_child_first_count",
            "text": "头胎男女（特殊图）：图中物体/字为单数（奇数=阳，同时震宫亮/阳宫亮）→头胎生男孩；双数（偶数=阴）→头胎生女孩。此法主用青龙白虎+阴阳强弱，次看八卦九宫强弱。",
            "page": "58,59",
            "condition": {
              "palace": "震"
            }
          },
          {
            "id": "av_child_dark_weak_son",
            "text": "头胎男女：图片阴暗→头胎主女孩；若阴暗图仍生男孩→男孩体弱或不在身边。",
            "page": "59"
          },
          {
            "id": "av_child_conceive_year",
            "text": "怀孕应期：交子女运的流年/流月（女命食伤运旺）=怀孕信息；谈恋爱/同居逢子女流月运旺易怀孕。",
            "page": "58"
          },
          {
            "id": "av_child_first_yang_palace",
            "text": "头胎断法层次：先看青龙白虎强弱；青龙白虎不明显→看阴阳明暗；再看八卦九宫阳宫旺还是阴宫旺（阳宫=乾坎艮震，坎为阳宫）。阳宫独亮/阳气旺→头胎男孩（如黄球坐坎宫独亮、月牙在坎亮→生儿子）；阴宫旺→头胎女孩。",
            "page": "60,61",
            "condition": {
              "object": "球"
            }
          },
          {
            "id": "av_child_gen_production_palace",
            "text": "艮宫=生儿子的『生产宫』（阳气所在/开始之地），不能破损。艮宫破损/路冲→伤男丁：怀男孩易流产、不好成胎气，即使生男孩也身体虚弱、幼时易磕碰。艮宫破（男女头像通用）→易出现流产（书例：艮震坎皆破→连生三女、流产两次）。",
            "page": "61",
            "condition": {
              "palace": "艮"
            }
          },
          {
            "id": "av_child_dui_high_female",
            "text": "兑宫过高（白虎/阴旺）→头胎多半生女儿。",
            "page": "64",
            "condition": {
              "palace": "兑"
            }
          },
          {
            "id": "av_child_wedding_veil",
            "text": "婚纱/白色（子女之色）罩盖在两人头上→婚前后怀孕的信息很强烈。震位白色亮（食伤=子女）→头胎生儿子；但震=木，白（金）在震=金克木→震（腿/父亲/丈夫）受克，丈夫或父亲腿不好。",
            "page": "133"
          },
          {
            "id": "av_child_food_officer_premarital",
            "text": "绿食伤（子女）与黄官（婚姻）交杂混合在一起→未婚先育（先怀孕后结婚）；绿克黄官→早恋不顺。",
            "page": "136"
          },
          {
            "id": "av_child_flower_center_female",
            "text": "红花独居中宫（花=取象）→头胎生女儿。",
            "page": "146"
          },
          {
            "id": "av_child_bright_dark_water_gender",
            "text": "以食伤（子女星）之明暗分子女：明亮的水/食伤色=儿子，暗淡的水/食伤色=女儿。很暗、暗淡的食伤色（暗水）=偷生/私生的子女，或有隐私之子女信息。交子女运（食伤流年）=生育/为子女操心之应期。",
            "page": "160,161"
          },
          {
            "id": "av_child_tiger_kan_yang_son",
            "text": "阳性生肖物（虎=寅=艮卦）落坎宫（阳宫）且亮、周围食伤色（水=子女）多→头胎生子、奉子成婚（未婚先孕后结婚）；交食伤旺之流年（如2019水旺）生子。",
            "page": "167",
            "condition": {
              "palace": "坎"
            }
          },
          {
            "id": "av_child_miscarriage_signs",
            "text": "流产信息：子女色（女命食伤=绿）到坎宫（子年）=怀孕信息，但绿枯黄→有流产之象；逢刑之年（子卯刑，卯为震）也是流产信息；艮宫受冲之年（如比肩水冲艮）亦主流产/子女开支大。",
            "page": "70,71",
            "condition": {
              "palace": "坎"
            }
          },
          {
            "id": "av_child_missing_food_star",
            "condition": {
              "gender": "female",
              "tenGodWeak": "食伤",
              "palace": "艮"
            },
            "text": "女命缺绿色/食伤色弱，或食伤色杂、枯黄、被转化→子女信息弱，要孩子晚，交子女流年时怀孕信息才明显；艮宫同时暗、破、受冲则更不利怀孕。",
            "page": "172,178,180,182,183"
          },
          {
            "id": "av_child_weak_bigger_zodiac",
            "text": "子女信息弱，要孩子会晚，交子女流年比较旺容易怀孕；子女信息弱需要要属相大的孩子成功率高。",
            "page": "181"
          },
          {
            "id": "av_child_gen_rail_clash",
            "text": "栏杆、长条、腿脚、嘴等物体冲艮宫（子息宫/生产宫）→不容易怀孕、容易流产，也冲腰腹；艮宫怕冲、怕破、怕暗。",
            "page": "182,183,189,190",
            "condition": {
              "object": "杆"
            }
          },
          {
            "id": "av_child_kan_yellow_fetus_xiang",
            "text": "中宫黄色月牙/圆腹之象对应坎宫或阳宫→有怀孕之象；坎是阳宫、男孩之象。",
            "page": "179",
            "condition": {
              "palace": "坎"
            }
          },
          {
            "id": "av_child_zhen_light_three_yang",
            "text": "震宫有亮光、三横等阳性符号，且青龙位高→生儿子的信息；震宫破损、白点、被金克→因为儿子操心、腿脚不好。",
            "page": "183,188",
            "condition": {
              "palace": "震"
            }
          },
          {
            "id": "av_child_self_photo_food_year_gen_clash",
            "condition": {
              "ownPhoto": true,
              "palace": "艮"
            },
            "text": "本人照片太极点为土，金为食伤子女；逢食伤流年又见艮宫受冲/带白点/子女星弱→怀孕容易流产。",
            "page": "190"
          },
          {
            "id": "av_child_zhen_object_son",
            "text": "震有物体→头胎生儿子。",
            "page": "191"
          },
          {
            "id": "av_child_two_dragons_female",
            "text": "左右两个龙成双数，双数为阴→头胎生女儿。",
            "page": "195"
          },
          {
            "id": "av_child_white_rail_pay",
            "condition": {
              "ownPhoto": true,
              "object": "杆"
            },
            "text": "本人靠在白色栏杆上，白色栏杆为子女；身上黄色比肩贴生白色子女→为子女付出很多。艮宫受冲，生的男孩容易不听话。",
            "page": "197"
          },
          {
            "id": "av_child_kan_reproduction",
            "text": "坎宫也代表女性的生殖位置；图片像人站在图上，下方也可看腿和生殖位置。",
            "page": "200",
            "condition": {
              "palace": "坎"
            }
          },
          {
            "id": "av_child_zhen_gen_clash_gender",
            "text": "震艮受冲→头胎生女儿；坎有物体有儿子，二胎生儿子。",
            "page": "211"
          },
          {
            "id": "av_child_gen_white_flower_pregnancy",
            "condition": {
              "ownPhoto": true,
              "palace": "艮"
            },
            "text": "本人照片太极点土，辛为食伤子女星；艮宫有白色花形，丑年在艮宫，艮宫白色食伤代表 2021 辛丑年想怀孕。",
            "page": "211"
          },
          {
            "id": "av_child_dark_first_girl",
            "text": "头像整体阴暗，阴气重；头胎男女可偏取女儿。白虎位高也主妻子、女性娘家强。",
            "page": "224"
          },
          {
            "id": "av_child_yin_palaces_high_girl",
            "text": "兑离坤高而满，阴位强→头胎生女儿。",
            "page": "231"
          },
          {
            "id": "av_child_li_high_two_horns_girl",
            "text": "离位高而强，头上两个角成双数→头胎生女儿；坎有手有物体且不空，可看二胎儿子。",
            "page": "268",
            "condition": {
              "object": "手"
            }
          },
          {
            "id": "av_child_horns_hands_siblings",
            "text": "头上两个角可取姐妹二人，下边两只手可取弟弟两个；断本人兄弟姊妹数可结合震位、中宫、头角、手等明显数象。",
            "page": "268,269"
          },
          {
            "id": "av_child_sugarcane_green_many",
            "condition": {
              "gender": "female",
              "tenGodStrong": "食伤"
            },
            "text": "甘蔗上绿色叶代表子女，绿叶在外边代表子女在外地上学；绿色很多，子女多的信息强。",
            "page": "270,271"
          },
          {
            "id": "av_child_sugarcane_mixed_children",
            "text": "甘蔗图中子女信息多而乱，二婚组合中自己的孩子与对方带来的孩子容易混在一起，要细分取数。",
            "page": "271,272"
          },
          {
            "id": "av_child_water_wood_son",
            "condition": {
              "gender": "female",
              "tenGodStrong": "食伤",
              "palace": "震"
            },
            "text": "水旺生木，震宫有木在本位得位→有儿子信息；但水多寒气、艮宫树枝受冲，则不利怀胎，子女数会受影响。",
            "page": "274"
          },
          {
            "id": "av_child_pale_rod_kan_miscarriage",
            "text": "淡黄色杆冲坎，坎代表女性生殖位置和生产宫，坎受冲可出现流产信息。",
            "page": "279",
            "condition": {
              "object": "杆"
            }
          },
          {
            "id": "av_child_cup_zhen_high_first_girl",
            "condition": {
              "gender": "male"
            },
            "text": "男性杯子图绿色多，妻子有个性；离高有势，兑离坤女卦能量强，头胎生女儿。",
            "page": "285"
          },
          {
            "id": "av_child_dark_male_younger_brother",
            "condition": {
              "gender": "male",
              "object": "手"
            },
            "text": "坎有手，坎为弟弟；男命阴暗头像中坎手明显，可取本人下面有一个弟弟。",
            "page": "306"
          }
        ]
      }
    }
  },
  "methodology": {
    "module": "avatar-methodology",
    "version": 1,
    "source": {
      "book": "边永涛2024微信头像铁口断（317页）",
      "pagesCovered": "11-317",
      "note": "断法总框架、太极点口诀、太极点五行→十神推导、十神含义详解、十神旺弱性格、四象青龙白虎、颜色明暗吉凶、三关取数、形象数互转、头像格局、LOGO/名片/招牌同法。原文口径整理。"
    },
    "analysisFramework": {
      "note": "分析头像四大断法，先用太极点定五行十神，再套九宫八卦与象。",
      "methods": [
        {
          "order": 1,
          "id": "taiji_tengod",
          "name": "太极点十神断法",
          "desc": "由太极点五行出发，按颜色五行生克定十神，再看颜色面积大小定十神旺衰。"
        },
        {
          "order": 2,
          "id": "jiugong_bagua",
          "name": "九宫八卦断法",
          "desc": "把十神/象套入九宫八卦方位，断方位吉凶与六亲落点。"
        },
        {
          "order": 3,
          "id": "sixiang",
          "name": "四象断法",
          "desc": "左青龙右白虎、前朱雀后玄武，断性格与夫妻男女强弱。"
        },
        {
          "order": 4,
          "id": "quxiang",
          "name": "取象断法",
          "desc": "单独物体/场景取象断事（objectRules）。"
        }
      ],
      "readingOrder": [
        "第一 十神套九宫",
        "第二 十神套象断事",
        "第三 单独象套九宫断事"
      ],
      "fourMethodsOrder": [
        "第一 太极点十神断法",
        "第二 九宫八卦断法",
        "第三 四象断法",
        "第四 取象断法"
      ],
      "quxiangCategories": {
        "note": "任何头像都会用到取象。取象分三类：",
        "siXiangQuxiang": "四象取象——据青龙/白虎/玄武/朱雀四象强弱断，须注意四象颜色明暗（明暗直接影响四象状态）。",
        "baguaQuxiang": "八卦九宫取象——据八卦九宫卦的含义与形态取卦意（卦+象结合推断），取象组合好则提取信息丰富出神。",
        "zhiduanQuxiang": "直观/直觉取象（直断法）——据图中物体、物品、人物神态、表情、动作直接取象。"
      },
      "shengkeVsXiang": "头像分两大断法：①五行太极点八卦九宫『生克断法』；②『取象断法』。有时生克大于象，有时象大于生克。比喻：五行八卦=砖瓦，大象=框架。图片是一面镜子、也是照妖镜，象是自己内在信息——图中有什么象，就来什么事（相法、风水同样重象，皆为磁场共振）。",
      "coreFormula": {
        "note": "头像断事核心公式：八卦九宫=砖瓦，取象=框架，五行太极点=灵魂——以此断六亲吉凶、挂流年。任何单一方法都不万能，任何图片要用两种方法结合才达最佳；方法在『三种之内』最佳，方法太多、使用条件太多则易偏差。",
        "levels": "任何预测术：一般水平取用神，中等水平取技法，高等水平取心法。动则应、不动不占、一占必验。",
        "flexibleReading": "断事关键先抓框架、再关注细节。一个象代表一件事的信息过程，也可代表多件事的信息——一个象=一个卦、或不止一个卦。对方突然问事，可把头像当作临时盘推断当下事情成败（象明显时甚至能断当下对方吃什么饭、用什么餐）——即把图画活看。头像断事可大可小、可远可近。",
        "page": "155"
      },
      "combineAndScope": {
        "note": "太极点与取象须配合：单独太极点分析偏平面、单取象又单一，二者配合九宫八卦取象才能把头像变成立体的『时空图』、提取所有信息。以卦化象、以象化卦、以卦化数、以象化数——图片即是卦，卦也是头像。",
        "applicability": "适用范围很广：微信头像、QQ头像、名片、生活照、结婚照、老照片，甚至朋友随手拍的一盘菜，皆可用头像方法分析对方信息。天元一气之头像（纯白/纯蓝/纯黑）信息单一，须结合对方背景图来断。切入点是关键。",
        "imageQuality": "头像画法/材质影响信息质量：油画、水粉的笔纹太粗糙，图片太乱→信息也乱、效果差；工笔国画平整度好些；电脑软件设计/制作的图片清晰平整、效果最好。为人设计头像宜用电脑软件。『头像中有什么，生活中就有什么。』",
        "multiPersonReading": "婚纱照/合影/老照片/家里挂的任何照片图片皆可用头像法分析（活断头像法）。一家人/两人合影：可用女性太极点断图中女人信息，也可转换用男性太极点断图中男主人公信息——两人都在图中可同时断两个人的信息。",
        "page": "116,117,129"
      },
      "principle": "头像信息是立体预测模式，含奇门、六壬、太乙原理；太极点基础上套八卦九宫。头像=时空风水/定向风水。四种断法（太极点/九宫八卦/四象/取象）结合断一个头像才完美、断六亲吉凶才到位，最多再套梅花；风水的过路阴阳不可硬套、需转化。预测的根本是把万物简化归类为阴阳两字——能分出阴阳，断六亲吉凶自然就通。",
      "quxiangUsageRule": "取象使用条件：头像中有什么象，生活中就有什么样对应的事情；有时『象大于生克』（象明显时优先取象断）。必须象足够明显时取象才能应验。分析头像先看大局、抓突出信息，再细究局部。",
      "imageTypes": {
        "note": "图片五大种：人物、风景、物品、单色、动物。两大类：①有色彩的头像——四种断法（太极点十神/九宫八卦/四象/取象）任意搭配穿插；②黑白图片——适合用『八卦九宫断法』（又称八卦九宫铁口断）。熟练八卦类象后，抛开太极点也能很好地断图片。",
        "page": "62"
      },
      "mirrorAndDesign": {
        "note": "头像=自己的一面镜子，是『以颜色图画为中心的卦』。本人照片做头像为吉的条件：本人身上颜色得所占宫位、或与宫位颜色相生（太极点土受所在宫位颜色相生为吉）。学会分析后可反向为人设计头像/QQ头像/名片LoGo——能设计出什么头像，就会有什么样的磁场共振（设计更需符合阴阳原理）。",
        "orientationXiang": "大象朝向取象：物体『坐某宫向某宫』（如冲锋号坐乾向巽）=朝向之象，结合起止两宫含义断。梅花取象=卦象互换；有图像结构的图片可从结构角度分析（需八卦含义与取象基础），取象不熟练时可用太极点直接套图片颜色定六亲属性断事。",
        "personResemblance": "头像中所用人物的相貌/神态，往往与本人长得有点像（人物即自己的镜像）。",
        "expressionAction": "把任何图片当作『立体图案』来理解更深刻。人物的表情、动作、形态 + 颜色的组合→反映当下情况与对应流年（表情很关键，反映一个人当下或对应流年的状态，甚至反映今天吃什么饭）；表情/形态的颜色再结合十神含义分析，信息更丰富。",
        "yinYangBalanceReading": "阴阳平衡断感情：人物为阴卦之象（如小女孩=兑阴卦）又背在阴位（兑）→组合成纯阴、纯阴则阳弱→感情运不好。断事须重阴阳平衡，纯阴纯阳皆偏。注意细节：很小的点线也不忽略（如面相小纹），细节决定事情关键点的变化。",
        "page": "80,81,90,91"
      },
      "page": "18-19,46,47,62"
    },
    "coreOriginVsYear": {
      "note": "头像原局与流年的关系（核心原则）：头像原局信息的定位是最关键的事，流年只是在时间上表述原局已有的信息。原局某事好，流年到位则应吉；原局某事不好（如原局感情不好），就算流年感情运来，感情姻缘也容易有坎。故先把原局财官印/六亲旺衰定准，再切入流年。",
      "readingOrder": "分析图片先看大象/大局，次分析细节，同时兼看颜色五行太极点。",
      "flowYearRule": "先把原图总体信息分析好，再结合原图配合流年断流年的事情。原图信息是一个人一生的总信息；图片中旺的信息，往往在天干或地支出现时应事；图片原局中信息弱，想在流年出现吉事，要等流年天干或地支旺一点的流年；原局中某一信息严重受克，流年天干地支出现弱的流年应凶。",
      "palaceFlowResonance": "九宫流年和太极点流年是共振合力。九宫包含地支流年，同时结合九宫对应地支上的天干分析更丰富；流月方法与流年方法同论。",
      "page": "92,191,192,201"
    },
    "xiangGuaCombined": {
      "note": "头像用太极点方法 + 九宫八卦铁口断 + 取象合断才完整。太极点定十神，九宫看方位宫位，象看图片里具体物体、形态和组合。",
      "rules": [
        "有十神取十神，没有十神取象，没有象找十神流年。",
        "简单头像颜色少时，越要抓突出象；象卦合断，信息才丰富。",
        "分析每个宫位，要抓该宫突出符号和十神颜色，同时结合太极点定位出的流年天干地支十神断吉凶事情。",
        "当对方突然问话时，可以用对方当下头像作为临时盘分析当下流年。",
        "看象在什么宫位，就是对应的流年；路、姿势、表情、物体形状都要看所在宫位。",
        "任何颜色和象都不是单一的事和人物，先取突出的人和事，再取次要信息。",
        "一个案例思路通了，其他案例可一通百通；单独重象提取信息不够时，必须把象套九宫，并与太极点十神结合。"
      ],
      "page": "173,174,179,201,203,221,226,233"
    },
    "colorPalaceInteraction": {
      "note": "色宫生克是简单直观的一种断法。每一张头像色宫相生为吉，色宫相克不吉；十神颜色入宫时，既看十神旺弱，也看该色与所在宫位的生克。",
      "rules": [
        "色宫相生，用九宫代表的人物和事项来断事；财官印等十神受宫位所生，好比树得水土所养。",
        "十神颜色弱时，不宜进入克自己的宫位；用神严重受宫克，则该十神所代表的人和事减力。",
        "色旺而克宫，会让该宫位代表的人物和事情变弱。",
        "十神落在自己所克的宫位，且颜色不明亮，则力量有所减弱。",
        "任何宫位有物体，都怕破损、败气、暗影、枯黄；色不好而象也不好，凶象会加重。"
      ],
      "page": "233,235,247"
    },
    "imageAsHomeFengshui": {
      "note": "头像也可看作家宅风水图：一张图片的八卦方位有什么物体，现实中家里或家附近对应方位常有类似物体。",
      "rules": [
        "经常换头像，家里的家具摆设容易移动，情绪和计划也易变化；头像里的财官印频繁变动，代表财官印能量在动。",
        "东方/震见树，现实东边墙里墙外有树；兑/西边房子略高，现实西邻有高房或高物。",
        "巽离坤见花草、家具、书本、桥、高架、高压线等象，现实东南、南方、西南对应方位可见相类物。",
        "宫位阴暗，现实对应方向容易有阴物、不好的场所，或电器、灯泡容易坏。"
      ],
      "page": "240,241,242"
    },
    "sanGuanCountMethod": {
      "note": "头像断三关：断本人、父亲、母亲、兄弟姊妹个数等，重在给六亲定位，然后取定位宫位的数、形、象。流年断事则重原图信息强弱与流年天干地支强弱对比，同时参考宫位。",
      "siblingRule": "看本人兄弟姊妹多少，先看震宫和中宫，取震宫或中宫里的数、形、象；若震宫文字太多无法取数，则看中宫标志数量。",
      "fatherSiblingRule": "断父亲兄弟姊妹个数，看图片上半部分、后天震宫、后天乾宫和先天乾的位置之数与形；图片上边和左边也常为父亲辈个数位置。",
      "motherSiblingRule": "断母亲兄弟姊妹个数，图片下半部代表母亲位置，右边也代表母亲位置；正常先看图片下边，再参考先天坤位、后天坤位和中宫出现的数字。",
      "scopeRule": "三关先看大局划分，再看宫位细分；左阳右阴、上阳下阴。物体稍偏出宫位不必纠结，以信息明显处为主。",
      "damageRule": "代表六亲个数的位置或宫位出现破损、残缺、半个字、虫咬、死树等，表示该辈分六亲有折损、病伤、残缺或缘分不全的信息；半个字、小半物可作折损数看。",
      "example": "震宫字太多无法取数时，中宫有三个标志，可断本人兄弟姊妹三人。",
      "page": "249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277"
    },
    "shapeNumberFlexibility": {
      "note": "形、象、数互转：图片结构抽象时，从形态象上取数。图中有象取象，有形取形，无象无形再取数；先看大结构，再找关键宫位、关键图形、关键数字。",
      "rules": [
        "一张图片只有一个物体时，可把这个物体自身划分左右、上下，再套左父右母、上父下母。",
        "主题物比背景小很多时，可以把太极点缩小套在主题物上，用小九宫分析六亲个数和流年。",
        "图形复杂、地砖很多、纹路很多时，先勾出大框架；有大结构取大结构，无大结构取小结构和图中象数形。",
        "物体有上有下或有左右，都可用小太极方法分析；一个四方口可取四，一个窗户形若成四方，也可由形转数。"
      ],
      "page": "281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,301,302,303"
    },
    "imageLevelAndDesign": {
      "note": "头像图片格局：格局就是颜色组合、九宫八卦五行颜色相生与主题象层次。学习图片格局，有助于判断头像级别与设计头像。",
      "rules": [
        "头像格局高：颜色搭配到位，五行相生、五行流通，色宫相生，主题象奔放有气势，图片清晰。",
        "头像格局低：背景色和主题物模糊不清、结构杂乱、浑浊，颜色互相相克，宫位受冲或象不佳；头像浑浊，自己也发挥不了作用。",
        "官印在一起相生相合，工作才给力；只见官印但组合不好、搭配不到位，工作层次和稳定度会打折。",
        "用八字用神定制图片时，也不能脱离头像自身太极点路线；可在图片独立体系中补八字所需五行，但仍须五行流通、象吉、色宫相生。"
      ],
      "page": "309,310,311,312,313"
    },
    "logoAndSignboardMethod": {
      "note": "LOGO、名片、店面招牌与头像分析思路相同：都是图案、符号与九宫八卦的组合。套九宫格分析，取象断，看各宫图案多少、缺失、受冲、杂乱与形态吉凶。",
      "rules": [
        "LOGO 某宫图案缺少，该宫气场变弱，对应流年变弱。",
        "某宫图案过乱、交叉、像刀剑或不好的象，该宫对应流年不佳。",
        "每一横每一竖都要看是否冲某宫；宫位受冲，对应流年容易出不顺。",
        "字体潦草、杂乱落某宫，说明该宫对应流年事情多、乱象多。",
        "LOGO 可以用常规九宫，也可以根据图形走势用倒九宫或小九宫，关键是抓突出信息和切入点。"
      ],
      "page": "313,314,315,316,317"
    },
    "missingTenGodRule": {
      "note": "不上图的颜色代表该十神信息弱。",
      "rules": [
        "财信息弱→财少，外地财会旺。",
        "官信息弱→工作事业不稳，外地工作创业比较好。",
        "子女信息弱→要孩子晚，交子女流年旺时容易怀孕。",
        "父母颜色不上图→看乾宫和坤宫是否良好；乾坤好，父母仍有能力。"
      ],
      "outsideDefinition": "外地以县市为单位：离开出生本县或本市，即离开出生地。",
      "page": "181"
    },
    "taijiFormula": {
      "note": "太极点定法口诀（男金女水、本人照片土）。",
      "verses": [
        "男庚女癸是真宗",
        "乾坤阴阳要搞清",
        "不知阴阳路不通"
      ],
      "rules": [
        {
          "condition": {
            "gender": "male",
            "ownPhoto": false
          },
          "element": "金",
          "elementStem": "庚",
          "text": "男人用的图片，无论图中有没有金，太极点五行是金（庚金阳刚代表男人）。"
        },
        {
          "condition": {
            "gender": "female",
            "ownPhoto": false
          },
          "element": "水",
          "elementStem": "癸",
          "text": "女人用的图片，无论图中有没有水，太极点五行是水（癸水阴柔代表女人）。"
        },
        {
          "condition": {
            "ownPhoto": true
          },
          "element": "土",
          "text": "无论男女，用自己照片/画像做头像，太极点五行是土（人为万物之主居中宫）。"
        },
        {
          "condition": {
            "multiPerson": true,
            "selfInPhoto": true
          },
          "element": "土",
          "text": "多人合影，只要本人在照片之中，就以土为太极点来论。"
        },
        {
          "condition": {
            "multiPerson": true,
            "selfInPhoto": false
          },
          "element": "byGender",
          "text": "本人没在图片之中，就以图片男金女水来论。"
        },
        {
          "condition": {
            "abstractSelfPortrait": true
          },
          "element": "byGender",
          "text": "简单白线条自画像比较抽象的，以男金女水定太极点。"
        }
      ],
      "page": "5,12,19"
    },
    "tenGodDerivation": {
      "note": "本地分析核心算法：以太极点五行为『我』，图片各区域颜色先转五行（见 avatar-core.colorElements），再按五行生克关系定十神。",
      "relations": [
        {
          "relation": "同我",
          "tenGod": "比劫",
          "desc": "与太极点同五行的颜色 = 比劫（比肩比劫）。"
        },
        {
          "relation": "生我",
          "tenGod": "印",
          "desc": "生太极点五行的颜色 = 印（扶我者为印）。"
        },
        {
          "relation": "克我",
          "tenGod": "官杀",
          "desc": "克太极点五行的颜色 = 官杀（抑我者为官）。"
        },
        {
          "relation": "我生",
          "tenGod": "食伤",
          "desc": "太极点五行所生的颜色 = 食伤（泄我者为食伤）。"
        },
        {
          "relation": "我克",
          "tenGod": "财",
          "desc": "太极点五行所克的颜色 = 财（我克者是财）。"
        }
      ],
      "exampleWaterSelf": {
        "taijiElement": "水",
        "map": {
          "黑": "比劫(同我)",
          "白": "印(金生水)",
          "黄": "官杀(土克水)",
          "绿": "食伤(水生木)",
          "红": "财(水克火)"
        }
      },
      "strength": "十神旺衰看该颜色在图片中的面积大小；面积大=旺，面积小/模糊/暗淡=弱。八字看五行旺衰，头像看太极点颜色多少。",
      "colorMultiMeaning": {
        "note": "同一颜色多义——必先由太极点定其为哪个十神，再定吉凶。以红色为例：红作财=钱财（明红=进财、暗红=耗财/破财）；红作印=母亲/文书/房子（酒红重色带脸=母亲身体或印之人物物体不好）；红作官杀（男命）=工作/异性桃花（官杀色做桃花→带来烦恼与压力）；红亦可为血光（像血的血红）或桃花（脸红/花红）、为火主文章/心脏。明色=吉/进，暗色=凶/退。",
        "page": "144,145"
      },
      "page": "15-16,18"
    },
    "tenGodMeaningsDetail": {
      "note": "十神含义详解（断性格、财运、婚姻、事业、父母健康房产的依据）。",
      "比劫": {
        "color": "黑",
        "meaning": "与社会人事相比附：兄弟、姐妹、朋友、同学、同事、战友、同伙、合伙人、同辈等。",
        "page": "15-16"
      },
      "食伤": {
        "color": "绿/青",
        "meaning": "自己出生或展现出来的东西：汗水、眼泪、口才、歌声、表情、思想、文采、艺术等。六亲代表晚辈、学生、下属。",
        "page": "16"
      },
      "财": {
        "color": "红",
        "meaning": "自己能控制的财物、可动用的关系、实质物质：金钱、薪水、大众财务、意外收入、公家财产等。六亲代表男性的父亲；（男命亦代表妻子、女朋友、桃花）。",
        "page": "16"
      },
      "官杀": {
        "color": "黄",
        "meaning": "约束和管教的力量：法律、纪律、长辈、上司、政府、学制、职业、目标、计划等，合理规范、管理法则、国家公共机关制度。六亲代表长官、上司、师长；代表丈夫（女命）。",
        "page": "16"
      },
      "印": {
        "color": "白",
        "meaning": "权力、地位、学业、学术、事业、名誉、福寿、房屋、文章、文件、长辈父母、房产等。性质：仁慈、敦厚、聪明、稳重、踏实。六亲代表母亲、贵人。",
        "page": "16"
      }
    },
    "tenGodPersonality": {
      "note": "太极点十神旺弱断性格：看图片中何种十神颜色面积多，性格即偏向该十神。",
      "比劫": {
        "wang": "有脾气、讲义气，对朋友大手大脚，五湖四海爱交朋友，好事坏事都会受朋友影响。",
        "weak": "朋友或同学帮助力不够，对朋友不够大方。"
      },
      "食伤": {
        "wang": "喜欢自己、我行我素、喜幻想，喜做服务/自由行业，喜创新，有时小孩脾气，人缘较好；女性头像食伤旺不受男人管制、叛逆、喜幻想、预感能力强。",
        "excess_dark": "食伤暗而过旺：喜偷税漏税、偏财行业。",
        "gender_male": "男人食伤旺招异性缘。",
        "gender_female": "女人食伤过旺：婚姻二婚三婚、感情不顺、姻缘坎坷（食伤过旺克官=男人受克）。"
      },
      "官杀": {
        "wang": "官代表权威，过旺代表辛苦和灾难；有个性、爱官人、熬夜、易冲动；官过旺引起官司口舌。",
        "balance": "官旺面积平衡：为人大度、有能力、管理能力强。",
        "weak": "官过弱：管理能力不到。"
      },
      "财": {
        "wang": "一生比较爱财、喜欢跟钱财打交道、比较讲理。",
        "weak": "挣钱思想不强、老是缺钱、财来财去。"
      },
      "印": {
        "wang": "脑子想的事情比较多、性格有时固执执着、恋家；印旺而平衡有贵人帮助、代表贵人。",
        "weak": "贵人不给力或偶尔帮自己。"
      }
    },
    "siXiang": {
      "note": "四象断性格：左青龙右白虎、前朱雀后玄武。青龙代表男人，白虎代表女人。",
      "rules": [
        {
          "condition": {
            "gender": "male",
            "selfPosition": "右白虎"
          },
          "text": "男人用图，自己在右白虎方，性格侧向任性、有女性个性。"
        },
        {
          "condition": {
            "gender": "male",
            "selfPosition": "左青龙",
            "qinglong": "high"
          },
          "text": "男人自己在左青龙、青龙高：大男人主义。"
        },
        {
          "condition": {
            "gender": "male",
            "qinglong": "low"
          },
          "text": "青龙太低：缺乏男人魄力。"
        },
        {
          "condition": {
            "gender": "female",
            "selfPosition": "左青龙",
            "qinglong": "high"
          },
          "text": "女人占左青龙、青龙高：女汉子性格、有脾气（占据了男人位置）。"
        },
        {
          "condition": {
            "gender": "female",
            "selfPosition": "白虎",
            "qinglong": "high"
          },
          "text": "女性占白虎方、青龙高：对象男人性格强。"
        },
        {
          "condition": {
            "picture": "male",
            "qinglong": "high",
            "baihu": "low"
          },
          "text": "男性图，青龙高白虎低：夫妻正配，男人有气度。"
        },
        {
          "condition": {
            "picture": "male",
            "baihu": "high"
          },
          "text": "男性图，白虎高：男人弱女人强。"
        },
        {
          "condition": {
            "picture": "female",
            "qinglong": "high",
            "baihu": "low"
          },
          "text": "女性图，青龙高白虎低：夫妻正配。"
        },
        {
          "condition": {
            "picture": "female",
            "baihu": "high"
          },
          "text": "女性图，白虎高：女性本人有个性、易冲动、有脾气。"
        }
      ],
      "normalStandard": "正常/夫妻正配标准：男女用图皆以青龙方微高、白虎方稍低为好（男图青龙高=男人有能量气度；白虎高=男人弱女人强）。女图青龙过低/弱→男女失衡、女性婚姻易出问题。四象须阴阳相配、不能相对，重阴阳平衡。四象=直断法，太极点=推断法，二者结合断性格更完美。",
      "readMethods": "断头像四种精粗层次：远断、近断、细断、精断都要用上。",
      "page": "14,17,100,101"
    },
    "colorBrightness": {
      "note": "颜色明暗吉凶：色泽鲜艳为好（阳神/正能量），色泽暗淡阴暗为负能量（阴神/暗影）。",
      "bright": {
        "label": "阳神",
        "meaning": "颜色鲜艳明亮为吉、正能量。"
      },
      "dark": {
        "label": "阴神/暗影",
        "meaning": "颜色暗淡阴暗为凶、负能量；暗淡的颜色或宫位称为暗影。"
      },
      "note2": "同一头像颜色深浅亮度不同，财官印旺衰即不同；异常色（如异常红=病态色）主对应六亲身体不好。红色重也偏不美。",
      "yinYangTenGod": "同一五行颜色以明暗再分阴阳十神：明亮=阳神（如明水=比肩/食神，主好的一面），暗淡=阴神（如暗水=劫财/伤官，多主不好的一面：劫财破财耗财、坏朋友）。上明下暗之图：明（阳）在上=自己做主/自己，暗（阴）在下=配偶；暗淡宫位多主经济被困、破暗财、有钱被压或收不回。",
      "page": "8-10,13,18,162,163"
    },
    "yiNianChengGua": {
      "note": "意念成卦：对方随手选、一秒意念之动选中的头像，就是他/她一生的卦（如古人以一图展示成卦，类推背图）。分析头像=看图片说话、看象讲事、以太极点颜色定位六亲论吉凶、推流年流月。背景很乱又阴暗→内心很乱、情绪波动不稳、时好时坏、有阴沉不开心的隐情；人物/物体在阴暗背景中有倒影→内心有阴影。",
      "page": "163"
    },
    "specialCases": {
      "tianYuanYiQi": {
        "condition": "只有一种颜色 / 纯白无头像 / 无任何颜色图案",
        "handling": "参考对方微信背景图分析；或让对方随手拍一物体/风景/表情图来取信息；也可根据色宫生克断。",
        "page": "18-19"
      },
      "wuxingFlexibility": {
        "note": "五行变通（同一物体两种取法结论互印）：物体既可按『颜色』定五行，也可按『材质/物性』定五行，两条路推出的吉凶应一致，用于自我印证。",
        "example": "黄色木桥：按颜色=土（官/婚姻）；按材质=木（食伤）。若食伤过旺则木克土=官受克→婚姻不顺；黄色当土看是常规看法。两法都指向婚姻受克离婚。",
        "page": "39"
      },
      "idealImageStandard": {
        "note": "优秀头像（吉利/可用于设计改运的头像）标准：①五行平衡、五行流通（相生成链，如金生水生木生火）；②颜色不与所在宫位相克；③色彩鲜艳明亮不暗淡；④图中每一个物体不冲克九宫位（此为『上层图片』）；⑤物体形态姿势优美。人物或物体被刀砍伤、被物体弄破=凶象。",
        "caveat": "世上没有一张完美的图片：大周期流年天干地支都在变动，难免对头像中某一颜色产生不好的作用。头像五行通关效果不如八字及别的预测术。",
        "palaceNoDamage": "任何宫位都不能有破损、暗影阴影（与阳宅风水同理）；破损=破败之气，流年行到该宫会有坎坷、阻力、退财、病人，影响运气。",
        "sixiangZhengWei": "四象正位：本人照片做头像，女占白虎位、男占青龙位为『正位』；相反则为『反局』→造成男女性格思想颠倒。四象必须遵循阴阳原理，永远不能打破阴阳平衡。",
        "page": "44,45,79"
      }
    },
    "pendingExtraction": {
      "pages": "已补至 317",
      "topics": [
        "后续可按项目需要把实盘案例独立拆入 avatar-cases.json",
        "后续可把 objectRules 进一步映射到视觉识别标签与九宫自动检测字段",
        "后续可做重复规则归并和 UI 输出模板接入"
      ],
      "objectRulesSeen": [
        {
          "id": "sharp_object",
          "object": "尖锐物体/带尖尖的物体",
          "judgement": "象不好、贵人不给力、犯小人",
          "page": "12,13"
        },
        {
          "id": "wavy_hair",
          "object": "波浪卷发/头发打卷太多（黑发水成波浪）",
          "judgement": "财和感情婚姻不稳定",
          "page": "13"
        },
        {
          "id": "hands_together_qian",
          "object": "双手合十面对乾宫",
          "judgement": "伤婚姻、伤祖上男人（乾宫代表男人和祖业）",
          "page": "14"
        },
        {
          "id": "dark_door_hole_as_wealth",
          "object": "黑色门洞作财",
          "judgement": "财随着门走掉（兑宫被破头受克）",
          "page": "13"
        }
      ]
    }
  }
};
