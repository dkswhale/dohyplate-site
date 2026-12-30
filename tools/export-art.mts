// 픽셀 벨트 게임 데이터로 사이트의 art.json과 puzzles.json을 만든다. 게임 그림·주민·팔레트가 바뀌면 다시 실행한다.
// 실행: pixel-belt 저장소에서 `npx tsx ../../dohyplate-site/tools/export-art.mts ../../dohyplate-site/art.json`
import { strict as assert } from 'node:assert';
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
const pb = resolve(process.cwd(), 'src/data');
const { PALETTE, CHAPTERS } = await import(resolve(pb, 'chapters.ts'));
const { RESIDENTS, BELTY_LOOKS } = await import(resolve(pb, 'cosmetics.ts'));
// 첫 화면 장면에 돌아가며 나오는 그림. 장 id → 그림 이름
const PICK: Record<string, string[]> = {
  harbor: ['물고기', '게', '돛단배', '문어', '고래', '등대'],
  fruit: ['사과', '포도', '수박 단면', '딸기', '키위 단면'],
  winter: ['눈사람', '펭귄'],
};
const pictures = CHAPTERS.flatMap((c: any) => c.levels.filter((l: any) => PICK[c.id]?.includes(l.name)).map((l: any) => ({ name: l.name, chapter: c.name, art: l.art })));
const game = (file: string) => import(resolve('src', file + '.ts'));
const { en } = await game('i18n/content/en');
const { stationPoint } = await game('ui/render');
const { stationCount } = await game('core/engine');
const { SHOOTER } = await game('ui/sprites');
const { ko } = await game('i18n/ko');
const { en: words } = await game('i18n/en');
const { LAST_SLOT, PRACTICE, moves, startChallenge, candidate, replay } = await game('challenge');
const out = { palette: PALETTE, belty: BELTY_LOOKS[0].art, residents: RESIDENTS.map((r: any) => ({ id: r.id, name: r.name, en: en.residents[r.id].name, art: r.art })), pictures };
assert.equal(CHAPTERS.length, 40);
assert.equal(CHAPTERS.flatMap((c: any) => c.levels).length, 600);
assert.equal(out.residents.length, 77);
assert.equal(pictures.length, 13);
assert(out.residents.every((r: any) => r.en));

// 각 순서의 명중과 복귀는 같은 게임 엔진으로 계산한다. 판의 일부와 재생에 쓰는 정보만 공개한다.
function problem(task: { li: number; goal: number }, cases: number) {
  const s = startChallenge(task);
  const rows = s.grid.map((row: any[]) => row.map(cell => cell?.color ?? '.').join(''));
  const options = [...moves, 'slot'].filter(move => candidate(s, move));
  const chip = (sh: any) => ({ color: sh.color, ammo: sh.ammo, ko: ko.color[sh.color], en: words.color[sh.color] });
  const queue = options.map(move => ({
    move, first: chip(candidate(s, move)), next: candidate(s, move, move) ? chip(candidate(s, move, move)) : null,
  }));
  const results: Record<string, any> = {};
  for (const a of options) for (const b of options) {
    const second = candidate(s, b, a);
    if (!second) continue;
    const state = startChallenge(task);
    const ids = [candidate(s, a).id, second.id];
    const frames = replay(state, task, [a, b]);
    const hits = [];
    const paths = [[], []] as number[][];
    let frame = frames.next(), tick = 0;
    while (!frame.done) {
      assert(tick < 70);
      for (const e of frame.value) if (e.type === 'shot') hits.push([tick, e.r, e.c, e.station]);
      for (const sh of state.belt) paths[ids.indexOf(sh.id)].push(tick);
      tick++;
      frame = frames.next();
    }
    assert.equal(hits.length, frame.value.cleared);
    results[`${a}-${b}`] = {
      ...frame.value, hits, duration: tick, overflow: !!state.overflow,
      rides: paths.map(path => [path[0], path.length]),
    };
  }
  assert.equal(Object.keys(results).length, cases);
  const geometry = { n: s.n, s: 1, gx: 1.9, gy: 1.9, m: 1.15 };
  const path = Array.from({ length: stationCount(s) }, (_, i) => stationPoint(geometry, i).map((x: number) => +x.toFixed(3)));
  return { rows, path, goal: task.goal, slots: s.slots.length, empty: s.slots.filter((x: any) => !x).length, queue, results };
}
const seagull = problem(PRACTICE.find((p: any) => p.li === 2), 9);
const sailboat = problem(LAST_SLOT, 14);
assert(seagull.results['0-0'].success && seagull.results['0-0'].cleared === 9);
assert.equal(sailboat.rows.join('').replaceAll('.', '').length, 47);
assert(sailboat.results['slot-0'].success && sailboat.results['0-slot'].success);
writeFileSync(process.argv[2], JSON.stringify(out));
writeFileSync(resolve(dirname(process.argv[2]), 'puzzles.json'), JSON.stringify({ shooter: SHOOTER, seagull, 'last-slot-v1': sailboat }));
console.log(`그림 ${pictures.length}개, 주민 ${out.residents.length}명`);
