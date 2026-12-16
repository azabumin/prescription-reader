import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

import { staticPageStyles as s } from '../components/staticPageStyles';
import { COLORS, SPACING } from '../constants/theme';
import { BRAND } from '../lib/seo';

// Public page for pharmacies (indexable): what plans A / B / A+B do. Japanese only, whatever language the app is set
// to. Describes only what is live in app/pharmacy/plan.tsx + check.tsx (lib/pharmacyPlan.ts). No prices yet.

const CONTACT_EMAIL = 'azabumin@gmail.com'; // same as app/tokushoho.tsx
const CONTACT_TEL = '080-3155-5076';
const MAIL_SUBJECT = encodeURIComponent(`${BRAND}（薬局向け）について`);

// 12月 無料お試しキャンペーン（2026-11-29、オーナー承認。11-28 のモニター薬局募集（旧条件）から置き換え）.
// Keep the wording identical to the SNS campaign copy in
// MY_PROJECT\처방전도우미\薬局在庫照合_提案\SNS宣伝\2026-11-29_12月無料お試しキャンペーン\ and to the Google Form
// (the owner edits the form by hand). Keep this box until at least 2027-03-31: 2-month monitors and referral
// extensions (+1 month) run past January. Rewrite or remove it after that.
const CAMPAIGN_FORM_URL = 'https://forms.gle/AKiL1WFNqMc2YDPt9';
const CAMPAIGN_TERMS: string[] = [
  '12月中のお申し込みで、利用開始から30日間無料（A・B・A+B すべての機能）',
  'モニター薬局（先着10薬局）は2か月無料（使ってみたご感想・評価にご協力いただける薬局様）',
  'ご紹介特典：紹介した薬局・紹介された薬局のどちらも＋1か月無料',
  'カード登録なし・自動で課金されることはありません',
];
const CAMPAIGN_NOTES: string[] = [
  '※お申し込み順にご案内します。',
  '※無料期間中の処方箋のAI読み取りは月300枚までです。',
  '※正式な料金は、決まり次第、事前にお知らせします。',
];

// note article (2026-12-08) reporting the plain-language supply wording, made from a pharmacist's demo feedback. Her
// quote and name are approved for that article ONLY — link to it here, never copy her words or name onto this page
// without asking her again (see SNS投稿_案内ページ文案_デモ改善報告_ja.md in the campaign folder).
const SUPPLY_WORDING_NOTE_URL = 'https://note.com/rxhelper_jp/n/nbf002e6a351c';

type Plan = {
  heading: string;
  lead: string;
  points: string[];
  footnote?: { text: string; linkLabel: string; href: `https://${string}` };
};

const PLANS: Plan[] = [
  {
    heading: 'プランA　窓口の処方箋チェック',
    lead: '処方箋を受けたその場で、処方薬と他メーカー品の出荷状況を確認できます。在庫との照合は、必要な薬局だけ使えます。',
    points: [
      '患者さんが窓口に出した処方箋（原本）を、受付のタブレットで撮影するか、スキャナで取り込みます（2枚まで）。出荷状況を調べるためだけの撮影なので、お名前や保険者番号などの欄は隠してもかまいません（処方欄は隠さないでください）。',
      'AIが薬の名前を読み取り、薬ごとに、処方薬の出荷状況（通常出荷・限定出荷・供給停止）と、同じ成分・剤形・規格の他メーカー品のうち通常出荷の製品をメーカー名で表示します。',
      '出荷状況には、「出荷はあるが、注文しても数量が限られる」（限定出荷）のような、ひとことの言い換えを添えます（厚生労働省の定義にもとづく言い換えです）。',
      '出荷状況は厚生労働省の公表データにもとづき、データの日付を画面に表示します（内服薬が対象）。',
      '在庫の照合は任意です。在庫CSV（薬品名と在庫数）を読み込むと、「在庫あり／不足／在庫なし」もあわせて表示します。在庫CSVの更新は手動で、レセコンとの自動連携はありません。',
      'AIで読み取る前に、患者さんに了承を確認する手順があります。',
      '処方箋の画像は、薬の読み取りのためだけに米国のAIサービス（Anthropic社）に送ります。当方のサーバーには、画像も読み取り結果も保存しません。',
    ],
    footnote: {
      text: '出荷状況の言い換えは、デモをご覧いただいた現役の薬剤師の方のご意見をもとに加えました。',
      linkLabel: 'noteでのご報告を読む',
      href: SUPPLY_WORDING_NOTE_URL,
    },
  },
  {
    heading: 'プランB　外国籍の患者さんの初回問診',
    lead: '患者さんが記入した初回問診を、薬局では日本語で確認できます。使い方は2通りです。',
    points: [
      '① QRコードから送信：患者さんがQRコードから、処方箋の写真と初回問診の答えを送ります（患者さんの登録は不要）。処方箋は、お名前・保険者番号を含めた全体を撮って送っていただき、受け取りの希望時刻も選べます。来局前に準備を始められます（お渡しは原本を確認してから）。薬局の受付画面に日本語の問診票で届き、返信できます。',
      '② 「薬局で見せるメモ」：患者さんが、アレルギーや持病、飲んでいるお薬などを入力したメモ画面を窓口で見せます。内容は日本語で表示されます。この方法では何も送信されません。',
      '薬局からの返信は、患者さんが選んだ言語に翻訳されて届きます。',
      '窓口に置くQRコードのチラシは、受付画面から印刷できます。',
      'プランBには、薬の読み取りと在庫照合はありません。',
    ],
  },
  {
    heading: 'プランA+B　AとBの両方',
    lead: 'AとBの機能を、1つの受付画面で使います。',
    points: ['患者さんから送られてきた処方箋も、AIが薬を読み取り、出荷状況を表示します（在庫CSVを読み込んでいれば、在庫とも照合します）。'],
  },
];

const COMMON: string[] = [
  'レセコンのPCではなく、受付のPC・タブレットのブラウザで使います。',
  '在庫CSVを使う場合も、ブラウザの中だけで照合し、サーバーには送りません。',
  'AIの読み取りと照合の結果は参考情報です。調剤・疑義照会などの判断は、薬剤師が処方箋の原本で行ってください。',
  '患者さんから届いたデータは、受付画面で「完了」にした時点、または7日後に当方のサーバーから削除されます。',
  // Anthropic Commercial Terms (B. Customer Content) + Privacy Center retention article, checked 2026-12-13
  'AIに送った内容が、AIの学習に使われることはありません（Anthropic社の商用利用規約で定められています）。Anthropic社に送られた内容は、通常30日以内に自動で削除されます（利用規定への違反が疑われる場合や、法令で必要な場合を除きます）。',
  'プランは、あとから受付画面でいつでも変更できます。',
];

const STEPS: string[] = [
  '下記のお問い合わせ先にご連絡ください。',
  '薬局用の登録リンクをお送りします。パスワードを設定して、受付画面にログインします。',
  '最初のログインで、A・B・A+Bの中からプランを選びます。',
];

const LANGS = '日本語・英語・中国語・韓国語・ベトナム語・インドネシア語・タガログ語・タイ語・ミャンマー語・ネパール語・ポルトガル語';

function Bullets({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return (
    <View style={st.list}>
      {items.map((item, i) => (
        <Text key={i} style={[s.body, st.item]}>
          {numbered ? `${i + 1}. ` : /^[①②]/.test(item) ? '' : '・'}
          {item}
        </Text>
      ))}
    </View>
  );
}

function H2({ children }: { children: string }) {
  return (
    <Text style={st.h2} role="heading" aria-level={2}>
      {children}
    </Text>
  );
}

export default function ForPharmacyScreen() {
  return (
    <ScrollView contentContainerStyle={s.container}>
      <Link href="/" style={s.backLink}>
        ← {BRAND}に戻る
      </Link>

      <View style={s.langBlock}>
        <Text style={s.pageTitle} role="heading">
          <Text style={st.brand}>
            {BRAND}
            {'\n'}
          </Text>
          薬局の方へ
        </Text>
        <Text style={s.body}>
          {BRAND}には、患者さんにお薬の説明を表示する機能のほかに、薬局の受付で使う機能があります。使いたい機能に合わせて、A・B・A+Bの3つのプランから選べます。
        </Text>
      </View>

      <View style={[s.langBlock, st.study]}>
        <H2>12月 無料お試しキャンペーン</H2>
        <Bullets items={CAMPAIGN_TERMS} />
        <Link href={CAMPAIGN_FORM_URL} target="_blank" rel="noopener noreferrer" style={st.cta}>
          お申し込みフォーム
        </Link>
        <View style={st.notes}>
          {CAMPAIGN_NOTES.map((n) => (
            <Text key={n} style={s.muted}>
              {n}
            </Text>
          ))}
        </View>
        <Text style={[s.muted, st.note]}>
          Googleフォームが新しいタブで開きます。フォームには、患者さんの個人情報を入力しないでください。フォームを使わずに、下記のお問い合わせ先へご連絡いただいてもかまいません。
        </Text>
      </View>

      {PLANS.map((p) => (
        <View key={p.heading} style={s.langBlock}>
          <H2>{p.heading}</H2>
          <Text style={s.body}>{p.lead}</Text>
          <Bullets items={p.points} />
          {p.footnote && (
            <Text style={[s.muted, st.note]}>
              {p.footnote.text}
              <Link href={p.footnote.href} target="_blank" rel="noopener noreferrer" style={st.link}>
                {p.footnote.linkLabel}
              </Link>
            </Text>
          )}
        </View>
      ))}
      <Text style={[s.muted, st.langs]}>対応言語（11言語）：{LANGS}</Text>

      <View style={s.langBlock}>
        <H2>共通のしくみ</H2>
        <Bullets items={COMMON} />
      </View>

      <View style={s.langBlock}>
        <H2>はじめ方</H2>
        <Bullets items={STEPS} numbered />
        <Text style={[s.muted, st.note]}>導入のご相談・ご利用条件についても、お気軽にお問い合わせください。</Text>
      </View>

      <View style={s.langBlock}>
        <H2>お問い合わせ</H2>
        <Text style={s.body}>運営：株式会社Priamos（{BRAND}）</Text>
        <Text style={s.body}>
          メール：
          <Link href={`mailto:${CONTACT_EMAIL}?subject=${MAIL_SUBJECT}`} style={st.link}>
            {CONTACT_EMAIL}
          </Link>
        </Text>
        <Text style={s.body}>電話：{CONTACT_TEL}</Text>
        <Link href="/tokushoho" style={[st.link, st.note]}>
          特定商取引法に基づく表記
        </Link>
      </View>

      <Text style={[s.muted, st.footer]}>
        登録済みの薬局の方：
        <Link href="/pharmacy/login" style={st.link}>
          受付画面にログイン
        </Link>
      </Text>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  brand: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
  h2: { fontSize: 17, fontWeight: '800', color: COLORS.primaryDark, marginBottom: SPACING.xs },
  list: { marginTop: SPACING.sm, gap: SPACING.xs },
  item: { paddingLeft: 2 },
  note: { marginTop: SPACING.sm },
  notes: { marginTop: SPACING.sm, gap: 2 },
  langs: { marginTop: -SPACING.sm, marginBottom: SPACING.lg, paddingHorizontal: SPACING.xs },
  link: { color: COLORS.accent, fontWeight: '600', textDecorationLine: 'underline' },
  footer: { textAlign: 'center', marginBottom: SPACING.xl },
  study: { borderColor: COLORS.primary, borderWidth: 2 },
  cta: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.primary,
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    paddingVertical: SPACING.sm + 4,
    paddingHorizontal: SPACING.md,
    borderRadius: 12,
    overflow: 'hidden',
  },
});
