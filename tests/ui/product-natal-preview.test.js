import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBaziWorkspace, rebuildBaziWorkspaceTransit } from '../../js/application/baziWorkspace.js';
import { buildProductNatalPreview } from '../../js/ui/product/productNatalPreview.js';
import { buildProductNatalPortrait } from '../../js/ui/product/productNatalPortrait.js';

function sample(birthDate, birthTime, gender = 'male') {
  return buildBaziWorkspace({
    input: { birthDate, birthTime, gender, trueSolarTime: false, targetYear: 2026, selectedMonth: 10 },
  });
}

function topic(workspace, key) {
  return buildProductNatalPreview(workspace).topics.find(item => item.key === key);
}

test('旧原局摘要仍保留对应命盘的已确认落点', () => {
  const example = buildProductNatalPreview(sample('1971-10-03', '00:40'));
  const deliberate = buildProductNatalPreview(sample('1998-09-11', '00:30'));
  assert.equal(example.overview.length, 3);
  assert.match(example.overview[0], /月柱、日柱同见酉/);
  assert.match(example.overview[1], /把一件难事做稳.*时支子藏癸（食神）/);
  assert.match(example.overview[2], /认可你的手艺和最后怎么结算.*谁定范围/);
  assert.doesNotMatch(example.overview.join(''), /官印相生/);
  assert.match(deliberate.overview[0], /月柱与日柱同为辛酉/);
  assert.match(deliberate.overview[1], /先查资料.*晚一步出手/);
  assert.match(deliberate.overview[2], /小而完整的成品.*别人可以照着操作的清单/);
});

test('完整命盘固定显示同样六项画像，正文用短标题加白话', () => {
  const order = ['career', 'wealth', 'spouse', 'parents', 'friends', 'children'];
  const titles = ['工作方式', '收入与合作', '感情相处', '早年家庭', '朋友与同辈', '与晚辈相处'];
  for (const workspace of [
    sample('1971-10-03', '00:40'),
    sample('1998-09-11', '00:30'),
    sample('2001-07-18', '09:36'),
    sample('1984-03-21', '05:29'),
    sample('1983-02-01', '05:29'),
  ]) {
    const { topics } = buildProductNatalPreview(workspace);
    const keys = topics.map(item => item.key);
    assert.deepEqual(keys, order);
    assert.deepEqual(topics.map(item => item.title), titles);
    assert.equal(new Set(topics.map(item => item.text)).size, topics.length);
    for (const { title, headline, text, ruleId, basis, reflection } of topics) {
      assert.ok(title.trim() && headline.trim() && text.trim() && ruleId.trim());
      assert.notEqual(headline, title);
      assert.ok(basis.length && basis.every(item => typeof item === 'string' && item.trim()));
      assert.equal(reflection, undefined);
      assert.doesNotMatch(headline + text, /[？?]|回想一次|请核对|解读依据|断法|取法|^可观察|比劫|财星|食伤|正印|七杀|伤官|日干|日支|月干|时柱|六破|六合|伏吟/);
    }
  }
});

test('较少鲜明组合的命盘按月、日、年、时实际落点填满六项', () => {
  const sparse = sample('1988-03-09', '18:50');
  const pillars = sparse.baseBaziViewModel.pillars;
  const wealthGods = ['正财', '偏财'];
  assert.ok(pillars.every(pillar => !wealthGods.includes(pillar.stemTenGod) &&
    pillar.hiddenStems.every(item => !wealthGods.includes(item.tenGod))));
  const topics = new Map(buildProductNatalPreview(sparse).topics.map(item => [item.key, item]));
  for (const [key, ruleId, basis] of [
    ['wealth', 'wealth_baseline_output', '月支卯主气为食神'],
    ['spouse', 'spouse_seat_peer', '日支亥主气为劫财'],
    ['parents', 'family_year_officer', '年支辰主气为正官'],
    ['friends', 'friends_month_output', '月干乙为食神'],
    ['children', 'children_hour_resource', '时支酉主气为偏印'],
  ]) {
    assert.equal(topics.get(key)?.ruleId, ruleId);
    assert.deepEqual(topics.get(key)?.basis, [basis]);
  }
});

test('单一财星藏干用它自己的柱位和财星类别，未见明财也不会误用无财画像', () => {
  const wealthGods = ['正财', '偏财'];
  for (const [birthDate, birthTime, role, ruleId] of [
    ['2000-01-09', '12:00', '正财', 'wealth_steady'],
    ['2000-01-10', '13:30', '偏财', 'wealth_flexible'],
  ]) {
    const workspace = sample(birthDate, birthTime);
    const pillars = workspace.baseBaziViewModel.pillars;
    assert.ok(pillars.every(pillar => !wealthGods.includes(pillar.stemTenGod)));
    assert.deepEqual(pillars.flatMap(pillar => pillar.hiddenStems.filter(item => wealthGods.includes(item.tenGod))
      .map(item => [pillar.key, item.stem, item.tenGod])), [['month', '辛', role]]);
    const wealth = topic(workspace, 'wealth');
    assert.equal(wealth.ruleId, ruleId);
    assert.deepEqual(wealth.basis, ['月支丑藏辛（' + role + '）']);
  }
});

test('感情切换按日支实际合害，工作区分改做法和多头要求', () => {
  const harmony = sample('2001-07-18', '09:36');
  const harm = sample('1995-06-22', '14:00', 'female');
  const pushAndRules = sample('2004-12-28', '12:00', 'female');
  const positionFallback = sample('1991-05-21', '05:29');
  const together = topic(harmony, 'spouse');
  const misunderstanding = topic(harm, 'spouse');
  assert.match(together.basis.join('，'), /月柱乙未与日柱壬午见地支六合/);
  assert.match(misunderstanding.basis.join('，'), /年柱乙亥与日柱甲申见地支六害/);
  assert.notEqual(together.ruleId, misunderstanding.ruleId);
  assert.notEqual(together.text, misunderstanding.text);
  assert.notEqual(topic(harmony, 'career').text, topic(pushAndRules, 'career').text);
  assert.equal(harmony.baseBaziViewModel.pillars.find(pillar => pillar.key === 'hour').stemTenGod, '伤官');
  assert.match(topic(harmony, 'career').basis.join('，'), /伤官/);
  assert.match(topic(positionFallback, 'career').basis.join('，'), /月干|月支/);
});

test('感情候选里的伏吟不能挤掉能解释的日主合星，日支本气也可独立成卡', () => {
  const competing = sample('1979-09-02', '13:30');
  assert.ok(competing.chart.relations.some(relation =>
    relation.type === '伏吟' && relation.pillars.includes('日柱')));
  assert.ok(competing.chart.relations.some(relation =>
    relation.type === '天干五合' && relation.members.includes('壬') && relation.members.includes('丁')
      && relation.pillars.includes('日柱')));
  const reachable = topic(competing, 'spouse');
  assert.equal(reachable?.ruleId, 'spouse_combine_stem');
  assert.match(reachable.basis.join('，'), /日柱壬申与时柱丁未见天干五合/);

  const seatOnly = sample('1981-03-13', '05:29');
  assert.equal(seatOnly.baseBaziViewModel.pillars.find(pillar => pillar.key === 'day').branchMainTenGod, '偏财');
  const seat = topic(seatOnly, 'spouse');
  assert.ok(seat?.text);
  assert.match(seat.basis.join('，'), /日支.*偏财|偏财.*日支/);
  assert.notEqual(seat.ruleId, reachable.ruleId);
});

test('子女晚辈要核对时支牵动的不同柱位，同一对冲的两种名称只算一处', () => {
  const repeatedTags = sample('2000-02-24', '12:00');
  const hourClashes = repeatedTags.chart.relations.filter(relation =>
    /冲/.test(relation.type) && relation.pillars.includes('时柱'));
  assert.ok(hourClashes.some(relation => relation.type === '地支六冲'));
  assert.ok(hourClashes.some(relation => relation.type === '天克地冲'));
  assert.deepEqual([...new Set(hourClashes.flatMap(relation => relation.pillars).filter(pillar => pillar !== '时柱'))], ['日柱']);
  const ordinary = topic(repeatedTags, 'children');
  assert.equal(ordinary?.ruleId, 'children_hour_wealth');
  assert.deepEqual(ordinary.basis, ['时支午主气为正财']);
  assert.doesNotMatch(ordinary.headline + ordinary.text, /两处|两头|两个柱位/);

  const separatePartners = sample('1971-10-03', '00:40');
  const backed = topic(separatePartners, 'children');
  assert.equal(backed?.ruleId, 'children_multiple_contacts');
  assert.deepEqual(backed.basis, ['月柱丁酉与时柱戊子见地支六破', '日柱辛酉与时柱戊子见地支六破']);
});

test('收入写同辈与分账时朋友卡改用独立角度，仍保留朋友画像', () => {
  const shared = sample('1971-10-03', '00:40');
  const sharedWealth = topic(shared, 'wealth');
  const distinctFriend = topic(shared, 'friends');
  assert.match(sharedWealth.ruleId, /^wealth_peer_/);
  assert.match(distinctFriend.ruleId, /^friends_month_/);
  assert.notEqual(distinctFriend.text, sharedWealth.text);
  assert.equal(topic(shared, 'self'), undefined);

  const independentlyPrepared = sample('1998-09-11', '00:30');
  assert.notEqual(topic(independentlyPrepared, 'wealth').ruleId, sharedWealth.ruleId);
  assert.notEqual(topic(independentlyPrepared, 'wealth').text, sharedWealth.text);
  const monthFriend = topic(independentlyPrepared, 'friends');
  assert.equal(monthFriend.ruleId, 'friends_month_peer');
  assert.deepEqual(monthFriend.basis, ['月支酉主气为比肩']);

  const independent = sample('1993-03-23', '00:30');
  const friend = topic(independent, 'friends');
  assert.equal(friend?.ruleId, 'friends_peer');
  assert.ok(friend.basis.length);
  assert.equal(topic(independent, 'wealth').ruleId, 'wealth_baseline_output');
});

test('切换岁运不改变分项画像，未知出生时间不使用计算器补出的时柱', () => {
  const full = sample('1998-09-11', '00:30');
  const switched = rebuildBaziWorkspaceTransit({ workspace: full, input: { targetYear: 2029, selectedMonth: 11 } });
  assert.deepEqual(buildProductNatalPreview(switched), buildProductNatalPreview(full));
  assert.deepEqual(buildProductNatalPreview({}), { overview: [], topics: [] });
  for (const birthTime of ['', undefined]) {
    const partial = sample('1998-09-11', birthTime);
    assert.ok(partial.chart.pillars.hour.label);
    assert.deepEqual(buildProductNatalPreview(partial), { overview: [], topics: [] });
  }
});

test('原局总览先讲具体的人，同为辛酉日和酉月也能区分', () => {
  const active = sample('1971-10-03', '00:40');
  const deliberate = sample('1998-09-11', '00:30');
  const otherSeason = sample('2000-07-02', '12:00');
  const [a, b, c] = [active, deliberate, otherSeason].map(buildProductNatalPortrait);
  assert.equal(active.chart.pillars.day.label, deliberate.chart.pillars.day.label);
  assert.equal(active.chart.pillars.month.branch, deliberate.chart.pillars.month.branch);
  assert.match(a.headline, /自己的判断.*一点急劲/);
  assert.match(b.headline, /慢热、有分寸.*很有主见/);
  for (const portrait of [a, b, c]) {
    assert.deepEqual(portrait.rows.map(row => row.key), ['temperament', 'personality', 'rhythm']);
    assert.ok(portrait.check);
    for (const { text, basis } of portrait.rows) {
      assert.ok(text && basis.length);
      assert.doesNotMatch(text, /比肩|正印|七杀|六破|六合|病症|器官|一定|必定|绝对|必然/);
      assert.doesNotMatch(text, /比如|例如|建议|先把|去散个步/);
    }
  }
  assert.match(a.rows[0].text, /说话常先讲重点.*语气也容易变得更直接/);
  assert.match(a.rows[0].basis.join(''), /月干丁为七杀/);
  assert.match(b.rows[1].text, /别人的意见.*道理讲得通/);
  assert.match(b.rows[1].basis.join(''), /年干戊为正印.*时干戊为正印/);
  assert.match(a.rows[2].text, /语速也容易跟着变快.*没个准信/);
  assert.match(b.rows[2].text, /当下多半不说.*回想细节.*说好的事一改再改/);
  assert.match(c.rows[2].basis.join(''), /年支辰与日支酉见地支六合/);
  assert.doesNotMatch(c.rows[2].basis.join(''), /六破/);
  const changedYear = rebuildBaziWorkspaceTransit({ workspace: deliberate, input: { targetYear: 2029, selectedMonth: 2 } });
  assert.deepEqual(buildProductNatalPortrait(changedYear), b);
  assert.equal(buildProductNatalPortrait(sample('1998-09-11', '')), null);
});

test('情绪补充取实际匹配的日支关系，冲合并存时不按列表顺序挑选', () => {
  const deliberate = sample('1998-09-11', '00:30');
  const contacts = deliberate.chart.relations.filter(relation =>
    relation.type !== '地支六破' || !relation.pillars.includes('日柱'));
  const withoutDayBreak = { ...deliberate, chart: { ...deliberate.chart, relations: contacts } };
  const careful = buildProductNatalPortrait(withoutDayBreak).rows.at(-1);
  assert.doesNotMatch(careful.text, /说好的事一改再改/);
  assert.doesNotMatch(careful.basis.join('，'), /地支六破/);

  const mixed = sample('2000-01-07', '12:00');
  const related = mixed.chart.relations.filter(relation => relation.pillars.includes('日柱'));
  assert.ok(related.some(relation => relation.type === '地支六合'));
  assert.ok(related.some(relation => relation.type === '地支六冲'));
  const before = buildProductNatalPortrait(mixed);
  const reordered = { ...mixed, chart: { ...mixed.chart, relations: [...mixed.chart.relations].reverse() } };
  assert.deepEqual(buildProductNatalPortrait(reordered), before);
  assert.doesNotMatch(before.rows.at(-1).basis.join('，'), /地支(?:六合|六冲|相刑)/);
});
