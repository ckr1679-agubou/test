import Link from "next/link";

const cardBase =
  "rounded-2xl border border-white/10 bg-panelSoft/70 p-7 shadow-neon backdrop-blur transition hover:border-accent/40";

export function HomePage() {
  return (
    <div className="space-y-8">
      <section className={cardBase}>
        <p className="text-sm tracking-wide text-textSub">Welcome</p>
        <h2 className="mt-2 text-3xl font-semibold">AIChan</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-textSub">
          AI開発のワークフローを学びながら、学習内容と進捗を見える化するためのベース画面です。
          まずは「何を学ぶか」「どこまで進んだか」を記録する導線を整えています。
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <article className={cardBase}>
          <h3 className="text-xl font-medium">学習ワークフロー全体</h3>
          <p className="mt-3 text-textSub">テーマ選定 → 調査 → 実装 → ふりかえりの流れを俯瞰するエリア。</p>
        </article>

        <article className={cardBase}>
          <h3 className="text-xl font-medium">最近の記録</h3>
          <p className="mt-3 text-textSub">直近で取り組んだトピックや作業ログを表示予定（今回は静的表示）。</p>
        </article>

        <article className={cardBase}>
          <h3 className="text-xl font-medium">進捗率</h3>
          <p className="mt-3 text-textSub">現在の達成度を可視化する指標を表示予定（今回は静的表示）。</p>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Link href="/terms" className={`${cardBase} block`}>
          <h3 className="text-xl font-medium">用語一覧ページへ</h3>
          <p className="mt-3 text-textSub">AI学習で登場する用語をまとめるページへ移動します。</p>
        </Link>

        <Link href="/records" className={`${cardBase} block`}>
          <h3 className="text-xl font-medium">学習記録ページへ</h3>
          <p className="mt-3 text-textSub">日々の学習メモや進捗履歴を管理するページへ移動します。</p>
        </Link>
      </section>
    </div>
  );
}
