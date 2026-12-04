import { useState } from 'react';
import { Text, View } from 'react-native';

import { COLORS } from '../../constants/theme';
import type { ExtractedDrug } from '../../lib/pharmacyApi';
import { matchDrug, needQuantity, shortProductName, VERDICT_LABELS, type DrugMatch } from '../../lib/stock/match';
import { SUPPLY_LABELS, SUPPLY_PLAIN, type RealIndex } from '../../lib/stock/realdata';
import type { SavedStock } from '../../lib/stock/stockStore';
import { ph } from './pharmacyUi';

const VERDICT_COLOR = { ok: COLORS.primary, short: '#B7791F', none: COLORS.danger, unknown: COLORS.textMuted } as const;
const NAMES_SHOWN = 3;

function statusStyle(status: number) {
  return { color: status === 0 ? COLORS.primary : status === 4 ? COLORS.danger : '#B7791F', fontWeight: '700' as const };
}

// The official status (coloured) followed by what it means in plain words.
function Status({ status }: { status: number }) {
  return (
    <>
      <Text style={statusStyle(status)}>{SUPPLY_LABELS[status]}</Text>
      {`　${SUPPLY_PLAIN[status]}`}
    </>
  );
}

// ① the prescribed product's supply status and ② which other makers' products ship normally, in three short lines
// so one medicine fits a phone screen without scrolling sideways. The pharmacy's own stock comes first in the list.
// Past NAMES_SHOWN names, 「ほか N件を表示」 opens the rest.
function SupplyLines({ m }: { m: DrugMatch }) {
  const [showAll, setShowAll] = useState(false);
  const normal = m.others.filter((o) => o.status === 0);
  const limited = m.others.filter((o) => o.status !== 0);
  const what = m.prescribed ? '他メーカー品' : '製品';
  const hidden = normal.length - NAMES_SHOWN;
  return (
    <>
      {m.prescribed && (
        <Text style={ph.small}>
          処方薬の出荷：<Status status={m.prescribed.status} />
        </Text>
      )}
      {limited
        .filter((o) => o.inStock)
        .map((o, i) => (
          <Text key={i} style={ph.small}>
            在庫品の出荷：{shortProductName(o.name)} <Status status={o.status} />
          </Text>
        ))}
      {m.others.length === 0 ? (
        <Text style={ph.small}>同じ成分・剤形・規格の他メーカー品はありません</Text>
      ) : normal.length === 0 ? (
        <Text style={[ph.small, statusStyle(1)]}>
          通常出荷の{what}はありません（限定出荷・供給停止 {limited.length}件）
        </Text>
      ) : (
        <Text style={ph.small}>
          通常出荷の{what} {normal.length}件：
          {(showAll ? normal : normal.slice(0, NAMES_SHOWN))
            .map((o) => shortProductName(o.name) + (o.inStock ? '（在庫あり）' : ''))
            .join('、')}
          {hidden > 0 && (
            <Text
              accessibilityRole="button"
              style={{ color: COLORS.accent, fontWeight: '700' }}
              onPress={() => setShowAll((v) => !v)}
            >
              {showAll ? '　閉じる' : `　ほか${hidden}件を表示`}
            </Text>
          )}
          {limited.length > 0 ? `　／　限定出荷・供給停止 ${limited.length}件` : ''}
        </Text>
      )}
    </>
  );
}

// The medicines the AI read, each matched against the stock CSV (kept in this browser) and the MHLW supply data.
// Shared by a patient's intake (app/pharmacy/intake.tsx) and the walk-in check (app/pharmacy/check.tsx).
export function DrugStockList({ drugs, index, stock }: { drugs: ExtractedDrug[]; index: RealIndex | null; stock: SavedStock | null }) {
  return (
    <>
      {drugs.map((d, i) => {
        const m = index ? matchDrug(d, index, stock?.rows ?? null) : null;
        const need = needQuantity(d);
        return (
          <View key={i} style={{ borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 8, gap: 2 }}>
            <View style={[ph.row, { justifyContent: 'space-between' }]}>
              <Text style={[ph.body, { fontWeight: '700', flexShrink: 1 }]}>
                {d.generic ? '【般】' : ''}
                {d.name}
              </Text>
              {m && stock && <Text style={{ color: VERDICT_COLOR[m.verdict], fontWeight: '800' }}>{VERDICT_LABELS[m.verdict]}</Text>}
            </View>
            <Text style={ph.small}>{d.rawText}</Text>
            <Text style={ph.small}>
              必要量：{need === null ? '—' : `${need}${d.unit}`}
              {m && m.stockQty !== null ? `　在庫：${m.stockQty}${d.unit}` : ''}
              {m && m.stockNames.length > 0 ? `（${m.stockNames.join('、')}）` : ''}
            </Text>
            {m && m.groupSize > 0 && <SupplyLines m={m} />}
            {m && m.groupSize === 0 && <Text style={ph.small}>照合用データにない薬です（外用薬・注射薬など）。目で確認してください。</Text>}
          </View>
        );
      })}
      {index && <Text style={ph.small}>照合用データ：厚労省 薬価基準（{index.asof.yakka}）・供給状況（{index.asof.supply}現在）</Text>}
    </>
  );
}
