/*
 * 物象词库：结构化画面事实 → 书库物象规则的本地匹配条件（零AI、可审计）。
 *
 * 每条规则一个 spec；spec.variants 任一变体全部条件成立即命中：
 *   obj    物体条件（同一物体须同时满足）：name 同义词(任一子串命中)、shape/color/state/zone/point/targetZone(任一)、
 *          minCount/maxCount、forbidState(出现即否)
 *   obj2   需要同时存在的第二物体（条件同上，允许不同物体）
 *   person 人物条件：pose/face/hair/wear 各字段与事实取交集非空；requireAll 数组要求同字段多标签齐备
 *   scene  场景条件：kind(任一)、time、quality、dark(整体阴暗，取色彩测量)
 *
 * 词表与 buildAvatarFactsPrompt.js 的受控词表一一对应；识图AI看不到本词库。
 * 未编入（画面前提本地无法客观核验，宁缺勿滥）：
 *   obj_eyes_look_palace / obj_lips_red_heavy(并入 obj_mouth_red_zhuque) / obj_limb_shape /
 *   obj_self_photo_black_head_money / obj_wine_glass_stem_white_light(并入 obj_wine_glass_catering) /
 *   obj_xuanwu_reverse / obj_qinglong_reverse / obj_zhuque_reverse / obj_baihu_reverse /
 *   obj_red_meat_girl / obj_hands_zhen_technical
 */

const BROKEN_STATES = ["残缺", "破损", "裂开", "缺口", "豁口"];
const WITHER_STATES = ["枯黄", "枯萎"];
const CLEAR_LEAF_WITHER_STATE = ["枯萎"];

export const AVATAR_FACT_LEXICON = {
  /* ---------- 形态 / 凶器 ---------- */
  obj_sharp: { variants: [
    { obj: { shape: ["尖锐"] } },
    { obj: { name: ["尖刺", "尖角", "尖塔", "锥"] } },
  ] },
  obj_cannon_muzzle: { variants: [
    { obj: { name: ["炮口", "枪口", "炮管", "枪管", "枪", "炮", "火箭筒"] } },
  ] },
  obj_blade_pierce_body: { variants: [
    { obj: { name: ["刀", "剑", "矛", "箭", "匕首"], point: ["上", "下", "左", "右", "左上", "右上", "左下", "右下"] }, person: { present: true } },
  ] },
  obj_blade_notch_teeth: { variants: [
    { obj: { name: ["斧", "刀"], state: [...BROKEN_STATES] } },
  ] },
  obj_axe_clash_qian: { variants: [
    { obj: { name: ["斧"], state: ["倾斜"] } },
    { obj: { name: ["斧"], targetZone: ["乾"] } },
  ] },
  obj_gun_qian_to_li: { variants: [
    { obj: { name: ["枪", "炮", "火器"], zone: ["乾"], point: ["上", "左上"] } },
  ] },
  obj_tree_firecracker_factory: { variants: [
    { obj: { name: ["树"] }, obj2: { name: ["枪", "灯笼", "爆竹", "鞭炮"] } },
  ] },

  /* ---------- 天象 / 场景 ---------- */
  obj_crescent_moon: { variants: [
    { obj: { shape: ["月牙形"] } },
    { obj: { name: ["月牙", "弯月", "残月", "新月"] } },
  ] },
  obj_crescent_center_gap: { variants: [
    { obj: { name: ["月牙", "弯月", "残月", "新月"], color: ["黄", "金黄"], zone: ["中宫"] } },
    { obj: { shape: ["月牙形"], color: ["黄", "金黄"], zone: ["中宫"] } },
  ] },
  obj_crescent_mouth_zhen: { variants: [
    { obj: { name: ["月牙", "弯月", "残月", "新月"], color: ["黄", "金黄"], point: ["左"] } },
    { obj: { shape: ["月牙形"], color: ["黄", "金黄"], targetZone: ["震"] } },
  ] },
  obj_cloud_exam_count: { variants: [
    { obj: { name: ["白云", "云彩", "云"], color: ["白", "不明"], minCount: 2 } },
  ] },
  obj_scenery_dark_cold: { variants: [
    { scene: { kind: ["风景"], dark: true, tone: ["冷色阴寒"] } },
  ] },
  obj_crossroad_signpost: { variants: [
    { obj: { name: ["路标", "指示牌", "路牌", "十字路口"] } },
  ] },
  obj_red_road_dark_shadow: { variants: [
    { obj: { name: ["路", "道路", "路面"], color: ["红"], state: ["暗淡"] } },
  ] },
  obj_qian_road_husband_out: { variants: [
    { obj: { name: ["路", "道路", "小路"], zone: ["乾"] } },
  ] },
  obj_bridge_powerline_home: { variants: [
    { obj: { name: ["桥", "高架", "高压线", "电线杆"] } },
  ] },
  obj_stairs_bridge_down: { variants: [
    { obj: { name: ["楼梯", "台阶", "阶梯", "桥"], point: ["下", "左下", "右下"] } },
  ] },
  obj_dark_building_prison: { variants: [
    { obj: { name: ["房", "建筑", "屋"], state: ["暗淡", "被遮挡"] } },
  ] },
  obj_dark_house_prison: { variants: [
    { obj: { name: ["房", "屋", "建筑"], state: ["暗淡"], zone: ["乾", "坎", "艮"] } },
  ] },
  obj_temple_buddha_gen: { variants: [
    { obj: { name: ["庙", "佛像", "寺"] } },
  ] },
  obj_balcony_glass_trapped: { variants: [
    { obj: { name: ["阳台", "栏杆", "玻璃"] }, person: { present: true } },
  ] },
  obj_person_walk_out_shed: { variants: [
    { obj: { name: ["棚", "木架"] }, person: { pose: ["行走", "站立"] } },
  ] },
  obj_van_tail: { variants: [
    { obj: { name: ["面包车", "车尾"] } },
  ] },
  obj_crane_construction: { variants: [
    { obj: { name: ["吊车", "塔吊", "起重机"] } },
  ] },
  obj_socket_qian: { variants: [
    { obj: { name: ["插座", "插头", "电器"], zone: ["乾"] } },
  ] },
  obj_center_well: { variants: [
    { obj: { name: ["井"], zone: ["中宫"] } },
    { obj: { shape: ["井字形"], zone: ["中宫"] } },
  ] },
  obj_kun_wall_corner_clash_head: { variants: [
    { obj: { name: ["墙角"], zone: ["坤"] } },
  ] },
  obj_window_green_tree_li: { variants: [
    { obj: { name: ["窗"], zone: ["离"] }, obj2: { name: ["树"], color: ["绿", "青"] } },
  ] },

  /* ---------- 植物 ---------- */
  obj_tree_healthy: { variants: [
    { obj: { name: ["树"], color: ["绿", "青"], state: ["茂盛", "鲜艳"], forbidState: [...WITHER_STATES, ...BROKEN_STATES, "暗淡"] } },
  ] },
  obj_tree_withered: { variants: [
    { obj: { name: ["树"], state: [...WITHER_STATES] } },
  ] },
  obj_old_man_withered_tree: { variants: [
    { obj: { name: ["树"], state: [...WITHER_STATES] } },
    { obj: { name: ["树"], color: ["白", "灰"] } },
  ] },
  obj_dead_tree_zhen: { variants: [
    { obj: { name: ["树"], state: ["枯萎"], zone: ["震"] } },
  ] },
  obj_green_trees_split_two: { variants: [
    { obj: { name: ["树"], state: ["分成两半"] } },
    { obj: { name: ["树"] }, obj2: { name: ["栏杆", "围栏"] } },
  ] },
  obj_water_wood_cloud_press_tree: { variants: [
    { obj: { name: ["云"], zone: ["巽", "离", "坤"] }, obj2: { name: ["树"], color: ["绿", "青"] } },
  ] },
  obj_wither_yellow_on_green: { variants: [
    { obj: { name: ["荷叶", "树叶", "叶"], state: [...CLEAR_LEAF_WITHER_STATE] } },
  ] },
  obj_withered_yellow_leaves_palace: { variants: [
    { obj: { name: ["叶", "花草", "草"], state: [...CLEAR_LEAF_WITHER_STATE] } },
  ] },
  obj_withered_yellow_leaf_waterdrops: { variants: [
    { obj: { name: ["叶"], state: [...CLEAR_LEAF_WITHER_STATE] }, obj2: { name: ["水珠", "露珠", "水滴"] } },
  ] },
  obj_peeling_ground_around_leaf: { variants: [
    { obj: { name: ["地面"], state: ["破损"] } },
  ] },
  obj_bug_eaten_branch: { variants: [
    { obj: { name: ["枝", "叶"], state: ["破损", "残缺"] } },
  ] },
  obj_flower_bloom: { variants: [
    { obj: { name: ["花"], color: ["红", "粉"], state: ["盛开", "鲜艳", "茂盛"] } },
  ] },
  obj_red_flower_open: { variants: [
    { obj: { name: ["花"], color: ["红"], state: ["盛开"] } },
  ] },
  obj_paired_flowers: { variants: [
    { obj: { name: ["花"], minCount: 2, maxCount: 2 } },
    { obj: { name: ["花"], state: ["成对"] } },
    { obj: { name: ["花"], state: ["交叉"] } },
  ] },
  obj_flower_lines_count_peach: { variants: [
    { obj: { name: ["花"], state: ["鲜艳", "盛开"], minCount: 3 } },
  ] },
  obj_single_white_flower: { variants: [
    { obj: { name: ["花"], color: ["白"], maxCount: 1 } },
  ] },
  obj_flower_center_shadow_chest: { variants: [
    { obj: { name: ["花"], state: ["暗淡"], zone: ["中宫", "坎"] } },
  ] },
  obj_broccoli_white_plate: { variants: [
    { obj: { name: ["菜花", "西兰花"], color: ["绿"] } },
  ] },
  obj_sugarcane_green_leaves: { variants: [
    { obj: { name: ["甘蔗"] } },
  ] },
  obj_sugarcane_dark_red_rod: { variants: [
    { obj: { name: ["甘蔗"], color: ["红", "棕"] } },
  ] },
  obj_yellow_bamboo_slips_two: { variants: [
    { obj: { name: ["竹简", "竹"], color: ["黄", "金黄"], minCount: 2 } },
  ] },
  obj_apple_qian_scar: { variants: [
    { obj: { name: ["苹果"], color: ["红"], state: ["破损", "残缺"], zone: ["乾", "坎"] } },
  ] },

  /* ---------- 器物 / 符号 ---------- */
  obj_door_hole: { variants: [
    { obj: { name: ["门洞", "黑洞", "洞口", "山洞", "隧道"] } },
  ] },
  obj_round_qian: { variants: [
    { obj: { name: ["硬币", "圆盘", "铜钱", "圆牌"] } },
    { obj: { shape: ["圆形"], color: ["白", "灰", "黄", "金黄"] } },
  ] },
  obj_butterfly_knot: { variants: [
    { obj: { name: ["蝴蝶结", "绳结", "结"] } },
  ] },
  obj_candle_small_flame: { variants: [
    { obj: { name: ["蜡烛", "烛"] } },
  ] },
  obj_broken_utensils: { variants: [
    { obj: { name: ["碗", "盆", "古董", "瓷器", "开关", "变压器"], state: [...BROKEN_STATES] } },
  ] },
  obj_broken_ring: { variants: [
    { obj: { name: ["戒指", "指环"], state: [...BROKEN_STATES, "暗淡"] } },
  ] },
  obj_cross_symbol: { variants: [
    { obj: { name: ["十字架", "十字"] } },
    { obj: { shape: ["十字形"] } },
  ] },
  obj_xun_cross: { variants: [
    { obj: { name: ["十字架", "十字"], zone: ["巽"] } },
    { obj: { shape: ["十字形"], zone: ["巽"] } },
  ] },
  obj_wine_glass_catering: { variants: [
    { obj: { name: ["酒杯", "红酒杯", "酒具"] } },
  ] },
  obj_lollipop_loop: { variants: [
    { obj: { name: ["棒棒糖"] } },
  ] },
  obj_empty_chair: { variants: [
    { obj: { name: ["椅"], state: ["空置"] } },
  ] },
  obj_broken_yellow_floor_tiles: { variants: [
    { obj: { name: ["地砖", "地板", "瓷砖"], color: ["黄", "金黄"], state: ["凌乱", ...BROKEN_STATES] } },
  ] },
  obj_yellow_table_plates_press: { variants: [
    { obj: { name: ["桌"], color: ["黄", "金黄", "棕"] }, obj2: { name: ["盘"] } },
  ] },
  obj_qian_plate_gap: { variants: [
    { obj: { name: ["盘"], state: ["缺口", "残缺"], zone: ["乾"] } },
  ] },
  obj_gen_half_pot: { variants: [
    { obj: { name: ["盆"], state: ["残缺", "缺口"], zone: ["艮"] } },
  ] },
  obj_cup_like_body: { variants: [
    { obj: { name: ["杯"], zone: ["中宫"] } },
  ] },
  obj_robot_black_white_bg: { variants: [
    { obj: { name: ["机器人"], color: ["黑"] } },
  ] },
  obj_person_in_mirror: { variants: [
    { obj: { name: ["镜子", "镜"] }, person: { present: true } },
  ] },
  obj_bad_text_words: { variants: [
    { obj: { name: ["文字", "字"], state: ["残缺", "破损", "暗淡"] } },
  ] },
  obj_zhen_triangle: { variants: [
    { obj: { shape: ["三角形"], zone: ["震"] } },
  ] },
  obj_book_point_qian_leaf_zhen: { variants: [
    { obj: { name: ["书"], targetZone: ["乾"] } },
    { obj: { name: ["叶"], shape: ["尖锐"], targetZone: ["震"] } },
  ] },
  obj_red_teapot_zhen: { variants: [
    { obj: { name: ["茶壶"], color: ["红"], zone: ["震"] } },
  ] },
  obj_red_teapot_zhen_level: { variants: [
    { obj: { name: ["茶壶"], color: ["红"], zone: ["震"] } },
  ] },
  obj_white_teapot_zhen: { variants: [
    { obj: { name: ["茶壶"], color: ["白"], zone: ["震"] } },
  ] },

  /* ---------- 动物 ---------- */
  obj_two_yellow_dragons: { variants: [
    { obj: { name: ["龙"], color: ["黄", "金黄"], minCount: 2 } },
    { obj: { name: ["龙"], color: ["黄", "金黄"], state: ["成对"] } },
  ] },
  obj_inverted_yellow_cat: { variants: [
    { obj: { name: ["猫"], color: ["黄", "金黄"], state: ["倒置", "闭眼", "躺倒"] } },
  ] },
  obj_closed_eyes_vehicle: { variants: [
    { obj: { name: ["猫", "狗", "狮", "虎", "鸟", "动物"], state: ["闭眼"] }, obj2: { name: ["车", "船"] } },
    { person: { face: ["闭眼"] }, obj: { name: ["车", "船"] } },
  ] },
  obj_dark_deer_horns: { variants: [
    { obj: { name: ["鹿"] }, scene: { dark: true } },
  ] },
  obj_white_duck_vehicle: { variants: [
    { obj: { name: ["鸭", "鹅", "马", "鹿", "天鹅"], color: ["白"] }, person: { pose: ["骑乘"] } },
  ] },
  obj_panda_eating_western_food: { variants: [
    { obj: { name: ["熊猫"] }, obj2: { name: ["西餐", "刀叉", "餐具"] } },
  ] },
  obj_doll_dark_surrounded: { variants: [
    { obj: { name: ["娃娃", "玩偶", "小人"], state: ["躺倒", "被围住"] } },
  ] },

  /* ---------- 人物姿态 / 穿戴 ---------- */
  obj_hands_together: { variants: [{ person: { pose: ["双手合十"] } }] },
  /* 单有“手抓物”无法知道抓的是什么；至少要看见花，才进入这条特定物象。 */
  obj_hand_grabbing: { variants: [
    { person: { pose: ["手抓物"] }, obj: { name: ["花", "花朵"] } },
  ] },
  obj_arms_no_hands: { variants: [{ person: { pose: ["手不可见"] } }] },
  obj_hand_gen_in_palace: { variants: [{ person: { pose: ["单手举起"] } }] },
  obj_finger_point_palace: { variants: [{ person: { pose: ["张大嘴", "捂嘴"] } }] },
  obj_hands_crossed_trapped: { variants: [
    { person: { pose: ["双手交叉"] }, obj: { shape: ["圈环形"] } },
  ] },
  obj_fists_in_zhen: { variants: [{ person: { pose: ["双手握拳"] } }] },
  obj_hands_hold_head: { variants: [{ person: { pose: ["双手抱头"] } }] },
  obj_hand_hide_flower: { variants: [
    { person: { pose: ["手放背后"] }, obj: { name: ["花"] } },
  ] },
  obj_red_eyes_cry: { variants: [
    { person: { wear: ["红色镜片"] } },
    { person: { pose: ["手托下巴"] } },
  ] },
  obj_back_facing_window: { variants: [
    { person: { face: ["背影"] }, obj: { name: ["窗", "门", "墙"] } },
  ] },
  obj_cover_face_half: { variants: [
    { person: { face: ["捂脸", "捂眼", "只露半脸"] } },
  ] },
  obj_big_head_dark_palace: { variants: [{ person: { face: ["局部暗影"] } }] },
  obj_big_head_missing_ear_chin: { variants: [
    { person: { face: ["缺耳朵", "缺下巴", "缺头部"] } },
  ] },
  obj_hold_child_pet: { variants: [{ person: { pose: ["抱小孩", "抱宠物"] } }] },
  obj_backpack_highstand: { variants: [{ person: { pose: ["背背包", "站在高处"] } }] },
  obj_unstable_toetip_pose: { variants: [{ person: { pose: ["脚尖着地"] } }] },
  obj_split_legs_kan: { variants: [{ person: { pose: ["两腿分开"] } }] },
  obj_can_lower_abdomen_scissor_legs: { variants: [
    { person: { pose: ["两腿交叉"] }, obj: { name: ["易拉罐", "罐"] } },
  ] },
  obj_road_kan_look_back: { variants: [
    { person: { pose: ["回头看"] }, obj: { name: ["路", "道路", "小路"] } },
  ] },
  obj_immortal_aura: { variants: [
    { person: { pose: ["蹲坐"] }, obj: { name: ["花"] } },
  ] },
  /* 书条限定“黑发水成波浪”，普通卷发、角色发型不冒充。 */
  obj_wavy_hair: { variants: [{ person: { hair: ["卷发波浪"], requireAll: [["hair", "卷发波浪"], ["hair", "黑发"]] } }] },
  /* 二次元白发是常见角色设定，不借此推现实的操心或迷茫。 */
  obj_white_hair: { variants: [{ scene: { kind: ["真人照片"] }, person: { hair: ["白发"] } }] },
  obj_long_messy_yellow_hair: { variants: [
    { person: { hair: ["金黄发"], requireAll: [["hair", "凌乱压头"]] } },
  ] },
  obj_hair_braid_clash_qian: { variants: [
    { obj: { name: ["辫子"], targetZone: ["乾"] } },
    { obj: { name: ["辫子"], point: ["右下"] } },
  ] },
  obj_hat_cover_head: { variants: [{ person: { wear: ["黑帽"] } }] },
  obj_sunglasses_confusion: { variants: [{ person: { wear: ["墨镜"] } }] },
  obj_glasses_blue_wisdom: { variants: [{ person: { wear: ["蓝色眼镜"] } }] },
  obj_mask_cover_chin: { variants: [{ person: { wear: ["口罩"] } }] },
  obj_big_necklace: { variants: [{ person: { wear: ["粗大项链"] } }] },
  obj_neck_loop_gen: { variants: [{ person: { wear: ["颈部环扣挂件"] } }] },
  obj_bracelet_ring_gen: { variants: [
    { person: { wear: ["手镯"] } },
    { obj: { name: ["手镯"], zone: ["艮"] } },
  ] },
  /* 露肩与衣服下垂不是同一画面事实，不能混用。 */
  obj_clothes_droop: { variants: [{ person: { wear: ["衣服下垂"] } }] },
  /* 卡通护甲/角色服装不用于推真人职业。 */
  obj_military_badge_shape: { variants: [{ scene: { kind: ["真人照片"] }, person: { wear: ["军警制服标识"] } }] },
  obj_mouth_red_zhuque: { variants: [
    { obj: { name: ["嘴唇", "嘴"], color: ["红", "粉"] } },
  ] },
  obj_black_clothes_split: { variants: [
    { obj: { name: ["衣服", "衣"], color: ["黑"], state: ["分成两半"] } },
  ] },
  obj_shortpants_three_holes: { variants: [
    { obj: { name: ["短裤"], state: ["破损", "残缺"] } },
  ] },
  obj_wheel_ball_spin: { variants: [
    { obj: { name: ["球", "车轮", "轮"], zone: ["震"] } },
  ] },
  obj_wheel_travel: { variants: [
    { obj: { name: ["车轮", "轮子", "轮胎"] } },
  ] },

  /* ---------- LOGO ---------- */
  obj_logo_palace_missing: { variants: [
    { scene: { kind: ["LOGO"] }, obj: { state: ["残缺", "缺口"] } },
  ] },
  obj_logo_palace_cross_blade: { variants: [
    { scene: { kind: ["LOGO"] }, obj: { state: ["交叉", "凌乱"] } },
    { scene: { kind: ["LOGO"] }, obj: { shape: ["尖锐"] } },
  ] },
  obj_logo_kodak_zhen_clash: { variants: [
    { scene: { kind: ["LOGO"] }, obj: { targetZone: ["震"] } },
  ] },
  obj_logo_apple_gap_arc: { variants: [
    { scene: { kind: ["LOGO"] }, obj: { name: ["苹果"], state: ["缺口", "残缺"] } },
  ] },
  obj_logo_smile_clash_qian_dui: { variants: [
    { scene: { kind: ["LOGO"] }, obj: { name: ["笑脸"], targetZone: ["兑", "乾"] } },
  ] },

  /* ---------- 颜色态 / 背景（像素测量直判，AI不参与） ---------- */
  obj_dark_cover: { variants: [
    { obj: { state: ["被遮挡"] } },
    { color: [{ element: "水", min: 0.3, minDark: 0.7 }] },
  ] },
  obj_bg_dark_messy: { variants: [
    { scene: { dark: true }, obj: { state: ["凌乱"] } },
  ] },
  obj_color_bright_pure: { variants: [
    { color: [{ brightMin: 0.62 }], custom: ({ colorAnalysis }) => {
      const ranked = Object.entries(colorAnalysis?.elementShares ?? {}).sort((a, b) => b[1] - a[1])[0];
      if (!ranked || ranked[1] < 0.45) return "";
      if (Number(colorAnalysis?.elementDarkShares?.[ranked[0]] ?? 1) > 0.3) return "";
      return `主色${ranked[0]}纯而明（占${Math.round(ranked[1] * 100)}%）`;
    } },
  ] },
  obj_abnormal_red: { variants: [
    { color: [{ element: "火", min: 0.12, minDark: 0.6 }] },
  ] },
  obj_night_impure_dark: { variants: [
    { scene: { time: "夜晚", dark: true, tone: ["不纯暗色"] }, color: [{ element: "水", min: 0.4, minDark: 0.6 }] },
  ] },
  obj_dark_fills_palaces: { variants: [
    { custom: ({ zones }) => {
      const all = Object.values(zones ?? {});
      return all.length === 9 && all.every((zone) => Number(zone?.darkShare ?? 0) >= 0.55)
        ? "九宫每格暗色均超55%"
        : "";
    } },
  ] },
  obj_white_background_seal: { variants: [
    { color: [{ element: "金", min: 0.5 }, { brightMin: 0.55 }] },
  ] },
  obj_bg_cold_qi: { variants: [
    { scene: { tone: ["冷色阴寒"] } },
  ] },
  obj_water_wood_no_officer: { variants: [
    { color: [{ element: "水", min: 0.35 }, { element: "木", min: 0.15 }, { element: "土", max: 0.03 }] },
  ] },
  obj_weak_mixed_green: { variants: [
    { color: [{ element: "木", min: 0.02, max: 0.1, minDark: 0.5 }] },
  ] },
  /* 黄=官只在女命（水太极）成立；男命金太极黄为印——女命规则一律加性别门 */
  obj_yellow_black_mixed: { variants: [
    { gender: "female", color: [{ element: "土", min: 0.3 }, { element: "水", min: 0.15 }] },
  ] },
  obj_missing_green_gen_clash: { variants: [
    { custom: ({ colorAnalysis, zones, facts }) => {
      if (Number(colorAnalysis?.elementShares?.木 ?? 0) >= 0.02) return "";
      const genDark = Number(zones?.艮?.darkShare ?? 0) >= 0.6 && Number(colorAnalysis?.brightness ?? 0) >= 0.45;
      const genClash = (facts?.objects ?? []).some((object) =>
        (object.shape === "尖锐" || object.point !== "无") && object.zone === "艮");
      return genDark || genClash ? "图上缺绿色，且艮宫受冲/偏暗" : "";
    } },
  ] },
  obj_crease_fold: { variants: [
    { obj: { name: ["折痕", "折纹", "褶皱"] } },
  ] },
  /* “脸上粉红”需要脸部色块定位；当前事实结构无法可靠表达，宁缺勿滥。 */
  obj_flower_black_heart: { variants: [
    { obj: { name: ["向日葵", "葵花"], state: ["暗淡"] } },
  ] },
  obj_yellow_theme_print_male: { variants: [
    { gender: "male", color: [{ element: "土", min: 0.45 }, { element: "木", max: 0.05 }] },
  ] },
  obj_yellow_background_seal_male: { variants: [
    { gender: "male", color: [{ element: "土", min: 0.4 }], obj: { name: ["文字", "字"], color: ["黑"] } },
  ] },
  obj_white_print_bright_dark_house: { variants: [
    { gender: "female", color: [{ element: "金", min: 0.15 }] },
  ] },
  obj_messy_cartoon_impure_colors: { variants: [
    { scene: { kind: ["卡通画"] }, obj: { state: ["凌乱"] } },
    { scene: { kind: ["卡通画"], quality: "模糊" } },
  ] },
  obj_blurry_muddy_image: { variants: [
    { scene: { quality: "模糊" } },
  ] },
  obj_dark_male_avatar_pressure: { variants: [
    { gender: "male", scene: { dark: true }, person: { face: ["表情忧郁"] } },
  ] },
  obj_dark_water_male_toetip: { variants: [
    { gender: "male", color: [{ element: "水", min: 0.3, minDark: 0.6 }], person: { pose: ["脚尖着地"] } },
  ] },
  obj_self_photo_black_head_money: { variants: [
    { ownPhoto: true, person: { hair: ["黑发"] }, color: [{ element: "水", min: 0.25 }] },
  ] },

  /* ---------- 数字（事实计数直判） ---------- */
  obj_sanguan_zhong_three_marks: { variants: [
    { custom: ({ facts }) => {
      const total = (facts?.objects ?? []).filter((object) =>
        object.zone === "中宫"
        && ["标志", "符号", "圆点", "数字", "字", "文字", "圆环"].includes(object.name),
      )
        .reduce((sum, object) => sum + object.count, 0);
      return total === 3 ? `中宫可数标志共${total}个` : "";
    } },
  ] },
  obj_sanguan_half_word_damage: { variants: [
    { obj: { name: ["字", "文字"], state: ["残缺", "破损"] } },
  ] },
  obj_sanguan_vehicle_plate: { variants: [{ obj: { name: ["车牌"] } }] },
  obj_coin_four_ring_big_xiang: { variants: [
    { obj: { name: ["铜钱", "圆环"], zone: ["震"], minCount: 4 } },
  ] },
  obj_li_two_horns: { variants: [
    { obj: { name: ["角"], zone: ["离"], minCount: 2 } },
  ] },
  obj_lower_two_hands: { variants: [
    { obj: { name: ["手"], zone: ["坎"], minCount: 2 } },
  ] },
  obj_three_fingers_zhen: { variants: [
    { obj: { name: ["手指"], zone: ["震"], minCount: 3 } },
  ] },

  /* ---------- 构图（位置/姿态/组合可判部分） ---------- */
  obj_officer_on_head: { variants: [
    { gender: "female", person: { present: true }, obj: { shape: ["圆形"], color: ["黄", "金黄"], zone: ["离", "中宫"] } },
  ] },
  obj_earphone_wire: { variants: [{ obj: { name: ["耳机", "电话线"] } }] },
  obj_shoulder_black_weight: { variants: [
    { person: { present: true }, obj: { color: ["黑"], zone: ["巽", "坤"], forbidName: ["云", "天空", "夜空", "背景", "星"] } },
  ] },
  obj_cloud_press_tree: { variants: [
    { obj: { name: ["云"], zone: ["巽", "离", "坤"] }, obj2: { name: ["树"], color: ["绿", "青"] } },
  ] },
  obj_pole_down_thrust: { variants: [
    { person: { present: true }, obj: { name: ["杆", "柱"], point: ["下"] } },
  ] },
  obj_officer_wrap_peer: { variants: [
    { gender: "female", custom: ({ zones }) => {
      for (const [gua, zone] of Object.entries(zones ?? {})) {
        if (Number(zone?.elementShares?.水 ?? 0) < 0.4) continue;
        const neighbors = Object.entries(zones).filter(([other]) => other !== gua);
        const wrapped = neighbors.filter(([, z]) => Number(z?.elementShares?.土 ?? 0) >= 0.3);
        if (wrapped.length >= 5) return `${gua}区黑色被黄色环绕`;
      }
      return "";
    } },
  ] },
  obj_black_press_top: { variants: [
    { person: { present: true }, custom: ({ zones }) => {
      const top = ["巽", "离", "坤"].map((gua) => zones?.[gua]).filter(Boolean);
      if (top.length < 3) return "";
      const water = top.reduce((sum, zone) => sum + Number(zone.elementShares?.水 ?? 0), 0) / 3;
      const dark = top.reduce((sum, zone) => sum + Number(zone.darkShare ?? 0), 0) / 3;
      return water >= 0.45 && dark >= 0.5 ? `上半部黑暗色占${Math.round(water * 100)}%压顶` : "";
    } },
  ] },
  obj_horizontal_line: { variants: [
    { obj: { name: ["横线", "横杆", "横条", "长条"], zone: ["震", "中宫", "兑"] } },
  ] },
  obj_officer_cover_face: { variants: [
    { gender: "female", person: { face: ["被遮挡", "捂脸", "捂眼"] }, obj: { color: ["黄", "金黄"] } },
  ] },
  obj_line_thrust_palace: { variants: [
    { obj: { name: ["线条", "条纹", "衣纹"], point: ["上", "下", "左", "右", "左上", "右上", "左下", "右下"] } },
  ] },
  obj_wrap_neck: { variants: [
    { person: { present: true }, obj: { name: ["绳", "丝带", "布带"] } },
  ] },
  obj_red_officer_tattoo: { variants: [{ obj: { name: ["纹身", "刺青"] } }] },
  obj_net_grid: { variants: [{ obj: { name: ["网格", "格子", "网状"] } }] },
  obj_net_wrap_tree: { variants: [
    { obj: { name: ["网"] }, obj2: { name: ["树"] } },
  ] },
  obj_crack_sprout: { variants: [
    { obj: { name: ["裂缝", "裂痕"] }, obj2: { name: ["草", "芽", "苗"] } },
  ] },
  obj_split_structure: { variants: [
    { obj: { name: ["路", "河", "分界线"], zone: ["离", "中宫", "坎"], point: ["上", "下"] } },
  ] },
  obj_object_press_head: { variants: [
    { person: { present: true }, obj: { name: ["楼", "房", "塔", "建筑"], zone: ["离"], forbidName: ["云", "月", "星"] } },
  ] },
  obj_animal_in_water: { variants: [
    { obj: { name: ["虎", "狮", "猫", "狗", "马", "鹿", "鸟", "动物"], state: ["倒置"] } },
    { obj: { name: ["虎", "狮", "猫", "狗", "马", "鹿", "动物"] }, obj2: { name: ["水", "河", "湖", "海"], sameZone: true } },
  ] },
  obj_missing_head_limbs: { variants: [
    { person: { face: ["缺头部"], pose: ["手不可见"] } },
  ] },
  obj_white_woman_helper: { variants: [
    { obj: { name: ["人影", "女子", "女性"], color: ["白"] } },
  ] },
  obj_qian_hand_clash_father: { variants: [{ obj: { name: ["手"], zone: ["乾"] } }] },
  obj_rail_clash_gen: { variants: [
    { obj: { name: ["栏杆", "铁栏"], targetZone: ["艮"] } },
  ] },
  obj_small_person_in_frame: { variants: [
    { obj: { name: ["小人", "人偶", "娃娃", "人物"], state: ["被围住"] } },
  ] },
  obj_wood_frame_clash_zhen: { variants: [
    { obj: { name: ["木框", "边框", "框"], targetZone: ["震"] } },
  ] },
  obj_yellow_surround_body: { variants: [
    { gender: "female", person: { present: true }, custom: ({ zones }) => {
      const border = ["巽", "离", "坤", "震", "兑", "艮", "坎", "乾"].map((gua) => zones?.[gua]).filter(Boolean);
      if (border.length < 8) return "";
      const earth = border.reduce((sum, zone) => sum + Number(zone.elementShares?.土 ?? 0), 0) / border.length;
      return earth >= 0.45 ? `黄色环布八方（均占${Math.round(earth * 100)}%）` : "";
    } },
  ] },
  obj_iron_rail_clash_gen_self_photo: { variants: [
    { ownPhoto: true, person: { present: true }, obj: { name: ["栏杆"], color: ["白"], targetZone: ["艮"] } },
  ] },
  obj_water_wash_head: { variants: [
    { person: { present: true }, obj: { name: ["水", "浪", "瀑布"], zone: ["离"] } },
  ] },
  obj_robot_yellow_shoulders: { variants: [
    { obj: { name: ["机器人"] }, obj2: { color: ["黄", "金黄"], zone: ["巽", "坤"] } },
  ] },
  obj_yellow_wood_strips_many: { variants: [
    { gender: "female", obj: { name: ["木条", "枝条", "竹条"], color: ["黄", "金黄"], minCount: 3 } },
  ] },
  obj_pale_yellow_rod_clash_kan_zhong: { variants: [
    { gender: "female", obj: { name: ["杆", "竿"], color: ["黄"], targetZone: ["坎", "中宫"] } },
  ] },
  obj_kun_yellow_picture_certificate: { variants: [
    { gender: "male", ownPhoto: false, obj: { name: ["画", "相框"], color: ["黄", "金黄"], zone: ["坤"] } },
  ] },
  obj_flying_theme_zhen_to_qian: { variants: [
    { obj: { name: ["鸟", "翅", "凤", "鹰"], zone: ["震"], point: ["右", "右下"] } },
  ] },
  obj_hands_zhen_technical: { variants: [{ obj: { name: ["手"], zone: ["震"] } }] },

  /* ---------- 四象反局（九区测量+事实合判） ---------- */
  obj_xuanwu_reverse: { variants: [
    { custom: ({ zones, colorAnalysis, facts }) => {
      const bottom = ["艮", "坎", "乾"].map((gua) => zones?.[gua]).filter(Boolean);
      if (bottom.length < 3) return "";
      const dark = bottom.reduce((sum, zone) => sum + Number(zone.darkShare ?? 0), 0) / 3;
      const overallBright = Number(colorAnalysis?.brightness ?? 0) >= 0.45;
      const broken = (facts?.objects ?? []).some((object) =>
        ["艮", "坎", "乾"].includes(object.zone) && object.state.some((state) => ["破损", "残缺", "裂开", "枯萎"].includes(state)));
      if (broken) return "玄武位（下方）有破损物象";
      return overallBright && dark >= 0.65 ? `明图中玄武位独暗（暗色占${Math.round(dark * 100)}%）` : "";
    } },
  ] },
  obj_qinglong_reverse: { variants: [
    { custom: ({ zones, facts }) => {
      const hasObject = (facts?.objects ?? []).some((object) => ["巽", "震", "艮"].includes(object.zone));
      if (hasObject) return "";
      const uniform = ["巽", "震", "艮"].every((gua) => Number(zones?.[gua]?.dominantShare ?? 0) >= 0.85);
      return uniform ? "青龙位（左侧）空无一物" : "";
    } },
  ] },
  obj_zhuque_reverse: { variants: [
    { custom: ({ facts }) => {
      const topObjects = (facts?.objects ?? []).filter((object) => ["巽", "离", "坤"].includes(object.zone));
      const total = topObjects.reduce((sum, object) => sum + object.count, 0);
      const messy = topObjects.some((object) => object.state.includes("凌乱"));
      if (messy) return "朱雀位（上方）物象凌乱";
      return total >= 4 ? `朱雀位（上方）物象过满（${total}个）` : "";
    } },
  ] },
  obj_baihu_reverse: { variants: [
    { custom: ({ zones, facts }) => {
      const hasObject = (facts?.objects ?? []).some((object) => ["坤", "兑", "乾"].includes(object.zone));
      if (hasObject) return "";
      const uniform = ["坤", "兑", "乾"].every((gua) => Number(zones?.[gua]?.dominantShare ?? 0) >= 0.85);
      return uniform ? "白虎位（右侧）太空" : "";
    } },
  ] },

  /* ---------- 择像宜忌（生肖冲流年，按机器时钟直判） ---------- */
  obj_zodiac_clash_year: { variants: [
    { custom: ({ facts, currentYear }) => {
      const ZODIAC = { 鼠: "子", 牛: "丑", 虎: "寅", 兔: "卯", 龙: "辰", 蛇: "巳", 马: "午", 羊: "未", 猴: "申", 鸡: "酉", 狗: "戌", 猪: "亥" };
      const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
      const yearBranch = BRANCHES[(((Number(currentYear) - 4) % 12) + 12) % 12];
      for (const object of facts?.objects ?? []) {
        for (const [animal, branch] of Object.entries(ZODIAC)) {
          if (!object.name.includes(animal)) continue;
          if (BRANCHES[(BRANCHES.indexOf(branch) + 6) % 12] === yearBranch) {
            return `图中${animal}（${branch}）与${currentYear}年${yearBranch}支相冲`;
          }
        }
      }
      return "";
    } },
  ] },
};
