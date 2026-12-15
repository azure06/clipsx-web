import { documentationConfig } from '@/config/site';
import type { Locale } from '@/i18n/config';
import { l, pick, type Localized } from './marketing';
import { clipboardRecovery } from './blog-recovery';
import { localMessageRewrite } from './blog-rewrite';

export type BlogLink = { label: Localized; href: string };
export type BlogFlow = {
  caption: Localized;
  steps: { title: Localized; detail: Localized; icon: 'clipboard' | 'search' | 'model' | 'check' }[];
  note: Localized;
};
export type BlogTable = { caption: Localized; headers: Localized[]; rows: Localized[][] };
export type BlogImage = { src: string; width: number; height: number; alt: Localized; caption: Localized };
export type BlogRewriteExample = { caption: Localized; before: Localized; after: Localized; note: Localized };
export type BlogSection = {
  id: string;
  title: Localized;
  paragraphs: Localized[];
  list?: { ordered?: boolean; items: Localized[] };
  table?: BlogTable;
  image?: BlogImage;
  rewriteExample?: BlogRewriteExample;
  details?: { summary: Localized; paragraphs: Localized[] };
  links?: BlogLink[];
};
export const blogCategories = {
  guides: l('Guides', 'ガイド'),
  ai: l('AI & automation', 'AI・自動化'),
  comparisons: l('Comparisons', '比較'),
  privacy: l('Privacy', 'プライバシー'),
  extensions: l('Extensions', '拡張機能'),
};

export type BlogPost = {
  category: keyof typeof blogCategories;
  slug: string;
  title: Localized;
  excerpt: Localized;
  description: Localized;
  topic: Localized;
  date: string;
  modifiedDate?: string;
  takeaway: Localized;
  overview?: BlogFlow;
  image: BlogImage;
  sections: BlogSection[];
  resources: BlogLink[];
};

const localFirst: BlogPost = {
  category: 'privacy',
  slug: 'local-first-is-a-data-boundary', date: '2026-09-06',
  topic: l('Privacy', 'プライバシー'),
  title: l('Local-first is a data boundary, not a badge', 'ローカルファーストは飾りではなくデータ境界'),
  excerpt: l('See what stays on your device and what changes when you connect a service.', '端末に残るデータと、外部サービスとの連携で変わる点を解説します。'),
  description: l('What stays on your device, what an optional account changes, and what to check before connecting a service.', '端末内に残るデータ、任意アカウントの役割、外部サービスを接続する前に確認したいこと。'),
  takeaway: l('Capture, search, and reuse clips without an account. Optional connections have their own data boundaries; choosing them should be a separate decision.', 'アカウントなしで保存・検索・再利用できます。任意の接続先にはそれぞれデータの境界があり、利用するかどうかを個別に選ぶことが大切です。'),
  image: { src: '/images/blog/local-first.webp', width: 1600, height: 900,
    alt: l('Clipboard cards inside a laptop, with separate optional connections outside it.', 'ノートパソコン内のクリップと、その外側に分かれた任意の接続先。'),
    caption: l('Conceptual illustration: local history and optional services are different data paths.', '概念図：端末内の履歴と任意サービスは、別々のデータ経路です。') },
  sections: [
    { id: 'why-the-boundary-matters', title: l('Your clipboard is your working memory', 'クリップボードは作業中の記憶そのもの'), paragraphs: [
      l('Every single day, your clipboard handles high-velocity secrets. You copy production database credentials, customer support conversations containing personal addresses, private API tokens, and sensitive internal Slack messages. Keeping this material easily retrievable accelerates your daily workflow, but it also creates a repository of high-value data. The question is not whether this history is useful, but where that history lives and who has access to it.', 'クリップボードには日々、極めて機密性の高い情報が集まります。DBの接続パスワード、顧客の問い合わせ、APIトークン、社内のプライベートなやり取り。これらを後から探せる利便性は作業効率を劇的に高めますが、同時に重要なデータ資産の集積場所にもなります。問題は履歴の有用性ではなく、それがどこに保存され、誰が閲覧できるのかという点です。'),
      l('In ClipsX, “local-first” is an architectural boundary, not a marketing slogan. Your clipboard history is owned and stored entirely on your local machine by the desktop application. You do not need to create an account, enter an email, or connect to a cloud service to capture, search, or reuse clips. The core workflow operates completely offline from day one, ensuring your working memory stays on your hardware.', 'ClipsX において「ローカルファースト」はマーケティングの標語ではなく、明確なデータ境界の設計です。クリップボード履歴はデスクトップアプリが端末内だけで保持・管理します。保存、検索、再利用にアカウント登録やメールアドレス、クラウド連携は一切不要です。最も重要な作業の記憶を、物理的に自分の端末内に留めます。'),
    ] },
    { id: 'what-stays-local', title: l('What stays strictly on your machine', '端末内に留まるデータとその境界'), paragraphs: [
      l('Captured clipboard snippets, personal notes, tags, OCR text, and semantic search indexes never touch cloud servers. When you run search or build text embeddings, those derived representations stay on your local disk. ClipsX does not maintain a shadow cloud copy of your history. Model configurations, local inference paths, and extension permission grants are also pinned strictly to your physical device rather than roaming across devices.', '保存したクリップ、手動のメモやタグ、OCRで抽出した文字、検索用の埋め込みインデックスはクラウドへ送信されません。検索用データは端末内で生成・管理され、履歴の複製が外部に作られることはありません。モデルの接続先や権限の許可設定も、端末ごとの環境として独立して保持されます。'),
      l('Local storage provides physical isolation, but it does not replace operational hygiene. Local-first is not an automatic cloud backup, nor does it protect your files if someone gains administrative access to your physical workstation. Use your operating system’s disk encryption (such as FileVault or BitLocker) and maintain independent, controlled backups of essential documents. Clipboard history is an index for retrieval, not an archive for permanent storage.', '端末内での保管は物理的な隔離を提供しますが、運用上の安全管理を代替するものではありません。ローカル保存は自動バックアップの保証ではなく、端末自体へ不正アクセスされた場合の万能な盾でもありません。OSのディスク暗号化を活用し、重要なデータは独立したバックアップを確保してください。履歴は作業の参照点であり、唯一の保管庫ではありません。'),
    ] },
    { id: 'optional-account', title: l('An optional account syncs preferences, not clips', 'アカウントで同期するのは設定のみ'), paragraphs: [
      l('If you choose to sign in, configuration sync is limited to lightweight, portable preferences. This includes your chosen UI theme, language settings, custom keyboard shortcuts, and approved extension configurations. It explicitly excludes clipboard text, images, notes, tags, credentials, and search indices. Signing out instantly pauses sync while leaving your local clipboard history intact.', 'アカウント機能を利用する場合でも、同期されるのはテーマ、言語設定、ショートカット、確認済みの拡張設定といった環境設定のみに限定されます。クリップの内容、画像、メモ、認証情報、検索インデックスは同期対象外です。サインアウトすれば同期は即座に停止し、ローカルの履歴データはそのまま残ります。'),
      l('Settings sync is not an end-to-end encrypted vault; the synchronization service reads your serialized configuration preferences. It is completely independent from the historical Vault feature, which remains unavailable. Signing in or supporting the project does not convert your history into cloud storage, and paid Pro billing is not active. Judge ClipsX by the concrete software running on your desktop today, rather than future cloud roadmaps.', '設定同期はエンドツーエンド暗号化された保管庫ではなく、設定情報の受け渡しを目的とした通信です。過去に検討された Vault 機能とは異なり、サインインやスポンサー登録によって履歴がクラウドへ保存されることはありません。課金機能も未開始です。将来の構想ではなく、現在手元で動作している実際の動作に基づいてご判断ください。'),
    ], links: [{ label: l('What settings sync includes', '設定同期の対象を見る'), href: documentationConfig.sync }] },
    { id: 'connections', title: l('External connections require explicit choices', '外部接続は個別の判断が必要'), paragraphs: [
      l('When you enable Meaning Search using the supported loopback Ollama connection, all embedding generation and query processing execute entirely on your CPU or GPU. However, downloading the model weights initially requires an external internet connection. Local inference and remote asset downloads are distinct activities; never assume that every AI service or every Ollama endpoint runs purely offline without verifying its network configuration.', '対応するループバック接続で Ollama を利用する場合、埋め込み計算や検索語の照合は端末の CPU や GPU で完結します。ただし、初期のモデルファイルのダウンロードには通信が必要です。端末内での推論とファイル取得の通信は別の処理です。すべての AI 機能が無条件で完全オフラインであると思い込まず、通信先を確認しましょう。'),
      l('Extensions and integrations can also request external network access or model provider capabilities. Before granting network permissions to any tool, verify the destination endpoint and data handling policy. While a local-first application ensures your base history remains offline, an explicit external action can transmit selected text. The destination and purpose of that transmission should align with the sensitivity of the data you handle.', '拡張機能や外部連携は、承認された通信やモデルの利用を要求できます。機密性の高いテキストを渡す前に、通信先のホスト名と利用規約を必ず確認してください。基盤となる履歴がローカルに保たれていても、明示的に許可した外部操作はデータを外へ送信します。送信先と目的が自分の用途に合っているか見極めましょう。'),
    ] },
    { id: 'practical-controls', title: l('A practical routine for clipboard privacy', '日常の小さなプライバシー習慣'), paragraphs: [
      l('Build a deliberate clipboard routine by starting with non-sensitive clips. Practice searching, organizing, and permanently deleting history entries. Regularly review capture settings, installed extension permissions, and active connections, keeping only what directly supports your immediate workflow. When filing a bug report or requesting support, describe symptoms without pasting private tokens, credentials, or customer data into messages.', 'まずは日常の安全なクリップで、内容の確認、検索、個別削除の操作を試してください。その上でクリップの保存設定、導入済み拡張機能、外部接続を見直し、必要な機能だけを有効化します。不具合の報告やサポートへの問い合わせ時も、パスワードや秘密トークン、個人情報を本文に含めず状況を伝える習慣をつけましょう。'),
    ], list: { items: [
      l('Keep critical production keys and recovery seeds in dedicated, encrypted password managers.', '重要な本番認証情報や復旧キーは、専用の暗号化パスワードマネージャーで管理する。'),
      l('Periodically re-evaluate extension capabilities whenever a tool or workflow requirement changes.', '拡張機能の用途や運用方針が変わったときは、付与したアクセス権限を再点検する。'),
      l('Remember that clearing local desktop history and closing an optional cloud account are independent actions.', '端末内の履歴削除と、クラウド上のアカウント閉鎖は別個の操作であることを認識する。'),
    ] } },
    { id: 'start-small', title: l('Begin with a single useful clip', 'まずは一つのクリップから始める'), paragraphs: [
      l('Testing local-first productivity does not require an account, an AI model, or a subscription. Simply copy a command or note you frequently use, search for it inside ClipsX, and paste it back into your work. Add optional connections or local models only when you have a clear, specific job for them. For details on account data, telemetry, and website measurement, consult our Privacy Policy, which outlines boundaries separate from local storage.', 'ローカルファーストの使い勝手を試すのに、アカウント作成や課金、モデルの設定は必要ありません。普段使うコマンドやメモをコピーし、ClipsX で検索して貼り直してみてください。外部連携は必要性を実感してから追加すれば十分です。サイトの計測や問い合わせに関する詳細は、ローカル履歴と区別されたプライバシーポリシーをご確認ください。'),
    ] },
  ],
  resources: [
    { label: l('ClipsX Privacy', 'ClipsX のプライバシー'), href: '/privacy' },
    { label: l('Settings sync guide', '設定同期ガイド'), href: documentationConfig.sync },
    { label: l('Ollama: local and cloud processing', 'Ollama：ローカルとクラウドの処理'), href: 'https://docs.ollama.com/faq' },
  ],
};

const meaningSearch: BlogPost = {
  category: 'ai',
  slug: "meaning-search-with-ollama",
  date: "2026-09-20",
  modifiedDate: "2026-11-07",
  topic: l("Local AI", "ローカル AI"),
  title: l("Search clipboard history by meaning with Ollama", "Ollama でクリップボード履歴を意味から検索する"),
  excerpt: l('Find a clip even when you can’t remember the exact words you copied.', 'コピーした言葉を思い出せなくても、意味を手がかりに検索できます。'),
  description: l("Use local embeddings to find a saved clip by its meaning. Compare search modes, follow the setup checklist, and inspect the original.", "ローカル埋め込みで、保存済みクリップを意味から探します。検索方法の比較、設定手順、原文確認をまとめました。"),
  takeaway: l("Start with exact search. Add Meaning Search when you remember the idea but not the wording; text generation is optional.", "まず文字検索を使い、表現を忘れたときに意味検索を追加します。文章生成の設定は任意です。"),
  overview: {
    caption: l("How local Meaning Search finds a clip", "ローカル意味検索でクリップを見つける流れ"),
    steps: [
      {
        icon: "clipboard",
        title: l("Capture text", "文章を保存"),
        detail: l("Keep eligible clips in your history.", "対象のクリップを履歴に保存します。"),
      },
      {
        icon: "model",
        title: l("Build the index", "索引を作成"),
        detail: l("An installed local model embeds the text.", "導入済みのローカルモデルで埋め込みを作ります。"),
      },
      {
        icon: "search",
        title: l("Find the original", "原文を探す"),
        detail: l("Describe the idea, then inspect the clip.", "覚えている内容で検索し、クリップを確認します。"),
      },
    ],
    note: l("Conceptual workflow for a local model. Similarity suggests candidates; it does not guarantee a relevant or correct result.", "ローカルモデルを使う場合の概念図です。類似度は候補を探す手掛かりであり、関連性や正しさの保証ではありません。"),
  },
  image: { src: '/images/blog/meaning-search.webp', width: 1600, height: 900,
    alt: l('A query and a clipboard card connected through a local processor, alongside an exact-match path.', 'ローカル処理を通じてつながる検索語とクリップ。別に文字一致の経路もあります。'),
    caption: l('Conceptual illustration: related wording and exact text are complementary retrieval paths.', '概念図：意味の近さと文字の一致は、互いを補う検索経路です。') },
  sections: [
    {
      id: "exact-or-meaning",
      title: l("Find a clip without remembering its exact words", "正確な言葉を忘れてもクリップを探す"),
      paragraphs: [
        l("Meaning Search compares your query with indexed, eligible clipboard text. Results depend on the model, language, captured content, and filters.", "意味検索は、検索語と索引化された対象テキストを比較します。結果はモデル、言語、保存内容、絞り込み条件によって変わります。"),
      ],
      table: {
        caption: l("Choose the tool for your task", "目的に合う方法を選ぶ"),
        headers: [
          l("You remember", "覚えているもの"),
          l("Use", "使う機能"),
          l("Needs", "必要なもの"),
        ],
        rows: [
          [
            l("An error code, name, or path", "エラーコード・名前・パス"),
            l("Exact text search", "文字検索"),
            l("Saved searchable text; no AI model", "保存済みの検索可能な文章。AI モデルは不要"),
          ],
          [
            l("The idea, not the wording", "言葉ではなく内容"),
            l("Meaning Search", "意味検索"),
            l("An embedding preset and ready index", "埋め込みプリセットと準備済みの索引"),
          ],
          [
            l("A question across saved notes", "複数のメモについての質問"),
            l("Recall", "Recall"),
            l("A generation model; check citations", "文章生成モデル。引用元の確認も必要"),
          ],
        ],
      },
    },
    {
      id: "what-the-model-does",
      title: l("Embeddings retrieve text; Recall generates answers", "埋め込みは検索、Recall は回答の生成に使う"),
      paragraphs: [
        l("Embeddings help retrieve saved text; they do not write answers. Supported text representations and completed OCR can contribute. This is not general visual image search or a scan of every file. Open the original clip before using its contents.", "埋め込みは保存した文章を探すためのもので、回答の生成は行いません。対応するテキスト形式や完了済み OCR を利用できますが、画像の類似検索や全ファイルの走査ではありません。使う前に原文を開いてください。"),
      ],
    },
    {
      id: "setup",
      title: l("Set up a local Ollama embedding preset", "Ollama のローカル埋め込みプリセットを設定する"),
      paragraphs: [
        l("Install and start Ollama, then download a compatible embedding model for your languages and hardware. ClipsX does not download models for you.", "Ollama を導入・起動し、言語と端末に合う埋め込み対応モデルを取得します。ClipsX がモデルを自動取得するわけではありません。"),
      ],
      list: {
        ordered: true,
        items: [
          l("In Intelligence → Models, add your local Ollama connection and a text-embedding preset.", "Intelligence → Models で、ローカル Ollama の接続とテキスト埋め込みプリセットを追加します。"),
          l("In Usage & defaults, assign that preset to Semantic search.", "Usage & defaults で、そのプリセットを Semantic search に割り当てます。"),
          l("Open Intelligence → Indexing and check progress, eligible content, and failures.", "Intelligence → Indexing で、進行状況、対象の内容、失敗した処理を確認します。"),
          l("Enable the Meaning Search source in the clipboard search source controls.", "クリップボード検索のソース設定で、Meaning Search を有効にします。"),
          l("Wait for the relevant content to be indexed, then compare an exact query with a conceptual one.", "対象の内容がインデックス化されたら、固有の語句と意味を表す語句で検索結果を比べます。"),
        ],
      },
      links: [
        {
          label: l("Current Meaning Search setup", "意味検索の最新設定手順"),
          href: "https://docs.clipsx.app/meaning-search",
        },
        {
          label: l("Local model setup and recovery", "ローカルモデルの設定と復旧"),
          href: "https://docs.clipsx.app/local-ai",
        },
      ],
    },
    {
      id: "cost-and-location",
      title: l("Check the model, processing location, and workload", "モデル・処理場所・負荷を確認する"),
      paragraphs: [
        l("Downloading a model needs connectivity. Model size, memory use, indexing time, and query latency vary. Try a few harmless clips first; a larger model does not guarantee better retrieval.", "モデルの取得には通信が必要です。容量、メモリ、索引作成時間、待ち時間は環境で変わります。まず安全な少数のクリップで試してください。大きなモデルほどよい結果になるとは限りません。"),
      ],
      table: {
        caption: l("Check where the selected model processes text", "選択したモデルの処理場所を確認"),
        headers: [
          l("Setup", "構成"),
          l("Processing", "処理場所"),
          l("Your check", "確認点"),
        ],
        rows: [
          [
            l("Installed local Ollama model", "導入済みのローカル Ollama モデル"),
            l("On your device for this local configuration", "このローカル構成では端末内"),
            l("Verify both the loopback connection and model", "ループバック接続とモデルの両方を確認"),
          ],
          [
            l("Hosted provider/model", "ホスト型の接続先・モデル"),
            l("Clipboard text can be sent to the provider", "文章が提供元へ送られる場合があります"),
            l("Explicit permission for hosted background indexing", "外部でのバックグラウンド索引作成には明示的な許可が必要"),
          ],
        ],
      },
    },
    {
      id: "troubleshooting",
      title: l("Try a harmless note, then diagnose missing results", "安全なメモで試し、見つからない原因を調べる"),
      paragraphs: [
        l("As a fictional exercise, save a harmless café note mentioning upstairs seating, power outlets, and space for a group. After indexing, try “a quiet place for our group meeting,” then compare with the exact café name. A match is not guaranteed.", "練習用の架空メモとして、上階の席、電源、グループ用の席があるカフェの説明を保存します。索引作成後に「グループで静かに集まれる場所」と店名で検索し、結果を比べてください。一致は保証されません。"),
        l("Missing results? Check the embedding assignment, enabled sources, filters, searchable text, and indexing failures. OCR depends on platform and configuration. Exact search remains available, but neither mode recovers clips that were never captured or are no longer retained.", "見つからなければ、モデルの割り当て、検索ソース、絞り込み、検索可能な文章、索引の失敗を確認します。OCR は OS や設定に依存します。文字検索は利用できますが、保存・保持されていない内容はどちらの方法でも復元できません。"),
        l("Minimum similarity filters semantic candidates only. Raising it can hide useful clips; the percentage is not a probability of relevance or factual correctness.", "最低類似度は意味検索の候補だけを絞ります。高くしすぎると必要な結果まで隠れます。表示される数値は、関連性や事実の正しさの確率ではありません。"),
      ],
    },
    {
      id: "index-controls",
      title: l("Manage the index without deleting the original clips", "原本を消さずにインデックスを管理する"),
      paragraphs: [
        l("In Intelligence → Indexing, index missing content, retry failures, or rebuild. Model changes prepare a replacement index alongside the active one. Clearing the semantic index preserves original clips and exact search. Removing a model assignment and deleting stored index data are separate actions; read the confirmation before proceeding.", "Intelligence → Indexing で未処理分の索引化、再試行、再構築を行います。モデル変更時は利用中の索引と並行して新しい索引を準備します。意味検索の索引を消しても原本と文字検索は残ります。モデルの割り当て解除と索引データの削除は別の操作なので、確認画面を読んでください。"),
      ],
    },
  ],
  resources: [
    {
      label: l("ClipsX Meaning Search setup", "ClipsX の意味検索設定"),
      href: "https://docs.clipsx.app/meaning-search",
    },
    {
      label: l("Local model setup", "ローカルモデルの設定"),
      href: "https://docs.clipsx.app/local-ai",
    },
    {
      label: l("Ollama embeddings documentation", "Ollama の埋め込みドキュメント"),
      href: "https://docs.ollama.com/capabilities/embeddings",
    },
    {
      label: l("Ollama local/cloud FAQ", "Ollama のローカル・クラウド FAQ"),
      href: "https://docs.ollama.com/faq",
    },
  ],
};

const extensions: BlogPost = {
  category: 'extensions',
  slug: 'why-clipboard-extensions-need-boundaries', date: '2026-10-04', topic: l('Extensions', '拡張機能'),
  title: l('Why clipboard extensions need boundaries', 'クリップボード拡張に境界が必要な理由'),
  excerpt: l('See how ClipsX limits what extensions can do with sensitive clips.', '拡張機能が機密情報を扱う際の制限を解説します。'),
  description: l('You copy API tokens, customer records, and private messages every day. Here is how WebAssembly sandboxing lets you format and transform snippets without leaking your clipboard.', 'APIトークンや顧客情報を含むクリップボード。WebAssemblyサンドボックスで機密漏洩を防ぎながら安全に拡張機能を動かす仕組みを解説。'),
  takeaway: l('Your clipboard holds high-value secrets. Run extensions for specific jobs inside an isolated WebAssembly sandbox, and treat network access as an explicit boundary decision.', 'クリップボードには機密情報が集まります。拡張機能は独立したWebAssembly環境で動かし、通信権限は慎重に判断することが重要です。'),
  image: { src: '/images/blog/extension-boundaries.webp', width: 1600, height: 900,
    alt: l('A module inside a permission boundary transforms a clipboard card through gated connections.', '権限の境界内にあるモジュールが、制御された接続を通じてクリップを変換します。'),
    caption: l('Conceptual illustration: useful operations receive specific capabilities through the host.', '概念図：必要な操作は、ホストを通じて特定の機能を利用します。') },
  sections: [
    { id: 'start-with-a-job', title: l('Your clipboard holds your company’s secrets', 'クリップボードは機密の宝庫'), paragraphs: [
      l('Think about the last five things you copied. A production database URL with embedded credentials. A customer support conversation containing personal emails. A messy JSON blob from an API call that you want to format into readable text. Installing a community plugin to pretty-print that JSON is convenient, but in traditional desktop tools, that plugin often runs with full system privileges. One unvetted dependency can quietly siphon every copied password to a remote server.', '直近でコピーした5つの内容を思い出してください。パスワード入りのDB接続URL、顧客の個人情報、読みにくいJSON。整形プラグインの導入は便利ですが、従来のデスクトップ環境では拡張機能に全権限が与えられがちです。悪意ある依存関係がひとつ紛れ込むだけで、コピーした機密が知らぬ間に外部サーバーへ送信されるリスクがあります。'),
      l('ClipsX rejects the “trust all plugins” approach. Every extension runs inside an isolated WebAssembly sandbox with a host-enforced boundary. The host controls execution lifecycle and available capabilities. Instead of granting blanket machine access, each extension receives only the specific clip you select, with zero hidden access to your wider history, filesystem, or operating system.', 'ClipsX は「プラグインを無条件に信用する」設計を採用しません。すべての拡張機能は隔離された WebAssembly サンドボックス内で動作し、ホストが実行と権限を制御します。システム全体への無制限アクセスを許さず、選択したクリップの入力だけを渡し、履歴全体やファイルへの不正アクセスを防ぎます。'),
    ] },
    { id: 'capabilities', title: l('Declare capabilities, not blanket permissions', '権限は包括的ではなく操作ごとに'), paragraphs: [
      l('A formatting operation only needs an in-memory string buffer. A code translation tool may need access to an approved language model. An issue exporter needs permission to reach a single webhook URL. These are fundamentally different operations with very different risk profiles. The name or category of an extension should never be an excuse for unchecked system access.', 'JSON整形ならメモリ上の文字列バッファだけで十分です。コード翻訳なら承認済みモデルへのアクセス、課題作成ツールなら特定のWebhook先への通信権限が必要です。これらはリスクの性質が全く異なります。拡張機能の名前や見た目の便利さだけで、無制限の権限を与えてはなりません。'),
      l('Before execution, ClipsX evaluates whether an operation applies to the active clip completely offline. That pre-flight check has zero access to network sockets, background state, or model APIs. Execution runs on a separate, capability-gated path. For developers and users alike, this ensures that simply inspecting an input never triggers an unexpected network transmission or background side effect.', '実行前に、ClipsX は対象の操作がクリップに適用できるかを完全オフラインで判定します。この事前確認では通信やモデル呼び出しは一切行われません。実際の実行は権限で保護された別の経路で行われます。これにより、入力を確認するだけで予期せぬ通信が発生する事故を確実に防ぎます。'),
    ] },
    { id: 'network-access', title: l('Network access is an explicit data boundary', '外部通信はデータ境界を超える行為'), paragraphs: [
      l('Permission-gated networking enables valuable third-party integrations, but approved access is still external transmission. The moment an extension sends formatted text to a cloud endpoint, that data is subject to external retention and privacy policies. Before processing sensitive customer records or proprietary code, inspect the exact destination hostname and provider requirements.', '権限で制御された通信は外部サービス連携に役立ちますが、端末外へデータを送信することに変わりはありません。クラウドへ送られたデータは外部のプライバシー方針に従います。機密情報や顧客データを扱う前に、接続先のホスト名とプロバイダーの信頼性を必ず確認してください。'),
      l('A local-first clipboard manager does not make external connections magically offline. Conversely, a programmable tool does not need internet access just because it performs complex transforms. Test new extensions with harmless synthetic snippets first. If a task only requires text manipulation, choose an offline WebAssembly transform that leaves network capabilities disabled entirely.', 'ローカルファーストのアプリを使っていても、外部通信を許可すればデータは外へ出ます。一方で、複雑な処理を行う拡張であっても必ずしも通信が必要なわけではありません。まずは無害なサンプルデータで動作を確認し、テキスト整形など不要な場合は通信権限を遮断したまま使いましょう。'),
    ] },
    { id: 'provenance', title: l('A signature verifies identity, not intention', '署名は作成者の証明であり安全の保証ではない'), paragraphs: [
      l('The ClipsX registry uses cryptographic signatures and catalog hashes to guarantee package authenticity. This ensures that the code downloaded onto your computer exactly matches what the author published, preventing man-in-the-middle tampering. However, a valid cryptographic signature does not guarantee that the author’s business logic is bug-free or safe for your company’s compliance requirements.', 'ClipsX のレジストリは暗号署名とハッシュ検証を用いてパッケージの真正性を確認します。これによりダウンロード時の改ざんやなりすましを検知できます。しかし、正当な署名があるからといって、作者の処理ロジックに脆弱性がないことや、組織のセキュリティ基準を満たしていることまでは保証されません。'),
      l('Treat provenance and runtime sandboxing as complementary defenses. Package provenance tells you who built the tool; the WebAssembly sandbox ensures that tool cannot exceed its granted boundaries. Always inspect transformed outputs before pasting them into production environments, and remember that even model-backed operations require human review before executing sensitive commands.', '配布元の検証と実行時のサンドボックスは、別々の多層防御として捉えてください。署名は「誰が作ったか」を証明し、サンドボックスは「何ができるか」を物理的に制限します。変換結果を本番環境へ貼り付ける前に必ず目視で確認し、モデルによる出力も過信しない運用が大切です。'),
    ] },
    { id: 'updates-and-controls', title: l('Guard against silent update drift', '更新による権限拡大を見逃さない'), paragraphs: [
      l('Supply chain attacks frequently target trusted packages: an innocent utility gets acquired or updated, and a new version quietly adds aggressive telemetry. ClipsX monitors extension manifests and flags capability expansions during updates. Familiarity with a tool’s name should never grant permanent, unmonitored consent for newly requested permissions.', 'サプライチェーン攻撃では、広く信頼されたプラグインが買収や更新によって不正な通信を追加される事例が後を絶ちません。ClipsX は拡張機能の更新時にマニフェストを監視し、新たな権限要求を検出して警告します。以前から使っているツールであっても、追加された権限には常に目を配る必要があります。'),
      l('Keep your extension library lean. Disable utilities you no longer use, and distinguish manual, one-off transformations from automated background triggers. In ClipsX, automated runs require explicit rule matching, and outputs remain tied to the parent clip rather than overwriting your original history. This structure keeps experimental workflows cleanly separated from your verified record.', '導入する拡張機能は必要最小限に保ちましょう。使わなくなったツールは無効化し、手動実行と自動実行の条件を区別して管理します。ClipsX では自動処理に明確なトリガーが必要で、変換結果は原本クリップに紐づけて保持されます。これにより作業履歴を安全に保ちながら実験できます。'),
    ] },
    { id: 'installation-checklist', title: l('The four-step vetting checklist', '導入前の4つの確認ステップ'), paragraphs: [
      l('Whether you are a developer reviewing an open-source tool or an engineer setting up your daily workspace, run through these four practical checks before enabling any new clipboard extension:', '日々の作業で新しいクリップボード拡張を導入する際は、開発者であっても一般ユーザーであっても、次の4つの実用的な確認リストを習慣にしてください。'),
    ], list: { items: [
      l('What exact input does this transform need, and does it produce an inspectable local output?', 'その操作はどの入力を使い、確認可能な出力がローカルで得られるか。'),
      l('Does the extension request network endpoints, model providers, or file writes that its core task does not require?', '本来の用途に不要な外部通信、モデル呼び出し、ファイル書き込みを要求していないか。'),
      l('Can you test the tool with a synthetic sample clip and revoke its permissions immediately if needed?', '無害なサンプルデータで安全にテストでき、不要時にすぐ権限を遮断できるか。'),
      l('Is the package cryptographically signed, and have its required capabilities remained unchanged since your last review?', '暗号署名が一致しているか。アップデートによって新たな権限が追加されていないか。'),
    ] }, links: [{ label: l('Explore ClipsX extensions', 'ClipsX の拡張機能を見る'), href: '/extensions' }] },
  ],
  resources: [
    { label: l('Extension user guide', '拡張機能の利用ガイド'), href: documentationConfig.extensions },
    { label: l('Extension developer contract', '拡張機能の開発契約（英語）'), href: documentationConfig.developerExtensions },
    { label: l('ClipsX source code', 'ClipsX のソースコード'), href: 'https://github.com/azure06/clipsx' },
  ],
};

const clipboardMcp: BlogPost = {
  category: 'ai',
  slug: "connect-your-assistant-to-clipboard-with-mcp",
  date: "2026-10-25",
  modifiedDate: "2026-11-07",
  topic: l("Assistant workflows", "AI アシスタント連携"),
  title: l("Search clipboard history from Codex and Claude Code", "Codex や Claude Code からクリップボード履歴を検索・参照する"),
  excerpt: l('Give your coding assistant read-only access to selected clips with MCP.', 'MCP で、許可したクリップだけを AI に読み取り専用で共有します。'),
  description: l("Connect developer assistants like Codex and Claude Code to local clipboard history using MCP. Grant scoped, read-only access to query past clips and verify citations against source evidence.", "Model Context Protocol（MCP）を通じて、Codex や Claude Code をローカルの ClipsX 履歴と接続。読み取り専用の権限で過去のクリップを検索し、回答の根拠を原文と直接照合する方法を解説します。"),
  takeaway: l("Scoped read-only MCP access provides AI assistants with historical context without giving them write permissions. You maintain full granular authority over what gets exposed.", "クリップの検索・参照には、読み取り専用のスコープで十分です。アシスタントに書き込み権限を与えることなく、共有する情報の境界を自分で細かく制御できます。"),
  overview: {
    caption: l("From captured clip to verified assistant response", "保存したクリップから、検証可能な回答を得るまでの流れ"),
    steps: [
      {
        icon: "clipboard",
        title: l("Capture in history", "履歴に自動保存"),
        detail: l("ClipsX records eligible text and screenshots locally.", "ClipsX がテキストや画像をローカル環境へ安全に記録。"),
      },
      {
        icon: "search",
        title: l("Query via MCP", "MCP 経由で検索・取得"),
        detail: l("Your assistant calls search_clips and read_clip.", "許可されたアシスタントが search_clips と read_clip を実行。"),
      },
      {
        icon: "check",
        title: l("Verify ground truth", "原文と突き合わせて検証"),
        detail: l("Audit quotes and citations against the original source.", "アシスタントの回答と引用箇所を、元のクリップと直接照合。"),
      },
    ],
    note: l("The ClipsX MCP endpoint runs strictly on localhost; however, your assistant client may transmit retrieved excerpts upstream to its LLM API provider.", "ClipsX の MCP エンドポイントはローカルホスト上で稼働しますが、アシスタントが取得したテキストを外部の LLM プロバイダーへ送信する可能性がある点に留意してください。"),
  },
  image: { src: '/images/blog/clipboard-mcp.webp', width: 1600, height: 900,
    alt: l('Saved clipboard notes connect through authorized local MCP access to an assistant, which returns a draft with source references.', '保存済みのメモが許可されたローカルMCP接続を通ってアシスタントに渡り、引用元付きの下書きになる流れ。'),
    caption: l('Conceptual workflow: saved clips → authorized retrieval → a draft you can check. These are illustrative scenarios, not customer testimonials.', '概念図：保存済みクリップ → 許可した検索 → 確認できる下書き。利用例は説明用であり、顧客の体験談ではありません。') },
  sections: [
    {
      id: "the-context-you-already-collected",
      title: l("Query historical clipboard data without manual re-pasting", "過去にコピーした資料を、手動で貼り直さずに参照する"),
      paragraphs: [
        l("Rather than digging through dozens of open browser tabs, terminals, and chat windows to manually re-copy snippets into your AI prompt, ClipsX exposes eligible clipboard history directly to Codex and Claude Code. As long as ClipsX is running and the snippet was captured within your retention window, your assistant can retrieve it autonomously.", "過去に参照したログや仕様書、エラーメッセージを探し出して AI チャットへ手動で貼り直す代わりに、ClipsX を使えば Codex や Claude Code から過去のクリップボード履歴を直接検索できます。ClipsX が常駐しており、対象のデータが保持期間内に保存されていれば、アシスタントが必要な文脈を自動取得します。"),
      ],
      table: {
        caption: l("Understanding where your context lives", "参照すべきコンテキストの切り分け"),
        headers: [
          l("Task", "目的・タスク"),
          l("Storage location", "対象の保存場所"),
          l("ClipsX responsibility", "ClipsX の役割"),
        ],
        rows: [
          [
            l("Inspect the most recent clipboard item", "直前にコピーした内容を参照する"),
            l("System clipboard", "OS のクリップボード"),
            l("Passes the active OS clipboard snapshot", "現在アクティブなクリップボードの内容を即座に提供"),
          ],
          [
            l("Retrieve a past snippet, log, or screenshot", "以前コピーしたコード・ログ・画像を探す"),
            l("ClipsX persistent history", "ClipsX の保存済み履歴データベース"),
            l("Performs keyword and semantic search across retained clips", "保持されているクリップ群からキーワード検索や意味検索を実行"),
          ],
          [
            l("Reference a past conversation with your assistant", "過去の AI アシスタントとの会話ログを参照する"),
            l("Assistant conversation logs", "各アシスタント自身のセッション履歴"),
            l("Not applicable (ClipsX manages clipboard data, not client chat threads)", "対象外（ClipsX はクリップボードを管理するツールであり、外部チャット全履歴の索引化は行いません）"),
          ],
        ],
      },
    },
    {
      id: "start-read-only",
      title: l("Establish a scoped, read-only MCP connection", "読み取り専用のアクセス権でクライアントを接続する"),
      paragraphs: [
        l("Connect your preferred developer assistant (such as OpenAI Codex or Anthropic Claude Code) using an isolated, read-only token. Standard keyword search executes instantly using ClipsX's built-in SQLite full-text index without requiring any local AI models; optional semantic search uses local vector embeddings when enabled.", "Codex や Claude Code などの開発アシスタントと接続する際は、クライアントごとに分離された読み取り専用トークンを発行します。通常のキーワード検索は ClipsX 内蔵の SQLite 全文検索で行われるため、AI モデルは不要です。意味検索（Meaning Search）を利用する場合のみ、ローカル埋め込みモデルとベクトル索引の準備が必要となります。"),
      ],
      list: {
        ordered: true,
        items: [
          l("In ClipsX, open Intelligence → Integrations and enable the local Model Context Protocol (MCP) server.", "ClipsX の「Intelligence → Integrations」を開き、ローカル MCP サーバー機能を有効にします。"),
          l("Click \"Add assistant\" and create a distinct, named credential with read-only privileges specifically for your client.", "「Add assistant」をクリックし、クライアントごとに専用の名前付き読み取りアクセス権を発行します。"),
          l("Copy the generated configuration into your client's settings. Never commit authorization tokens to version control or display them in public screenshots.", "画面に表示される設定手順に従ってクライアントに反映します。認証トークンを Git などの共有リポジトリにコミットしたり、画面共有やスクリーンショットに含めないよう注意してください。"),
          l("Restart your assistant client, run \"Test access\" to confirm connectivity, and perform a live query. Note that a successful ping only verifies the connection, not query relevance.", "クライアントを再起動後、「Test access」で接続確認を行い、実際にクエリを試します。接続テストの成功は疎通を確認するものであり、意図通りの検索結果が得られることまでは保証しません。"),
        ],
      },
      links: [
        {
          label: l("Client setup and first retrieval", "クライアント設定と最初の検索"),
          href: "https://docs.clipsx.app/assistant-setup",
        },
      ],
    },
    {
      id: "support-handoff",
      title: l("Test with sample notes and inspect the source evidence", "サンプルのメモを使って、原文の根拠を確認してみる"),
      paragraphs: [
        l("To safely verify how your assistant handles retrieved context, use the two test notes below. These fictional notes are a reader exercise, not observed customer results. Copy each note to your clipboard individually, then verify that both entries appear in your ClipsX History.", "アシスタントが取得したコンテキストをどう扱うか安全に検証するため、以下のテスト用メモを使用します。これらは動作確認用の架空のメモであり、実際の顧客環境で観測された実績値ではありません（not observed customer results）。一つずつクリップボードにコピーし、ClipsX の履歴一覧に両方が登録されたことを確認してください。"),
      ],
      list: {
        items: [
          l("Orion support report: Two concurrent checkout requests time out after 30 seconds under load.", "Orion サポート報告：負荷環境下で決済リクエストを同時に二つ送信すると、30 秒後にタイムアウトが発生する。"),
          l("Orion API note: The default client timeout is 30 seconds. The root cause of the checkout failure is currently unconfirmed.", "Orion API メモ：クライアントの既定タイムアウトは 30 秒。決済失敗の根本原因は現時点で未特定。"),
        ],
      },
      links: [

      ],
    },
    {
      id: "coding-context",
      title: l("Prompt for citations and draft an engineering handoff", "原文を引用させ、確認可能な引き継ぎメモを作成する"),
      paragraphs: [
        l("Instruct your assistant: “Search my clipboard history for the Orion support report and API note. Read both items, cite the direct quotes, and draft a concise engineering handoff outlining observed symptoms and unconfirmed hypotheses.”", "アシスタントに次のように指示します：「クリップボード履歴から Orion のサポート報告と API メモを検索して。両方の内容を読み込み、根拠となる箇所を直接引用した上で、観測された事象と未解決の仮説をまとめた簡潔な引き継ぎメモを作成して。」"),
        l("Inspect your assistant's tool-call trace to confirm that it executed search_clips followed by read_clip. Compare the generated quotes directly against your original clipboard clips. Notice that while both notes reference 30-second thresholds, this coincidence alone does not establish causation, which is a critical distinction that a well-prompted assistant should highlight.", "アシスタントの実行ログを確認し、search_clips と read_clip が適切に呼び出されたことを確かめます。生成された引用文を元のクリップと直接突き合わせてみましょう。どちらのメモにも「30 秒」と記載されていますが、これは相関に過ぎず障害の根本原因を証明するものではありません。推測と客観的事実の境界を意識することが重要です。"),
      ],
    },
    {
      id: "saved-image-context",
      title: l("Retrieve and inspect a saved screenshot via read_clip_image", "保存済みのスクリーンショットを read_clip_image で取得・検証する"),
      paragraphs: [
        l("ClipsX also supports multimodal retrieval through MCP. An authorized assistant can locate past screenshots retained in your clipboard history using OCR text indices or capture metadata, and inspect them via read_clip_image.", "ClipsX は MCP 経由のマルチモーダルな画像取得にも対応しています。過去にクリップボードへ保存されたスクリーンショットを、OCR テキスト索引やメタデータで検索し、read_clip_image ツールで画像プレビューとして参照できます。"),
      ],
      image: {
        src: '/blog/saved-image-retrieved.webp', width: 2048, height: 1297,
        alt: l('Invented checkout interface: a purple Continue button overlaps the email input, with a green circle at upper right and three orange bars at lower left.', '架空の決済画面。紫の Continue ボタンがメール入力欄に重なり、右上に緑の丸、左下に三本のオレンジの棒があります。'),
        caption: l("The image returned by read_clip_image. This invented interface is a test fixture, not a ClipsX product screenshot. Open it for a closer look.", "read_clip_image が返した画像です。架空の検証用画面であり、ClipsX の製品画面ではありません。画像を開くと細部を確認できます。"),
      },
      details: {
        summary: l("Tested environment and benchmark results", "動作確認環境と検証結果"),
        paragraphs: [l("In a controlled benchmark on November 7, 2026, we copied this test interface, replaced the active clipboard with benign text, then retrieved the stored image using search_clips and inspected it with read_clip_image. The returned preview showed the purple button overlapping the email field, a green circle, and three orange bars. This is one controlled check, not a customer result or a WSL test.", "2026 年 11 月 7 日の検証環境において、この検証用画面をコピーした後に別のテキストでクリップボードを上書きし、search_clips で過去の保存画像を検索して read_clip_image でプレビューを取得しました。返されたプレビューには、メール欄に重なる紫のボタン、緑の丸、三本のオレンジの棒が見えました。管理された条件での一回の確認であり、顧客の実績や WSL での検証ではありません。"), l("Local versions: ClipsX 0.1.12; Codex package 26.1103.4239.0; Windows build 26300. This was an already-configured session, not a fresh installation. Search used completed OCR, not visual similarity; OCR availability depends on the platform and setup.", "ローカル環境：ClipsX 0.1.12、Codex パッケージ 26.1103.4239.0、Windows ビルド 26300。設定済みの環境であり、新規インストールの検証ではありません。検索には完了済みの OCR を使い、画像の見た目による類似検索は使っていません。OCR の利用可否は OS や設定に依存します。")],
      },
      list: { ordered: true, items: [
        l('Take a screenshot while ClipsX is active. Verify its appearance in ClipsX History, then copy unrelated text to clear the active clipboard buffer.', 'ClipsX の起動中にスクリーンショットをコピーします。履歴への保存を確認した後、別のテキストをコピーしてアクティブなクリップボードを上書きします。'),
        l('Ask: “Find my saved Orion checkout image. Open the image preview and describe the layout problem. Do not infer its code or cause.” Use your own distinctive text or capture date.', '「保存した Orion の決済画面を探し、画像プレビューを開いて配置の問題を説明して。コードや原因は推測しないで」と依頼します。自分の画像にある固有の文字や保存日を指定してください。'),
        l('Verify that read_clip_image returned the expected asset. Raw OCR text alone cannot determine element layering, coordinates, or colors; visual preview inspection is essential.', 'read_clip_image が目的の画像を正しく返したか確認します。抽出された OCR テキストだけでは要素の重なりや色、座標の衝突は判断できないため、画像プレビューによる視覚的検証が不可欠です。'),
      ] },
      table: {
        caption: l('Choosing the right image input path', '画像コンテキストを渡す最適なルートの選択'),
        headers: [l('Current asset state', '手元の状態'), l('Recommended path', '使う方法'), l('Technical rationale', '選ぶ理由')],
        rows: [
          [l('An image ready to attach immediately', '今すぐ手動添付できる手元の画像'), l('Native client image input', 'クライアント標準の画像入力'), l('Direct upload; bypasses clipboard history storage', '直接添付で十分であり、履歴連携は不要')],
          [l('An earlier screenshot stored in ClipsX', '過去に ClipsX に保存されたスクリーンショット'), l('Saved-history MCP retrieval', '保存済み履歴から MCP 取得'), l('Query and inspect retained screenshots via background OCR', '保持されている画像を OCR 索引や日時で検索・取得可能')],
          [l('A saved local image file for Codex CLI', 'Codex CLI に渡すローカル画像ファイル'), l('The --image CLI option', '--image オプション'), l('Documented first-party file argument for terminal clients', '公式 CLI でサポートされている標準のファイル指定引数')],
          [l('A terminal paste buffer limitation or WSL path issue', 'ターミナルや WSL 環境での画像貼り付け失敗'), l('Client-specific environment troubleshooting', '各クライアント環境のトラブルシュート'), l('MCP retrieval inspects stored history; it does not patch OS paste buffers', 'この手順は保存済み画像の取得を可能にするもので、OS の貼り付け不具合自体を修正するわけではありません')],
        ],
      },
      links: [{ label: l('Official image-input options', '公式の画像入力方法'), href: 'https://learn.chatgpt.com/docs/image-inputs' }],
    },
    {
      id: "research-comparison",
      title: l("Check your client environment and execution context", "クライアントの実行環境とネットワーク境界を確認する"),
      paragraphs: [
        l("MCP client configuration varies based on your execution environment. Desktop applications, command-line interfaces, and virtualized subsystems each handle process inheritance and loopback routing differently.", "MCP クライアントの設定方法は実行環境によって異なります。デスクトップアプリ、CLI ツール、仮想化環境（WSL やコンテナなど）では、プロセスの環境変数継承やローカルループバックアドレスのルーティングがそれぞれ異なります。"),
      ],
      links: [
        {
          label: l("Current client setup instructions and documentation", "各クライアントの最新セットアップ手順"),
          href: "https://docs.clipsx.app/assistant-setup",
        },
      ],
      table: {
        caption: l("Setup requirements by assistant client architecture", "クライアントの実行形態に応じた設定要件"),
        headers: [
          l("Client architecture", "クライアント形態"),
          l("Configuration method", "設定方法"),
          l("Key validation check", "重要な確認ポイント"),
        ],
        rows: [
          [
            l("Codex desktop client", "Codex デスクトップ版"),
            l("Persistent user environment configuration or client settings", "永続的な環境変数またはクライアント設定ファイル"),
            l("Fully terminate background daemon processes before restarting", "バックグラウンドの常駐プロセスを含め完全終了して再起動"),
          ],
          [
            l("Terminal clients (Claude Code / Codex CLI)", "ターミナル型 CLI（Claude Code / Codex CLI）"),
            l("Local HTTP endpoint and bearer token authorization", "ローカル HTTP エンドポイントと Bearer 認証トークン"),
            l("Ensure host loopback networking resolves properly across WSL/containers", "WSL やコンテナからホストの localhost へのネットワーク解決を確認"),
          ],
          [
            l("Remote cloud-hosted LLM assistants", "リモート・クラウド型アシスタント"),
            l("Cannot directly reach local loopback endpoints", "手元のローカル接続先へ直接は到達不可"),
            l("ClipsX runs local-first and intentionally does not open public internet tunnels", "ClipsX は完全ローカル設計であり、クリップボードを外部公開するトンネルは提供しません"),
          ],
        ],
      },
    },
    {
      id: "choose-the-boundary",
      title: l("Audit data boundaries and security permissions", "共有されるデータの境界とセキュリティを確認する"),
      paragraphs: [
        l("Follow the principle of least privilege: issue distinct tokens for each assistant and immediately revoke credentials for decommissioned tools. Read-only retrieval permits querying and inspection, but strictly prevents assistants from creating, modifying, or deleting clips. Be aware that environment-variable tokens reside outside ClipsX's encrypted credential vault.", "最小権限の原則に基づき、アシスタントごとに個別のアクセストークンを発行し、使わなくなった接続は速やかに失効させてください。読み取り専用アクセスではクリップの検索・参照のみが許可され、クリップの作成・編集・削除は一切行えません。なお、OS の環境変数に設定したトークンは、ClipsX の暗号化ボールトの外で管理される点に留意してください。"),
        l("Clips flagged as private or sensitive are excluded from MCP retrieval by default; however, automated classification heuristics cannot guarantee 100% precision. Remember that a failed privacy check does not automatically restrict a clip. When establishing your workflow, test with harmless notes first and review which items are exposed.", "非公開やパスワードなどの機密として分類されたクリップは、MCP 経由の検索から自動的に除外されますが、自動判定がすべての機密情報を完全に検出できるとは限りません。プライバシー判定の処理自体が失敗した場合に、対象のクリップが自動的に非公開制限されるわけではないため（failed privacy check does not automatically restrict a clip）、最初は安全なテスト用メモから運用を開始し、露出範囲を定期的に確認してください。"),
      ],
      links: [
        {
          label: l("Privacy checks and failure behavior", "プライバシー判定と失敗時の動作"),
          href: "https://docs.clipsx.app/decision-models#failed-checks",
        },
      ],
    },
    {
      id: "retrieval-troubleshooting",
      title: l("Troubleshooting retrieval failures and query misses", "トラブルシューティング：目的のクリップが見つからないとき"),
      paragraphs: [
        l("Before debugging your assistant prompt, verify that the clip actually exists inside the ClipsX desktop application. The MCP server queries your local database directly; it cannot retrieve content that was excluded by privacy filters, purged past your retention limit, or copied before ClipsX was running.", "アシスタント側のプロンプトを疑う前に、まず ClipsX のアプリ画面上で該当クリップが存在しているか確認してください。MCP サーバーはローカルの保存済みデータベースを検索するため、除外ルールに引っかかったデータ、保持期限切れで消去されたデータ、ClipsX 起動前にコピーされたデータは取得できません。"),
      ],
      links: [
        {
          label: l("Download ClipsX", "ClipsX をダウンロード"),
          href: "/download",
        },
        {
          label: l("Meaning Search setup", "意味検索の設定"),
          href: "https://docs.clipsx.app/meaning-search",
        },
      ],
      list: {
        items: [
          l("Connection refused or timed out: Confirm the ClipsX background process is active, the MCP integration toggle is on, and your client has been fully restarted after updating its config.", "接続拒否・タイムアウト：ClipsX が起動しているか、MCP 統合機能が有効化されているか、設定更新後にアシスタントクライアントを完全再起動したかを確認。"),
          l("Irrelevant clip retrieved: Narrow your prompt using distinctive keywords, specific timestamps, or the originating application name.", "意図しないクリップがヒットする：固有の専門用語やキーワード、コピーした時間帯、コピー元のアプリケーション名などをプロンプトに指定して絞り込みを実行。"),
          l("Semantic search returns no matches: Check that a valid embedding model is assigned under Intelligence → Models and that vector index generation has finished processing.", "意味検索でヒットしない：「Intelligence → Models」で有効な埋め込みモデルが割り当てられているか、ベクトル索引の作成が完了しているかを確認。"),
        ],
      },
    },
  ],
  resources: [
    {
      label: l("MCP setup, permissions, and troubleshooting", "MCP の設定・権限・トラブル対応"),
      href: "https://docs.clipsx.app/assistant-setup",
    },
    {
      label: l("Meaning Search setup", "意味検索の設定"),
      href: "https://docs.clipsx.app/meaning-search",
    },
    {
      label: l("Privacy and external connections", "プライバシーと外部接続"),
      href: "https://docs.clipsx.app/privacy",
    },
  ],
};

const windowsClipboardLimit: BlogPost = {
  category: 'guides',
  slug: "windows-clipboard-history-limit",
  date: "2026-11-26",
  topic: l("Windows workflows", "Windows 活用"),
  title: l("Windows 11 clipboard history: the 25-item limit and how to overcome it", "Windows 11 クリップボード履歴の「25件制限」：消える原因と容量不足の解決策"),
  excerpt: l('Learn what Windows keeps, what it skips and what survives a restart.', 'Windows が保存する内容と再起動後も残る項目を確認しましょう。'),
  description: l("Windows 11 clipboard history caps out at 25 items, ignores clips over 4 MB, and purges unpinned entries on reboot, with no registry setting to raise the ceiling. Here is how the limit works and what to use when you outgrow it.", "Windows 11 のクリップボード履歴は最大25件で頭打ちになり、4MB超のデータは保存されず、再起動で未ピン留めの項目がすべて消去されます。レジストリや設定で上限を増やす裏技もありません。その仕組みと、制限を気にせず作業するための現実的な解決策を解説します。"),
  takeaway: l("Win+V keeps up to 25 entries and clears unpinned items on restart. Pin a few clips you use often, or save important ones separately. Searchable history can help if you regularly look for older copies.", "Win+V に残るのは最大25件で、未ピン留めの項目は再起動で消えます。よく使う項目はピン留めし、大切な内容は別の場所に保存しましょう。古いコピーをよく探すなら、検索できる履歴が役立ちます。"),
  image: { src: "/images/blog/windows-clipboard-overflow.webp", width: 1600, height: 900,
    alt: l("A cute yellow clipboard character with a 25 badge holds a stack of pastel cards as older cards slip away.", "「25」のバッジを付けた黄色いクリップボードのキャラクターが、こぼれ落ちるパステルカラーのカードを抱えているイラスト。"),
    caption: l("A clipboard with its hands full illustrates the 25-item limit: new copies push older unpinned clips out of Windows clipboard history.", "カードを抱えきれないクリップボードで表した 25 件の上限。新しいコピーが加わると、ピン留めしていない古い項目が Windows の履歴から押し出されます。") },
  sections: [
    {
      id: "the-moment-it-bites",
      title: l("The moment you realize your copied data is gone", "「コピーしたはずの重要データがない」その瞬間の原因"),
      paragraphs: [
        l("It starts with a familiar moment of frustration: you copied a critical SQL query, API response, or server config snippet early this morning. A few hours later, after copying dozens of error logs, Slack messages, and documentation links, you reboot your workstation. You hit Win+V expecting to paste that morning snippet, only to find an empty list or just the few clips you took after restarting.", "「さっきコピーしたはずの重要な SQL クエリや API のレスポンスが見当たらない」という経験はないでしょうか。朝のうちにコピーしたテキストも、その後に何十件ものログや Slack のメッセージ、ドキュメントの URL をコピーし、PC を再起動してから Win+V を押すと、きれいに消え去っています。"),
        l("Windows clears unpinned clipboard entries when you restart. Even without a restart, new copies push out the oldest unpinned items once the history fills up. Knowing how those two limits work tells you what you might still find and what to save elsewhere next time.", "Windows を再起動すると、ピン留めしていない項目は消えます。再起動しなくても、履歴がいっぱいになると、新しいコピーで未ピン留めの最も古い項目が押し出されます。この2つの動作を知っておけば、まだ何が残っている可能性があるか、次は何を別の場所に保存すべきか判断できます。"),
      ],
    },
    {
      id: "the-limits",
      title: l("The 4 hard limits of Windows 11 clipboard history", "Windows 11 クリップボード履歴の「4大制限」"),
      paragraphs: [
        l("Microsoft documents four specific boundaries for the Windows clipboard subsystem. These limits apply across every Windows 11 PC, regardless of edition (Home, Pro, Enterprise) or hardware specs (whether you have 8 GB or 64 GB of RAM).", "Windows のクリップボード機能には、Microsoft の公式ドキュメントに明記された 4 つの厳格な制限が存在します。これらはエディション（Home、Pro、Enterprise）や搭載メモリ量（8GB でも 64GB でも）に関係なく、すべての Windows 11 PC に一律で適用されます。"),
        l("Crucially, there is no setting, registry key, or Group Policy to raise these thresholds. Searching online often turns up registry myths proposing keys like HistoryLimit under Software\\Microsoft\\Clipboard, but Windows simply ignores them. What ships is a hard-coded system constraint.", "重要なのは、これらの数値を引き上げる裏技が一切存在しないという点です。ネット上にはレジストリを編集して上限を増やすような噂もありますが、Windows 11 にそのような設定キーは存在せず、すべて無視されます。OS のシステムレベルで完全にハードコードされた仕様です。"),
        l("We rechecked these limits against Microsoft's documentation in November 2026, and they are unchanged in the current Windows 11 builds. The cap is still 25 items, the per item limit is still 4 MB, and there is still no supported way to raise either one.", "2026年11月に Microsoft のドキュメントで再確認しましたが、現在の Windows 11 でもこれらの制限は変わっていません。上限は 25 件のまま、1 件あたり 4 MB のままで、どちらを引き上げる公式な方法もありません。"),
      ],
      table: {
        caption: l("Technical limits of the Windows 11 clipboard buffer", "Windows 11 クリップボード履歴の技術的制限マトリクス"),
        headers: [l("System limit", "制限項目"), l("Underlying mechanism", "動作の仕組み"), l("Workflow consequence", "作業への直接的な影響")],
        rows: [
          [l("25-item capacity cap", "最大 25 件の容量上限"), l("Strict FIFO circular queue: copying item #26 silently drops unpinned item #01", "厳格な FIFO（先入れ先出し）：26件目のコピーで最古の未ピン項目が自動削除"), l("Fast copiers lose morning research, links, and code snippets within hours", "作業中にコピーを重ねると、朝コピーしたメモやコードが数時間で消滅")],
          [l("4 MB per-item limit", "1件あたり 4 MB のサイズ制限"), l("Clips exceeding 4 MB are silently dropped and never recorded in history", "4 MB を超えるデータは履歴に一切記録されず、無視される"), l("High-res screenshots, large logs, and rich graphics fail to persist with zero error dialogs", "高解像度スクリーンショットや長大なエラーログが保存されず、警告も出ない")],
          [l("Volatile RAM storage", "揮発性メモリでの保持"), l("Unpinned entries live in temporary memory and purge on restart or shutdown", "未ピン留めの項目は一時メモリ上にあり、再起動や電源オフで一括消去"), l("Windows updates or routine reboots wipe out your active scratchpad", "Windows Update や急な再起動で、作業中の参照コンテキストが全滅")],
          [l("No registry override", "レジストリや設定での拡張不可"), l("Hard-coded limit in Windows Shell; no Group Policy or registry flag exists", "Windows Shell に固定値として埋め込まれており、ポリシー等で変更不可"), l("Workstation specs cannot compensate; power users must look beyond native Win+V", "PC スペックを上げても解決しないため、ヘビーユーザーには専用ツールが必須")],
        ],
      },
    },
    {
      id: "turn-it-on-and-pin",
      title: l("How to enable Win+V and protect critical clips with pinning", "Win+V の有効化と「ピン留め」による一時防衛策"),
      paragraphs: [
        l("Because clipboard history is disabled by default in clean Windows installations, many users encounter these constraints without realizing the feature exists. Enabling it takes seconds, and pinning is the only built-in mechanism Windows provides to shield an item from both the 25-item FIFO queue and reboot wipes.", "クリーンインストールされた Windows ではクリップボード履歴が既定で無効化されているため、この機能の存在を知らないまま作業している方も珍しくありません。有効化自体は一瞬で完了し、「ピン留め」は 25 件の自動消去や再起動による消滅から項目を守る唯一の標準機能です。"),
        l("Pinned items also survive the 'Clear all' button, making them suitable for fixed boilerplate: meeting room links, recurring email templates, or an active ticket number. However, treat pinning as a small favorite drawer, not a general archive.", "ピン留めした項目は「すべてクリア」を実行しても保護されるため、定期的な定型文やミーティング URL、プロジェクトの受付番号などを一時退避させるのに向いています。ただし、ピン留めはあくまで「お気に入り」用の引き出しであり、本格的なデータ保管庫ではありません。"),
      ],
      list: { ordered: true, items: [
        l("Press Win+V. If clipboard history is currently turned off, click the 'Turn on' button in the popup dialog, or enable it under Settings → System → Clipboard.", "Win+V を押します。履歴が無効になっている場合は「オンにする」ボタンをクリックするか、「設定」→「システム」→「クリップボード」から有効化します。"),
        l("Copy text, screenshots, or formatted text normally. Your clipboard panel will begin retaining up to 25 recent snippets.", "テキストや画像などを通常どおりコピーします。クリップボードパネルに直近 25 件のデータが順次蓄積されていきます。"),
        l("Press Win+V, hover over a snippet you need to protect, and click the pin icon. Pinned clips survive reboots and batch clearances.", "Win+V を開き、保持したい項目のピンアイコンをクリックして固定します。ピン留めされた項目は、再起動や履歴の一括消去でも削除されなくなります。"),
      ] },
    },
    {
      id: "where-pinning-falls-short",
      title: l("Why manual pinning fails for real-world workflows", "ピン留めだけでは実務の壁を越えられない理由"),
      paragraphs: [
        l("Pinning works well when you know with 100% certainty that a piece of information will matter in the future. In practice, you rarely know a snippet was essential until hours or days later: when a teammate asks for that specific link, when a build breaks with the same stack trace, or when you need exact wording from an earlier draft.", "ピン留めが機能するのは、「後で確実に使う」とコピーした瞬間に分かっている一部の情報だけです。しかし実際の業務では、コピーした情報の重要性に気づくのは大抵数時間後や数日後です。同僚にリンクを再送する際や、同じビルドエラーが再発した際、以前の下書きの言い回しが必要になったときには、すでに 25 件の枠から押し出されています。"),
        l("Furthermore, the native Win+V interface does not scale. It lacks text search, tags, and date filtering; finding a pinned item requires slow, manual scrolling through an unindexed visual feed. If you accidentally toggle clipboard history off in Settings, every pinned item is permanently erased with zero recovery option.", "さらに、Win+V の画面は大量の項目を扱うように作られていません。キーワード検索も、タグ付けも、日付による絞り込みも存在せず、目的の項目を目視でスクロールして探す必要があります。また、設定でクリップボード履歴を一度オフにしてしまうと、ピン留めしていた項目も含めてすべて復元不能で消滅します。"),
        l("Cloud clipboard sync also presents major compliance hurdles. While Windows allows cross-device clipboard sync via a personal Microsoft Account, enterprise IT policies frequently disable cloud clipboard synchronization to prevent sensitive credentials and PII from syncing across external servers.", "Microsoft アカウントによるクラウド同期にも注意が必要です。複数デバイス間での同期機能は用意されていますが、データが Microsoft のクラウドサーバーを経由するため、企業のセキュリティポリシーやプライバシー要件によって制限されているケースが少なくありません。"),
      ],
    },
    {
      id: "when-you-need-more",
      title: l("When you need more than Win+V", "Win+V だけでは足りないとき"),
      paragraphs: [
        l("Win+V works well for recent copies and a few pinned items. If there is one link or snippet you want to keep for a project, save it in your notes. A searchable history is handy when you regularly need to find older copies and cannot tell in advance which ones you will need.", "最近コピーしたものと、いくつかのピン留め項目を使うなら Win+V で十分です。プロジェクト用にリンクやコードを1つ残すなら、メモに保存しておきましょう。どのコピーが後で必要になるか分からず、古いコピーをよく探す場合は、検索できる履歴があると便利です。"),
        l("We built ClipsX for that situation. It is a free, open-source clipboard manager that saves history on your device across restarts and lets you search past copies. If you remember the topic but have forgotten the exact words, you can also set up Meaning Search with a local model.", "そんなときのために作ったのが ClipsX です。無料のオープンソースのクリップボードマネージャーで、履歴を端末に保存し、再起動後も過去のコピーを検索できます。話題は覚えていても正確な言葉を忘れたときは、ローカルモデルを使った意味検索も設定できます。"),
      ],
      table: {
        caption: l("Feature comparison: Windows 11 Win+V vs. ClipsX", "機能比較：Windows 11 標準（Win+V） vs ClipsX"),
        headers: [l("Feature", "機能・項目"), l("Windows 11 (Win+V)", "Windows 11 標準（Win+V）"), l("ClipsX", "ClipsX")],
        rows: [
          [l("History capacity", "保存容量・件数"), l("Hard-capped at 25 items", "最大 25 件で固定"), l("Local history without the 25-item cap", "25件の上限がないローカル履歴")],
          [l("Reboot persistence", "再起動後の保持"), l("Wiped on restart (unless manually pinned)", "未ピン留めは再起動で全消去"), l("Saved history remains after a restart", "保存した履歴は再起動後も残る")],
          [l("Supported copies", "保存できる内容"), l("Text, HTML and bitmap up to 4 MB", "テキスト、HTML、ビットマップを4 MBまで保存"), l("Supports text, images, links and file references", "テキスト、画像、リンク、ファイルの参照に対応")],
          [l("Search & discovery", "検索・参照性"), l("None (manual visual scrolling only)", "検索機能なし（目視スクロールのみ）"), l("Text search and optional Meaning Search", "文字検索と、任意で使える意味検索")],
          [l("Privacy & data boundary", "プライバシーとデータ境界"), l("Sync routes clips through cloud servers", "クラウド同期時に外部サーバーを経由"), l("Local history works without an account", "アカウントなしで端末内の履歴を利用可能")],
          [l("Cross-platform support", "対応 OS"), l("Windows 10/11 only", "Windows のみ"), l("Windows, macOS, and Linux", "Windows・macOS・Linux 対応")],
        ],
      },
      links: [
        { label: l("Download ClipsX", "ClipsX をダウンロード"), href: "/download" },
        { label: l("How Meaning Search works", "意味検索の仕組み"), href: "https://docs.clipsx.app/meaning-search" },
      ],
    },
    {
      id: "faq",
      title: l("Frequently asked questions", "よくある質問（FAQ）"),
      paragraphs: [
        l("How many items does Windows 11 clipboard history store?", "Windows 11 のクリップボード履歴は何件まで保存できますか？"),
        l("Exactly 25 items. When you copy a 26th item, the oldest unpinned entry is permanently erased from the bottom of the list without any warning or confirmation dialog.", "正確に 25 件です。26 件目をコピーした瞬間、ピン留めされていない最も古い項目が警告や確認ダイアログなしで完全に消去されます。"),
        l("Why does my clipboard history disappear after restarting my PC?", "PC を再起動するとクリップボード履歴が消えるのはなぜですか？"),
        l("Because Windows stores unpinned clipboard items in temporary volatile memory by design. Only items that you explicitly pin before restarting will survive a reboot or shutdown.", "Windows の仕様により、未ピン留めのクリップボード項目は揮発性メモリ上に保持されるためです。再起動前に手動でピン留めした項目だけが再起動後も残ります。"),
        l("Can I increase the Windows 11 clipboard limit via the registry or Group Policy?", "レジストリやグループポリシーでクリップボード履歴の上限を増やせますか？"),
        l("Windows offers no setting, registry key, or policy that raises the 25-item cap or the 4 MB limit. Save important clips separately, or consider a clipboard manager if you want to keep more entries automatically.", "25件の上限や1件あたり4 MBの制限を引き上げる設定、レジストリキー、ポリシーは用意されていません。大切なコピーは別の場所に保存し、より多くの項目を自動で残したい場合は管理ツールを検討できます。"),
        l("Is Windows clipboard history safe for passwords and API keys?", "パスワードや API キーなどの機密情報をコピーしても安全ですか？"),
        l("Caution is required: any copied credential remains exposed in plain text to anyone who presses Win+V on your unlocked computer. If you must copy secrets, clear history immediately, and remember that pinned credentials survive 'Clear all' until unpinned.", "注意が必要です。コピーした内容は、ロックされていない PC で Win+V を押した人なら誰でも閲覧できます。機密情報を扱った後は履歴を消去し、ピン留めした項目は「すべてクリア」でも残るため事前にピンを解除してください。"),
      ],
    },
  ],
  resources: [
    { label: l("Download ClipsX", "ClipsX をダウンロード"), href: "/download" },
    { label: l("Meaning Search setup", "意味検索の設定"), href: "https://docs.clipsx.app/meaning-search" },
    { label: l("ClipsX vs Win+V compared", "Win+V と ClipsX を比較"), href: "/blog/clipsx-vs-winv" },
    { label: l("ClipsX on GitHub", "GitHub の ClipsX"), href: "https://github.com/azure06/clipsx" },
  ],
};

const macClipboardHistory: BlogPost = {
  category: 'guides',
  slug: "mac-clipboard-history-limit",
  date: "2026-11-17",
  topic: l("macOS workflows", "Mac 活用"),
  title: l("Mac clipboard history: the 7-day Spotlight limit and how to keep copies longer", "Mac のクリップボード履歴：Spotlight の7日間の上限と、コピーを長く残す方法"),
  excerpt: l('Find recent copies in Spotlight and save the ones you’ll need later.', 'Spotlight で最近のコピーを探し、必要なものを保存しましょう。'),
  description: l("Find clipboard history in Spotlight, check how long it keeps copies on your version of macOS, and choose how to save anything you want to keep longer.", "Spotlight でクリップボード履歴を開き、お使いの macOS で何日間保持できるかを確認しましょう。長く残したいコピーの保存方法も紹介します。"),
  takeaway: l("Spotlight keeps recent copies for up to seven days. If you want to keep a particular copy longer, save it to Notes before it expires. A searchable history can help if you routinely look for older copies.", "Spotlight は最近のコピーを最大7日間保持します。長く残したい内容は、期限が切れる前に「メモ」などへ保存しましょう。古いコピーを日常的に探すなら、検索できる履歴が役立ちます。"),
  image: { src: "/images/blog/mac-clipboard-spotlight.webp", width: 1600, height: 900,
    alt: l("The yellow clipboard mascot points at a Mac laptop screen showing a Spotlight clipboard panel, where one copied card dissolves into sparkles beside a small calendar page.", "Mac の画面に表示された Spotlight のクリップボードパネルを指さす黄色いクリップボードのキャラクター。コピーしたカードの1枚が、カレンダーの横でキラキラと消えていくイラスト。"),
    caption: l("Spotlight keeps clipboard history for up to seven days, depending on your settings.", "Spotlight のクリップボード履歴は、設定に応じて最大7日間保持されます。") },
  sections: [
    {
      id: "the-moment-it-bites",
      title: l("The week-old copy that isn't there anymore", "1週間前のコピーが、もうそこにない"),
      paragraphs: [
        l("You copied something useful last week: a link, an address, a tracking number. Today you open Spotlight, press Command-4 to check your clipboard history, and it's not there. Not because you cleared it. Because a week passed.", "先週、リンクや住所、追跡番号など、あとで使うつもりのものをコピーしました。今日 Spotlight を開いて Command-4 を押し、クリップボード履歴を確認すると、それがありません。自分で消したわけではありません。1週間が過ぎたからです。"),
        l("That's not a bug, and you didn't turn anything off by accident. macOS Tahoe finally gave the Mac a built-in clipboard history, but it comes with an expiry date, and on older Macs there is no history at all. Once you know the limits, you can decide whether they're fine for you or whether you need something more.", "これはバグでも、誤って設定をオフにした結果でもありません。macOS Tahoe で Mac にも標準のクリップボード履歴が付きましたが、それには「有効期限」があります。そして古い Mac には、履歴自体が存在しません。制限を正しく理解すれば、標準機能のままで十分か、専用ツールが必要かを判断できます。"),
      ],
    },
    {
      id: "the-limits",
      title: l("The limits, plainly", "制限を、はっきりと"),
      paragraphs: [
        l("Mac clipboard history lives inside Spotlight. Press Command-Space, then Command-4. It has four limits that matter, and unlike Windows, the one that bites is time, not the number of items.", "Mac のクリップボード履歴は Spotlight の中にあります（Command-スペースを押してから Command-4）。重要な制限は4つあり、Windows と違って実際に効いてくるのは件数ではなく「時間」の制限です。"),
        l("A few more things worth knowing: it covers the text, images, links and files you copy, and you search it from the same Spotlight field. Apple doesn't publish a maximum number of items. The limit that actually bites is time, not count.", "知っておくとよい点もあります。対象はコピーしたテキスト、画像、リンク、ファイルで、検索も同じ Spotlight の入力欄から行います。Apple は最大件数を公表していません。実際に効く制限は件数ではなく時間です。"),
        l("Apple also warns that sensitive information may appear on the Clipboard, and anyone who can open Spotlight on your unlocked Mac can see the list. You can erase it from the same view with Clear History, or with the Clear Clipboard History button in System Settings → Spotlight, and you can turn the feature off at any time under Results from Clipboard.", "Apple 自身、クリップボードに機密情報が表示される場合があると注意しています。ロックされていない Mac で Spotlight を開ける人なら、履歴の一覧を見られてしまいます。消去は同じ画面の「履歴を消去」か、「システム設定」→「Spotlight」の「クリップボード履歴を消去」ボタンから行えます。機能自体は「クリップボードからの結果」でいつでもオフにできます。"),
      ],
      table: {
        caption: l("The limits of Spotlight clipboard history on Mac", "Mac の Spotlight クリップボード履歴の制限"),
        headers: [l("Limit", "制限"), l("What it means", "どういうことか")],
        rows: [
          [l("7 days, maximum", "最大7日間"), l("In System Settings → Spotlight you choose how long history stays available: 30 minutes, 8 hours or 7 days. 7 days is the ceiling. There is no 'keep forever' option.", "「システム設定」→「Spotlight」で、履歴を保持する期間を30分、8時間、7日間から選びます。7日間が上限で、「ずっと残す」設定はありません。")],
          [l("No pinning", "ピン留め不可"), l("There is no way to pin or favourite an item to keep it past the limit. When its time is up, it's gone.", "期限を超えて残すためのピン留めやお気に入りはありません。時間が来れば消えます。")],
          [l("Tahoe only", "Tahoe のみ"), l("Clipboard history arrived with macOS 26 Tahoe. On macOS 15 Sequoia and earlier, there is no built-in history at all. The clipboard holds a single item.", "クリップボード履歴は macOS 26 Tahoe で追加されました。macOS 15 Sequoia 以前には標準の履歴はなく、クリップボードは最後の1件だけを保持します。")],
          [l("Off until you allow it", "許可するまで無効"), l("The first time you open it, macOS asks whether to allow Clipboard results. Nothing you copied before that moment was recorded.", "初めて開くとき、クリップボードの結果を表示してよいか確認されます。それ以前にコピーした内容は記録されていません。")],
        ],
      },
    },
    {
      id: "open-it-and-set-7-days",
      title: l("How to open it, and set it to the full 7 days (30 seconds)", "開き方と、保持期間を7日間に設定する方法（30秒）"),
      paragraphs: [
        l("If you have never opened it, your history may be sitting on the shortest setting, or not recording at all. Setting it up takes half a minute:", "一度も開いたことがない場合、履歴は最短の設定になっているか、そもそも記録されていないかもしれません。設定は30秒で終わります。"),
        l("One catch: setting it to 7 days only helps from now on. Anything that has already expired can't be brought back. That is exactly the moment most people discover this feature exists.", "注意点がひとつあります。7日間に設定しても、効くのはこれからのコピーだけです。すでに期限切れになったものは戻せません。この機能の存在に気づくのは、大抵まさにその瞬間です。"),
        l("When Tahoe first shipped, items lasted up to 8 hours with no choice; the 30 minutes / 8 hours / 7 days options arrived in macOS 26.1. If you don't see the choice, update your Mac.", "Tahoe の最初のリリースでは保持期間は最大8時間で、選択肢はありませんでした。30分／8時間／7日間の選択肢は macOS 26.1 で追加されました。選択肢が見当たらない場合は、Mac をアップデートしてください。"),
      ],
      list: { ordered: true, items: [
        l("Press Command-Space, then Command-4, or click the Clipboard button to the right of the Spotlight search field. The first time, click Allow when macOS asks about Clipboard results.", "Command-スペースを押してから Command-4 を押します。Spotlight の検索欄の右にあるクリップボードボタンでも開けます。初回は、クリップボードの結果について確認されたら「許可」をクリックしてください。"),
        l("Type in the search field to search your history. Click the copy icon next to an item (or select it and press Command-C), then press Command-V where you want it.", "検索欄に入力すると履歴内を検索できます。項目の横のコピーアイコンをクリックするか、選択して Command-C を押し、貼り付けたい場所で Command-V を押します。"),
        l("Open System Settings → Spotlight, make sure Results from Clipboard is on, and under 'Clipboard history is available in Spotlight' choose 7 days.", "「システム設定」→「Spotlight」を開き、「クリップボードからの結果」がオンになっていることを確認して、「Spotlight でクリップボード履歴を利用可能」の期間で「7日間」を選びます。"),
      ] },
    },
    {
      id: "sequoia-and-earlier",
      title: l("On Sequoia and earlier, there is no history to open", "Sequoia 以前では、開く履歴自体がない"),
      paragraphs: [
        l("If your Mac runs macOS 15 Sequoia or anything older, none of the above exists. The clipboard holds exactly one item, the last thing you copied, and each new copy replaces it. Finder → Edit → Show Clipboard shows you that one current item, and nothing before it.", "お使いの Mac が macOS 15 Sequoia 以前の場合は、上記の機能は一切ありません。クリップボードが保持するのは最後にコピーした1件だけで、新しくコピーするたびに置き換わります。Finder の「編集」→「クリップボードを表示」で見られるのも、その1件だけです。"),
        l("There's no setting to turn history on, because the feature isn't there. On those Macs, a clipboard manager app isn't an upgrade; it's the only way to have a history at all.", "機能自体が存在しないため、有効化する設定もありません。そうした Mac では、クリップボードマネージャーは「アップグレード」ではなく、履歴を持つための唯一の方法です。"),
      ],
    },
    {
      id: "when-built-in-isnt-enough",
      title: l("When the built-in history isn't enough", "標準の履歴では足りなくなる場面"),
      paragraphs: [
        l("The built-in tool is fine if your clipboard is a short-term scratchpad. It becomes a problem when you treat your clipboard as memory:", "クリップボードが短期的なメモ代わりなら、標準機能で十分です。問題になるのは、クリップボードを「記憶」として使い始めたときです。"),
        l("Windows users hit a different wall: a 25-item cap instead of a time limit, covered in the Windows clipboard history limits article. On a Mac, the wall is the calendar.", "Windows ユーザーがぶつかる壁は別で、時間ではなく25件という件数の上限です（Windows の制限については別記事で解説しています）。Mac の壁は、カレンダーです。"),
      ],
      list: { items: [
        l("The thing you need is from last week, or from eight days ago, which to Spotlight is the same as never.", "必要なものが先週のコピーだったとき。8日前のコピーは、Spotlight にとって「最初からなかった」のと同じです。"),
        l("You can't protect the one important item. There's no pin, so everything expires on the same schedule.", "大事な1件だけを守れません。ピン留めがないため、すべて同じスケジュールで期限切れになります。"),
        l("You're on an older macOS, where there is nothing to expire because there is nothing at all.", "古い macOS では、期限切れになる以前に、履歴そのものがありません。"),
      ] },
      links: [
        { label: l("Windows 11 clipboard history: the 25-item limit", "Windows 11 クリップボード履歴の「25件制限」"), href: "/blog/windows-clipboard-history-limit" },
      ],
    },
    {
      id: "keep-more-with-clipsx",
      title: l("How to keep copies past the Spotlight limit", "Spotlight の保持期間を超えてコピーを残す方法"),
      paragraphs: [
        l("If you only need to keep a link or a short snippet, paste it into Notes before it expires. If you often need to look up older copies, a clipboard manager can keep a searchable history for you.", "残しておきたいものがリンクや短い文章だけなら、期限が切れる前に「メモ」に貼り付けておきましょう。古いコピーを頻繁に探すなら、クリップボードマネージャーで検索できる履歴を残す方法があります。"),
        l("ClipsX is one free, open-source option. It stores clipboard history on your Mac without an account or Spotlight's seven-day expiry. You can search for the original text or set up optional Meaning Search with a local model.", "ClipsX は無料で使えるオープンソースの選択肢の一つです。アカウントを作らずに Mac に履歴を保存でき、Spotlight のような7日間の期限はありません。元の文言で検索できるほか、ローカルモデルを使う意味検索も必要に応じて設定できます。"),
      ],
      links: [
        { label: l("Download ClipsX", "ClipsX をダウンロード"), href: "/download" },
        { label: l("ClipsX on GitHub", "GitHub の ClipsX"), href: "https://github.com/azure06/clipsx" },
      ],
    },
    {
      id: "faq",
      title: l("Frequently asked questions", "よくある質問（FAQ）"),
      paragraphs: [
        l("What is the Mac clipboard history shortcut?", "Mac のクリップボード履歴を開くショートカットキーは何ですか？"),
        l("Press Command-Space, then Command-4. The first opens Spotlight; the second switches it to your Clipboard history. You can also click the Clipboard button to the right of the search field instead of pressing Command-4.", "Command-スペースを押してから Command-4 を押します。前者で Spotlight が開き、後者でクリップボード履歴に切り替わります。Command-4 の代わりに、検索欄の右にあるクリップボードボタンをクリックしても開けます。"),
        l("How long does Mac clipboard history keep items?", "Mac のクリップボード履歴は、最大で何日間残すことができますか？"),
        l("Up to 7 days, depending on the setting you choose in System Settings → Spotlight: 30 minutes, 8 hours or 7 days. On the first release of Tahoe the limit was up to 8 hours; the choice arrived with macOS 26.1. There is no setting to keep items longer than 7 days.", "「システム設定」→「Spotlight」で選んだ設定により、30分、8時間、最大7日間です。Tahoe の最初のリリースでは最大8時間で、選択肢は macOS 26.1 で追加されました。7日間より長く残す設定はありません。"),
        l("Why is my Mac clipboard history not working?", "Mac でクリップボード履歴がうまく動かないときの原因は何ですか？"),
        l("Work through these, in order: (1) You need macOS 26 Tahoe or later. Sequoia and earlier don't have the feature. (2) Clipboard results may be off, or you clicked Don't Allow the first time; turn on Results from Clipboard in System Settings → Spotlight. (3) History only starts once you allow it, so copies from before that moment were never recorded. (4) The item may simply be older than the retention window you set. Check whether it's set to 30 minutes or 8 hours instead of 7 days.", "順に確認してください。（1）macOS 26 Tahoe 以降が必要です。Sequoia 以前には機能がありません。（2）クリップボードの結果がオフになっているか、初回に「許可しない」を選んだ可能性があります。「システム設定」→「Spotlight」で「クリップボードからの結果」をオンにしてください。（3）記録は許可した時点から始まるため、それ以前のコピーは残っていません。（4）単に保持期間を過ぎている場合があります。30分や8時間ではなく7日間に設定されているか確認してください。"),
        l("Does macOS Sequoia have clipboard history?", "macOS Sequoia にクリップボード履歴の機能はありますか？"),
        l("No. macOS 15 Sequoia and earlier keep only the last thing you copied; Finder → Edit → Show Clipboard shows that single item. Built-in history arrived with macOS 26 Tahoe. On Sequoia, a clipboard manager app is the only way to keep a history.", "ありません。macOS 15 Sequoia 以前は最後にコピーした1件だけを保持し、Finder の「編集」→「クリップボードを表示」で見られるのもその1件です。標準の履歴は macOS 26 Tahoe で追加されました。Sequoia で履歴を持つには、クリップボードマネージャーのアプリが必要です。"),
        l("Is there a Mac clipboard history like Windows?", "Windows のようなクリップボード履歴は Mac にもありますか？"),
        l("Spotlight is the Mac equivalent of Windows' Win+V panel. Windows documents a 25-item cap and lets you pin entries. Apple does not publish an item limit for Spotlight, which keeps entries for up to seven days and offers no pinning.", "Mac では Spotlight が Windows の Win+V パネルに相当します。Windows は最大25件で、項目をピン留めできます。Apple は Spotlight の件数上限を公表しておらず、保持期間は最大7日で、ピン留め機能はありません。"),
        l("Can I keep one item longer than 7 days?", "コピーした項目のうち1件だけを、7日間より長く残すことはできますか？"),
        l("Not inside Spotlight. There's no pin or favourite. Your options are to copy the item into an app like Notes before it expires, or use a clipboard manager that doesn't expire your history.", "Spotlight 内ではできません。ピン留めもお気に入りもないためです。期限切れの前にメモなどのアプリへコピーしておくか、履歴が期限切れにならないクリップボードマネージャーを使う方法があります。"),
        l("Is Mac clipboard history safe for passwords and sensitive data?", "Mac のクリップボード履歴にパスワードなどの機密情報をコピーしても安全ですか？"),
        l("Be careful with it: Apple itself warns that sensitive information may appear on the Clipboard, and the list is one shortcut away on an unlocked Mac. If you copy secrets, use the shortest retention window (30 minutes) and clear the history afterwards. Use Clear History in the Spotlight clipboard view, or Clear Clipboard History in System Settings → Spotlight.", "注意が必要です。Apple 自身、クリップボードに機密情報が表示される場合があるとしていますし、ロックされていない Mac ではショートカットひとつで一覧が見えてしまいます。機密情報をコピーする場合は、保持期間を最短の30分にし、使用後は履歴を消去してください（Spotlight のクリップボード画面の「履歴を消去」、または「システム設定」→「Spotlight」の「クリップボード履歴を消去」）。"),
      ],
    },
  ],
  resources: [
    { label: l("Download ClipsX", "ClipsX をダウンロード"), href: "/download" },
    { label: l("Windows clipboard history limits", "Windows のクリップボード履歴の制限"), href: "/blog/windows-clipboard-history-limit" },
    { label: l("ClipsX on GitHub", "GitHub の ClipsX"), href: "https://github.com/azure06/clipsx" },
  ],
};

const windowsClipboardNotWorking: BlogPost = {
  category: 'guides',
  slug: "windows-clipboard-history-not-working",
  date: "2026-11-28",
  topic: l("Windows workflows", "Windows 活用"),
  title: l("Windows clipboard history not working? 7 fixes for Win+V", "Windows のクリップボード履歴が使えない？Win+V を直す7つの方法"),
  excerpt: l('Check your settings and find out why some copies never appear.', '履歴の設定を確認し、コピーが表示されない原因を探ります。'),
  description: l("Win+V shows nothing? Try these 7 fixes, from turning history on to checking the policy that greys it out. Learn which copies Windows can still show.", "Win+V に何も表示されないときは、履歴をオンにするところから、設定をグレーアウトさせるポリシーの確認まで、7つの対処法を試しましょう。Windows の履歴に残る項目の条件も紹介します。"),
  takeaway: l("Test Win+V with two fresh plain-text copies. If both appear, clipboard history is working. Check the retention limits if only an older item is missing.", "短いプレーンテキストを2つコピーして、Win+V に表示されるか確認しましょう。両方が出れば履歴は機能しています。古い項目だけが見つからないときは、履歴の保持条件を確認してください。"),
  image: {
    src: "/images/blog/windows-clipboard-history-not-working.webp",
    width: 1600,
    height: 900,
    alt: l("A puzzled yellow clipboard character looks at an empty clipboard panel with a question mark above it.", "困った表情の黄色いクリップボードのキャラクターが、上に疑問符の浮かぶ空の履歴パネルを見つめている。"),
    caption: l("An empty history panel: when Win+V shows nothing, the cause is usually a setting, a stuck item, or a service that stopped.", "Win+V の履歴パネルが空のときは、設定、処理が止まった項目、停止したサービスのいずれかをまず確認しましょう。"),
  },
  sections: [
    {
      id: "when-win-v-shows-nothing",
      title: l("When Win+V shows nothing", "Win+V に何も表示されないとき"),
      paragraphs: [
        l("You copied something, pressed Win+V, and got nothing. No list, no error you can act on, just an empty panel, or a “Turn on” button you already pressed.", "コピーして Win+V を押したのに、履歴が出てこない。何を直せばいいか分かるエラーもなく、空のパネルか、すでに押したはずの「オンにする」ボタンだけが表示されます。"),
        l("Most of the time this is one of three things: history was never actually turned on, the panel is holding a stuck item, or something on the PC (a policy, a crashed service) is blocking it. Work through the fixes below in order. They go from the 30-second check to the last-resort tests, and each one tells you how to know whether it worked before you move on.", "まず疑いたいのは、履歴が有効になっていない、項目の処理が途中で止まっている、ポリシーやサービスの異常で履歴が使えなくなっている、という3つの可能性です。30秒でできる確認から最後の切り分けまで、下の手順を順番に試してください。次に進む前に、各手順で改善したかを確かめましょう。"),
      ],
      table: {
        caption: l("First, find out which problem you have", "まず症状から原因を絞り込む"),
        headers: [l("What you see", "症状"), l("Most likely cause", "考えられる原因"), l("Go to", "確認する箇所")],
        rows: [
          [l("Win+V shows only a Turn on button", "Win+V に「オンにする」だけが表示される"), l("History is off. It is off by default.", "履歴がオフになっている。初期状態では無効。"), l("Fix 1", "対処法1")],
          [l("Win+V shows nothing at all, or “Can't show history”", "Win+V を押しても何も起きない、または履歴を表示できないと出る"), l("History is off, or the panel is stuck", "履歴がオフか、パネルが応答していない"), l("Fix 1, then Fix 2", "対処法1、次に2")],
          [l("The panel opens but stays blank, even though history is on", "履歴はオンでパネルも開くが、何も表示されない"), l("A stuck item, or Explorer or the clipboard service needs a restart", "処理が止まった項目があるか、エクスプローラーやサービスの再起動が必要"), l("Fix 2, then Fixes 3-4", "対処法2、次に3と4")],
          [l("The toggle in Settings is greyed out", "設定のスイッチがグレーアウトしている"), l("A policy has disabled clipboard history, usually on a work or school PC", "職場や学校などのポリシーで履歴が無効になっている"), l("Fix 5", "対処法5")],
          [l("Items vanish every time you restart", "再起動するたびに項目が消える"), l("Windows clears unpinned items on restart by design", "Windows の仕様で、未ピン留めの項目は再起動時に消える"), l("The limits table below", "下の制限一覧")],
          [l("Items appear on one PC but not the other", "片方の PC にしか項目が表示されない"), l("Sync is off, or the PCs use different accounts", "同期がオフか、PC ごとに別のアカウントを使っている"), l("The sync note in Fix 6", "対処法6の同期に関する補足")],
          [l("Win+V stopped working after you installed another clipboard tool, or history only fails while that tool is running", "別のクリップボード管理ツールを入れてから Win+V が使えなくなった、またはそのツールの起動中だけ履歴が出ない"), l("Another clipboard manager may be interfering", "別のクリップボード管理ツールと競合している可能性がある"), l("The check after Fix 7", "対処法7の直後にある確認手順")],
        ],
      },
    },
    {
      id: "the-limits-plainly",
      title: l("The limits, plainly", "標準のクリップボード履歴でできること"),
      paragraphs: [
        l("Before you start troubleshooting, check the limits that explain why many copied items do not appear in Win+V.", "対処を始める前に、コピーした内容が Win+V に表示されない理由を判断するため、標準機能の制限を確認してください。"),
        l("If an item has already been pushed out of the 25-entry history, was bigger than 4 MB, or was unpinned when you restarted, the fixes below will not bring it back. You can pin items you still have or save them in your notes.", "25件の履歴から押し出された項目、4 MBを超える項目、再起動前にピン留めしていなかった項目は、このあとの対処法では取り戻せません。まだ表示されている項目はピン留めするか、メモに保存できます。"),
      ],
      table: {
        caption: l("Windows clipboard history limits", "Windows のクリップボード履歴の制限"),
        headers: [l("Limit", "制限"), l("What it means", "実際の動作")],
        rows: [
          [l("25 items, maximum", "最大25件"), l("Win+V holds up to 25 entries. New copies push out the oldest unpinned item when the history is full.", "Win+V に表示できるのは最大25件です。上限に達すると、新しいコピーで未ピン留めの最も古い項目が押し出されます。")],
          [l("4 MB per item", "1件あたり4 MB"), l("Anything bigger is not saved at all. Supported formats are text, HTML and bitmap.", "上限を超えた項目は保存されません。対応形式はテキスト、HTML、ビットマップです。")],
          [l("Unpinned items are wiped on restart", "再起動で未ピン留めの項目が消える"), l("Unpinned items are cleared every time the PC restarts. Pinned items survive a restart, but turning history off in Settings erases everything, pins included.", "PC の再起動で未ピン留めの項目は消えます。ピン留めした項目は再起動後も残りますが、設定で履歴をオフにするとピン留めも含めてすべて消えます。")],
          [l("Nothing from before you turn it on", "有効にする前のコピーは対象外"), l("History only records copies made after the feature is on. Earlier copies cannot be recovered from the panel.", "履歴に残るのは、機能を有効にしたあとにコピーした内容だけです。それ以前のコピーはパネルから復元できません。")],
        ],
      },
    },
    {
      id: "fix-1-turn-history-on",
      title: l("Fix 1: Turn history on, and test it properly (30 seconds)", "対処法1：履歴をオンにして、30秒で動作を確認する"),
      paragraphs: [
        l("Start here because clipboard history is off by default. If both fresh copies appear after you enable it, you are done. If the toggle is greyed out, skip to Fix 5. If history is on and the panel is still empty, keep going to Fix 2.", "クリップボード履歴は初期状態ではオフなので、まずここから始めましょう。有効にしたあと、新しくコピーした2つの項目が両方表示されれば解決です。スイッチがグレーアウトしているときは対処法5、オンでもパネルが空なら対処法2に進みます。"),
      ],
      list: { ordered: true, items: [
        l("Press Win+V. If it offers a Turn on button, select it.", "Win+V を押し、「オンにする」ボタンが表示されたら選択します。"),
        l("You can also go to Start, Settings, System, Clipboard and set Clipboard history to On.", "スタートメニューから「設定」「システム」「クリップボード」と進み、「クリップボードの履歴」をオンにすることもできます。"),
        l("Copy two different things, such as two short words in Notepad, then press Win+V again. Both should appear, newest first.", "メモ帳に入力した短い単語など、異なる内容を2つコピーしてもう一度 Win+V を押します。両方が新しい順に表示されることを確認してください。"),
      ] },
    },
    {
      id: "fix-2-clear-and-toggle",
      title: l("Fix 2: Clear the history, then toggle it off and on", "対処法2：履歴を消去してから、オフとオンを切り替える"),
      paragraphs: [
        l("A bad or stuck entry can leave the panel blank even with history on. Save anything you need to keep before toggling history off, since that also removes pinned items.", "異常がある項目や処理が止まった項目の影響で、履歴がオンでもパネルが空になることがあります。履歴をオフにするとピン留めした項目も消えるので、残したい内容は先に別の場所に保存してください。"),
        l("If the panel works after this reset, a stuck item was likely the cause. If it goes blank again after working for a while, check the service in Fix 4.", "このリセットで表示が戻ったなら、項目の処理が止まっていた可能性があります。しばらく使えてからまた空になる場合は、対処法4でサービスを確認してください。"),
      ],
      list: { ordered: true, items: [
        l("Press Win+V and select Clear all. Or go to Settings, System, Clipboard and select Clear under Clear clipboard data. This removes everything except pinned items.", "Win+V で「すべてクリア」を選びます。または「設定」「システム」「クリップボード」と進み、「クリップボードのデータをクリア」のクリアボタンを押します。この操作ではピン留めした項目は残ります。"),
        l("Turn Clipboard history off, restart the PC, then turn it back on.", "クリップボード履歴をオフにして PC を再起動し、履歴をオンに戻します。"),
        l("Copy a few short plain-text items and press Win+V again.", "短いプレーンテキストをいくつかコピーし、もう一度 Win+V を押します。"),
      ] },
    },
    {
      id: "fix-3-restart-explorer",
      title: l("Fix 3: Restart Windows Explorer", "対処法3：エクスプローラーを再起動する"),
      paragraphs: [
        l("When copy and paste still work but Win+V shows nothing, try restarting Windows Explorer to see whether the history panel responds again.", "コピーと貼り付けはできるのに Win+V に何も出ないときは、エクスプローラーを再起動し、履歴パネルが反応するようになるか確認します。"),
      ],
      list: { ordered: true, items: [
        l("Press Ctrl + Shift + Esc to open Task Manager.", "Ctrl + Shift + Esc を押してタスク マネージャーを開きます。"),
        l("Find Windows Explorer, right-click it, and select Restart. Your taskbar will flicker for a moment.", "「エクスプローラー」を探して右クリックし、「再起動」を選びます。再起動中はタスクバーが一瞬消えることがあります。"),
        l("Copy something new and press Win+V.", "新しい内容をコピーして Win+V を押し、履歴に出るか確認します。"),
      ] },
    },
    {
      id: "fix-4-restart-clipboard-service",
      title: l("Fix 4: Restart the Clipboard User Service", "対処法4：クリップボード ユーザー サービスを再起動する"),
      paragraphs: [
        l("Windows runs clipboard history through the Clipboard User Service (cbdhsvc). If the service has stopped, clipboard history can stop working.", "Windows のクリップボード履歴は、クリップボード ユーザー サービス（cbdhsvc）を使います。このサービスが停止すると、履歴も機能しなくなることがあります。"),
      ],
      list: { ordered: true, items: [
        l("Press Win+R, type services.msc, and press Enter.", "Win+R を押し、services.msc と入力して Enter キーを押します。"),
        l("Find Clipboard User Service, right-click it, and select Restart if available. Windows may append a suffix to the name. If the service template was disabled on your own PC, restore its default startup type, Automatic (Delayed Start), and restart the PC.", "クリップボード ユーザー サービスを探して右クリックし、選べる場合は「再起動」を選びます。サービス名の末尾に識別子が付く場合があります。自分の PC でサービステンプレートが無効にされている場合は、スタートアップの種類を既定の「自動（遅延開始）」に戻し、PC を再起動してください。"),
        l("Copy something new and press Win+V.", "新しい内容をコピーして Win+V を押し、履歴に出るか確認します。"),
      ] },
    },
    {
      id: "fix-5-policy-greyed-out",
      title: l("Fix 5: Check for a policy when the toggle is greyed out", "対処法5：設定がグレーアウトしているときはポリシーを確認する"),
      paragraphs: [
        l("If you cannot turn on the Clipboard history toggle, a policy may have disabled it. This is common on work or school PCs with centrally managed settings.", "クリップボード履歴のスイッチをオンにできない場合、ポリシーで無効になっていることがあります。職場や学校の PC では、組織がまとめて設定を管理している場合があります。"),
      ],
      list: { items: [
        l("On a work or school PC, ask your IT administrator. The organisation controls the policy.", "職場や学校の PC なら、設定を管理している IT 管理者に確認してください。"),
        l("On your own PC running Windows Pro, Enterprise or Education, open the Local Group Policy Editor (gpedit.msc). Go to Computer Configuration, Administrative Templates, System, OS Policies. Open Allow Clipboard History, set it to Not Configured or Enabled, and select OK. Restart and try Fix 1 again.", "Windows Pro、Enterprise、Education を使う自分の PC なら、ローカル グループ ポリシー エディター（gpedit.msc）を開きます。「コンピューターの構成」「管理用テンプレート」「システム」「OS ポリシー」と進み、「クリップボードの履歴を許可する」を「未構成」または「有効」にして OK を押します。再起動後、対処法1をもう一度試してください。"),
        l("Windows Home does not include the Group Policy Editor. If the toggle is greyed out on Home, check whether the PC is managed through a work or school account.", "Windows Home にはグループ ポリシー エディターがありません。Home で設定がグレーアウトしている場合は、職場または学校のアカウントで PC が管理されていないか確認してください。"),
      ] },
    },
    {
      id: "fix-6-update-and-repair",
      title: l("Fix 6: Run Windows Update, then repair system files", "対処法6：Windows Update を実行し、システムファイルを修復する"),
      paragraphs: [
        l("If the panel worked before and broke after an update, or if it keeps breaking, try repairing the Windows system files that clipboard history depends on.", "以前は使えていたパネルが更新後に動かなくなったり、繰り返し不調になったりする場合は、履歴の動作に必要な Windows のシステムファイルを修復してみましょう。"),
        l("If the problem is syncing between PCs, check the account and sync settings first. Sign in to both PCs with the same Microsoft or work account, then enable clipboard sync on both.", "PC 間の同期だけがうまくいかない場合は、まずアカウントと同期設定を確認します。両方の PC で同じ Microsoft アカウントまたは職場のアカウントにサインインし、クリップボードの同期をオンにしてください。"),
      ],
      list: { ordered: true, items: [
        l("Install any pending Windows updates and restart.", "未適用の Windows 更新プログラムをインストールして再起動します。"),
        l("Open Command Prompt as administrator. Run DISM.exe /Online /Cleanup-Image /RestoreHealth first. Once it completes successfully, run sfc /scannow.", "コマンド プロンプトを管理者として開き、まず DISM.exe /Online /Cleanup-Image /RestoreHealth を実行します。正常に完了したら sfc /scannow を実行します。"),
        l("Restart, turn history on if needed, and test with two fresh copies.", "再起動し、必要なら履歴をオンに戻して、新たに2つの項目をコピーして試します。"),
      ] },
    },
    {
      id: "fix-7-new-account-test",
      title: l("Fix 7: Test a new local Windows account", "対処法7：新しい Windows ローカルアカウントで試す"),
      paragraphs: [
        l("Testing with a new local account helps you work out whether the problem is in your user profile or affects Windows as a whole.", "新しいローカルアカウントで試すと、問題が普段使っているユーザープロファイルにあるのか、Windows 全体に及ぶのかを切り分けられます。"),
      ],
      list: { ordered: true, items: [
        l("Create a new local account in Settings, Accounts, Other users.", "「設定」「アカウント」「他のユーザー」から新しいローカルアカウントを作成します。"),
        l("Sign in to it, turn clipboard history on, and copy two items.", "作成したアカウントにサインインし、履歴をオンにして2つの項目をコピーします。"),
        l("If Win+V works there, the problem is specific to your usual account. Moving to a fresh profile is one way to resolve it. If it fails in the new account too, report the system-wide problem through Feedback Hub with your Windows build and the steps that reproduce it.", "新しいアカウントで Win+V が動くなら、普段のアカウントに固有の問題です。新しいプロファイルに移行する方法があります。新しいアカウントでも動かなければ、Windows のビルド番号と再現手順を添えてフィードバック Hub で報告してください。"),
      ] },
    },
    {
      id: "check-for-another-clipboard-manager",
      title: l("Check for another clipboard manager first", "別のクリップボード管理ツールとの競合を確認する"),
      paragraphs: [
        l("If you already use a clipboard manager, or you tried one before, it can take over the clipboard and leave Win+V with nothing to show. Two clipboard managers running at once can fight over the same copies.", "すでに別のクリップボード管理ツールを使っている場合や、以前試したツールがまだ動いている場合は、そのツールの影響で Win+V に何も表示されないことがあります。管理ツールを同時に動かすと、同じコピーを処理するときに競合する場合があります。"),
        l("Close or pause the other clipboard manager completely. Do not just minimise it. Check the system tray and quit it from there.", "別のクリップボード管理ツールを完全に終了するか、一時停止します。最小化だけでは止まりません。通知領域を確認し、そこから終了してください。"),
        l("Copy two short plain-text items and press Win+V.", "短いプレーンテキストを2つコピーして Win+V を押し、両方が履歴に出るか確認します。"),
        l("If history works now, the other app was likely involved. You can keep using Win+V on its own. If you prefer a dedicated manager, try running one at a time to avoid the same conflict.", "これで履歴が表示されれば、別のアプリが影響していた可能性があります。Win+V だけで作業を続けられます。専用ツールを使う場合は、同じ競合を避けるため、一度に1つずつ動かしてみてください。"),
      ],
    },
    {
      id: "fix-8-when-to-stop-fixing",
      title: l("When Win+V is enough, and when to keep a longer history", "Win+V で十分なときと、履歴をもっと長く残したいとき"),
      paragraphs: [
        l("If Win+V works after these steps and you mainly use it for recent copies, you can keep using it. Pin the items you return to often, or save important snippets in your notes. If it still fails on a new account, send the details through Feedback Hub as described in Fix 7.", "この手順で Win+V が直り、主に最近のコピーを使うなら、そのまま使い続けられます。よく使う項目はピン留めするか、大切な内容はメモに保存しておきましょう。新しいアカウントでも動かない場合は、対処法7の手順に従ってフィードバック Hub で報告できます。"),
        l("If you often need to find something you copied before a restart, ClipsX is a free, open-source option. It saves your history locally across restarts and lets you search your copies without an account or Win+V's 25-item cap.", "再起動前にコピーした内容をよく探すなら、無料でオープンソースの ClipsX も選択肢の一つです。履歴を端末に保存するため再起動後も残り、アカウントなしで検索できます。Win+V の25件の上限もありません。"),
      ],
      links: [
        { label: l("Download ClipsX", "ClipsX をダウンロード"), href: "/download" },
        { label: l("ClipsX on GitHub", "GitHub の ClipsX"), href: "https://github.com/azure06/clipsx" },
      ],
    },
    {
      id: "faq",
      title: l("Frequently asked questions", "よくある質問"),
      paragraphs: [
        l("Why is my Windows clipboard history not working?", "Windows のクリップボード履歴が使えなくなるのはなぜですか？"),
        l("Start by checking whether history is on. Press Win+V and select Turn on, or enable Clipboard history in Settings, System, Clipboard. If it is on and still empty, clear the history (Fix 2), restart Windows Explorer (Fix 3), or restart the Clipboard User Service (Fix 4). If the toggle is greyed out, check for a policy (Fix 5).", "まず履歴がオンか確認します。Win+V で「オンにする」を選ぶか、「設定」「システム」「クリップボード」から有効にします。オンでも空のままなら、履歴の消去（対処法2）、エクスプローラーの再起動（対処法3）、サービスの再起動（対処法4）を試してください。設定がグレーアウトしていれば、ポリシーを確認します（対処法5）。"),
        l("Why is Win+V not working when I press the shortcut?", "Win+V のショートカットキーを押しても反応しないのはなぜですか？"),
        l("First check whether the panel opens at all. If it opens with only a Turn on button, history is off (Fix 1). If nothing opens, another app may be intercepting the shortcut, or Explorer may need a restart (Fix 3). If Ctrl+C and Ctrl+V still work, focus on the history feature.", "最初にパネルが開くか確かめます。「オンにする」だけが出るなら履歴はオフです（対処法1）。何も開かない場合は、別のアプリがショートカットを使っているか、エクスプローラーの再起動が必要な可能性があります（対処法3）。Ctrl+C と Ctrl+V が使えるなら、履歴機能に絞って確認してください。"),
        l("Why did my clipboard history disappear after a restart?", "PC を再起動したあとにクリップボード履歴が消えたのはなぜですか？"),
        l("Windows clears unpinned history on every restart by design. Pin the items you need to keep from the Win+V panel. Pins survive restarts. Turning history off in Settings erases everything, pins included. Save anything important in your notes before you switch it off.", "Windows の仕様で、再起動すると未ピン留めの履歴は消えます。残したい項目は Win+V のパネルでピン留めしてください。ピン留めした項目は再起動後も残りますが、設定で履歴をオフにするとすべて消えます。大切な内容はオフにする前にメモに保存してください。"),
        l("Why is the clipboard history toggle in Settings greyed out?", "Windows の設定でクリップボード履歴がグレーアウトしているのはなぜですか？"),
        l("A policy may have disabled it. On work or school PCs, ask IT. On your own Pro, Enterprise or Education PC, check Allow Clipboard History under Computer Configuration, Administrative Templates, System, OS Policies in the Group Policy Editor (Fix 5).", "ポリシーで無効になっている可能性があります。職場や学校の PC なら IT 管理者に確認してください。自分の Pro、Enterprise、Education の PC なら、グループ ポリシー エディターの「コンピューターの構成」「管理用テンプレート」「システム」「OS ポリシー」にある「クリップボードの履歴を許可する」を確認します（対処法5）。"),
        l("Why is my clipboard history blank even though it is enabled?", "クリップボード履歴を有効にしているのに、何も表示されないのはなぜですか？"),
        l("An entry or service may be stuck. Clear the history and toggle the feature off, restart, and turn it back on (Fix 2). If needed, restart Windows Explorer (Fix 3) and the Clipboard User Service (Fix 4). Test with short plain-text copies. Items over 4 MB or in formats other than text, HTML and bitmap are not stored.", "項目の処理やサービスが止まっている場合があります。履歴を消去して機能をオフにし、再起動後にオンに戻します（対処法2）。必要に応じてエクスプローラー（対処法3）やクリップボード ユーザー サービス（対処法4）を再起動します。短いプレーンテキストで試してください。4 MBを超える項目や、テキスト、HTML、ビットマップ以外の形式は保存されません。"),
        l("Why is clipboard history not syncing to my other PC?", "クリップボード履歴がもう一方の PC に同期されないのはなぜですか？"),
        l("Both PCs must be signed in with the same Microsoft account or the same work account, and clipboard sync must be on for each one. If you use manual sync, select the cloud icon on the text item you want to send.", "両方の PC で同じ Microsoft アカウントまたは職場のアカウントにサインインし、それぞれでクリップボードの同期をオンにしてください。手動同期を使っている場合は、送りたいテキスト項目のクラウドアイコンを選びます。"),
        l("Can I increase the clipboard history limit?", "Windows 標準のクリップボード履歴で保存件数の上限を増やせますか？"),
        l("Windows offers no setting to raise the 25-item cap or the 4 MB per-item limit, or to keep unpinned items after a restart. The Windows clipboard history limits article covers these rules in detail.", "25件の上限や1件あたり4 MBの制限を引き上げる設定や、再起動後に未ピン留めの項目を保持する設定はありません。詳しくは Windows のクリップボード履歴の制限を解説した記事をご覧ください。"),
      ],
      links: [
        { label: l("Windows clipboard history: the 25-item limit and how to overcome it", "Windows のクリップボード履歴：25件の上限と対処法"), href: "/blog/windows-clipboard-history-limit" },
      ],
    },
  ],
  resources: [
    { label: l("Download ClipsX", "ClipsX をダウンロード"), href: "/download" },
    { label: l("Windows clipboard history limits", "Windows のクリップボード履歴の制限"), href: "/blog/windows-clipboard-history-limit" },
    { label: l("ClipsX on GitHub", "GitHub の ClipsX"), href: "https://github.com/azure06/clipsx" },
  ],
};

const aiClipboardComparison: BlogPost = {
  category: 'comparisons',
  slug: "ai-clipboard-managers-compared",
  date: "2026-12-05",
  topic: l("Comparisons", "比較"),
  title: l("AI clipboard managers compared: what the AI does, what it costs, and what happens to your secrets", "AIクリップボードマネージャーを比較：AIが実際に行うこと、価格、そして秘密情報の扱い"),
  excerpt: l('Compare eight apps on features, price and how they handle passwords.', '8 つのアプリの機能、料金、パスワードの扱いを比較します。'),
  description: l("Eight AI clipboard managers compared on what the AI actually does, what each one costs, how they treat copied passwords and keys, and which ones offer MCP.", "AIクリップボードマネージャー8製品を、AIが実際に行うこと、価格、コピーしたパスワードやキーの扱い、MCPへの対応という観点で比較します。"),
  takeaway: l("Start free: ClipsX, Clipth, Advanced Paste and the free Clypy plan cover the four AI jobs between them. Pay only for a specific need, such as phone sync or the stronger secret handling in Stashcut and RAAD.", "まずは無料から始めましょう。ClipsX、Clipth、Advanced Paste、Clypyの無料プランで、AIの4つの仕事はひと通りカバーできます。支払うのは、スマホとの同期や、StashcutやRAADの手厚いシークレット保護など、具体的に必要なものがあるときだけで十分です。"),
  image: {
    src: "/images/blog/ai-clipboard-managers-compared.webp",
    width: 1600,
    height: 900,
    alt: l("The yellow clipboard mascot compares a row of clipboard tools, with price tags and a padlocked key nearby.", "黄色いクリップボードのマスコットが、値札と南京錠のかかった鍵のそばで、並んだクリップボードツールを見比べている。"),
    caption: l("Eight AI clipboard managers, four AI jobs, three ways of paying, and one question that matters: what happens to your secrets.", "AIクリップボードマネージャー8製品。AIの仕事は4種類、支払い方法は3通り。そして大切な問いは1つ、秘密情報はどう扱われるのか。"),
  },
  sections: [
    {
      id: "the-short-answer",
      title: l("The short answer", "まず結論"),
      paragraphs: [
        l("Every clipboard manager now claims to have AI. The word hides four different jobs, three different ways of paying, and very different answers to one awkward question: what happens when you copy a password?", "いまや、どのクリップボードマネージャーもAI搭載をうたいます。しかし、その一言の裏には、4種類の異なる仕事、3通りの支払い方法、そして「パスワードをコピーしたらどうなるのか」という厄介な問いへの、製品ごとにまったく違う答えが隠れています。"),
        l("The short answer first. If you want AI features and pay nothing, ClipsX, Clipth and PowerToys Advanced Paste are free, and Clypy keeps its local history and search free. If you want the strongest protection for copied secrets, Stashcut, RAAD and Clipth are ahead of the rest. If you want your AI assistant to read and write your clipboard, six of the eight tools here now offer MCP. And if you do not use a Mac, your shortlist shrinks fast: most of this category is Mac only.", "結論を先に言います。AI機能が欲しくてお金を払いたくないなら、ClipsX、Clipth、PowerToys Advanced Pasteが無料で、Clypyはローカルの履歴と検索が無料です。コピーした秘密情報の保護を最優先するなら、Stashcut、RAAD、Clipthが一歩先を行きます。AIアシスタントにクリップボードの読み書きをさせたいなら、ここで紹介する8製品のうち6製品がMCPに対応しています。そしてMacを使っていない場合、候補はぐっと絞られます。このカテゴリの多くはMac専用です。"),
      ],
    },
    {
      id: "the-eight-tools-at-a-glance",
      title: l("The eight tools at a glance", "8製品を一覧で比較"),
      paragraphs: [
        l("Eight tools, four AI jobs, three ways of paying. This table is the whole comparison on one screen, and the sections below unpack each column.", "8製品、AIの仕事は4種類、支払い方法は3通り。この表が比較の全体像です。各列の詳しい内容は、このあとのセクションで説明します。"),
        l("Prices and features were checked on each maker site on December 5, 2026. Prices in this category change often, so check the maker page before you pay.", "価格と機能は、2026年12月5日に各メーカーの公式サイトで確認しました。このカテゴリの価格は変わりやすいので、支払う前にメーカーのページで最新情報を確認してください。"),
      ],
      table: {
        caption: l("AI clipboard managers compared", "AIクリップボードマネージャーの比較表"),
        headers: [l("Tool", "ツール"), l("Platforms", "対応プラットフォーム"), l("Price", "価格"), l("What the AI actually does", "AIが実際に行うこと"), l("MCP", "MCP"), l("Secret handling", "シークレットの扱い"), l("Open source", "オープンソース")],
        rows: [
          [l("ClipsX", "ClipsX"), l("Windows, macOS, Linux", "Windows、macOS、Linux"), l("Free", "無料"), l("Search by meaning, ask questions with Recall, Rewrite transforms. Runs on your own local Ollama models", "意味による検索、Recallでの質問応答、Rewriteによる書き換え。自分のローカルOllamaモデルで動作"), l("Read and write, 8 tools, off by default", "読み取りと書き込み、ツール8種類、初期状態はオフ"), l("Detects known credential formats and hides those clips, out of search and assistants", "既知の認証情報の形式を検出してそのクリップを隠し、検索とアシスタントから除外"), l("Yes, Apache-2.0", "はい、Apache-2.0")],
          [l("Stashcut", "Stashcut"), l("macOS", "macOS"), l("€2.99 a month", "月額2.99ユーロ"), l("Search by meaning with a built in model, Ask with citations, five AI actions, screenshot text recognition", "内蔵モデルによる意味検索、出典付きのAsk、AIアクション5種類、スクリーンショットの文字認識"), l("Read only, 3 tools, off by default", "読み取りのみ、ツール3種類、初期状態はオフ"), l("Detects secrets at copy time and keeps them out of history. Paste guard warns before risky pastes", "コピー時にシークレットを検出して履歴に入れない。貼り付けガードが危険な貼り付けの前に警告"), l("No", "いいえ")],
          [l("RAAD", "RAAD"), l("macOS", "macOS"), l("Subscription, or one time Lifetime", "サブスクリプション、または買い切りのLifetime"), l("Search by meaning on device. No built in assistant. Your AI tools do the asking through MCP", "端末上の意味検索。アシスタントは内蔵せず、質問はMCP経由で自分のAIツールが行う"), l("Read and write, write is opt in with an audit trail", "読み取りと書き込み。書き込みはオプトインで監査証跡あり"), l("Redacts keys and tokens before storage. Ignores password managers", "保存前にキーやトークンをマスキング。パスワードマネージャーからのコピーは無視"), l("No", "いいえ")],
          [l("Clypy", "Clypy"), l("macOS, Windows, Linux, iOS, Android", "macOS、Windows、Linux、iOS、Android"), l("Free local. Pro $29.99 once, $19.99 on offer at the time of writing", "ローカル利用は無料。Proは買い切り29.99ドル、確認時はセール価格19.99ドル"), l("Search by meaning and text recognition in images, on device. Agent memory through MCP", "端末上の意味検索と画像の文字認識。MCP経由でエージェントのメモリにも"), l("Read and write, Pro only", "読み取りと書き込み、Proのみ"), l("Secrets never show up in agent search results. Sync is end to end encrypted", "シークレットはエージェントの検索結果に決して表示されない。同期はエンドツーエンド暗号化"), l("No", "いいえ")],
          [l("Paste", "Paste"), l("macOS, iOS, iPadOS", "macOS、iOS、iPadOS"), l("$2.49 a month, $29.99 billed annually. Lifetime plan exists", "月額2.49ドル、年払い29.99ドル。Lifetimeプランもあり"), l("Suggests what you will paste next and offers writing tools, both via Apple Intelligence. Text search inside screenshots", "Apple Intelligenceによる次に貼る内容の提案と文章作成ツール。スクリーンショット内のテキスト検索"), l("Read and write, search plus organising into pinboards", "読み取りと書き込み、検索とピンボードへの整理"), l("Rules to ignore passwords and sensitive apps. Option to ignore confidential content", "パスワードや機密性の高いアプリを無視するルール。機密コンテンツを無視する設定も"), l("No", "いいえ")],
          [l("Pickclip", "Pickclip"), l("macOS", "macOS"), l("$10 once, early pricing", "買い切り10ドル、アーリープライシング"), l("AI actions on anything you copy, search by meaning, screenshot OCR, dictation. Apple Intelligence or your local Ollama", "コピーした内容へのAIアクション、意味検索、スクリーンショットのOCR、音声入力。Apple IntelligenceまたはローカルのOllama"), l("Read and write, off by default, token protected", "読み取りと書き込み、初期状態はオフ、トークンで保護"), l("Password manager and concealed clips are never shared with agents", "パスワードマネージャーと非表示クリップはエージェントに共有されない"), l("No", "いいえ")],
          [l("Clipth", "Clipth"), l("macOS", "macOS"), l("Free", "無料"), l("Offline search by meaning with Apple NLEmbedding, OCR indexing. No chat assistant", "Apple NLEmbeddingによるオフラインの意味検索、OCRインデックス。チャット型アシスタントはなし"), l("Read and write, answers redacted by default", "読み取りと書き込み、回答は初期状態でマスキング済み"), l("Automatic redaction in the app, in exports and in MCP answers", "アプリ内、エクスポート、MCPの回答で自動マスキング"), l("Yes, MIT", "はい、MIT")],
          [l("PowerToys Advanced Paste", "PowerToys Advanced Paste"), l("Windows", "Windows"), l("Free", "無料"), l("Paste time transforms with a model you choose, online or local. Local OCR. No history search of its own", "選んだモデルによる貼り付け時の変換、オンラインまたはローカル。ローカルOCR。独自の履歴検索はなし"), l("None", "なし"), l("No secret detection documented", "シークレット検出の記載なし"), l("Yes, MIT", "はい、MIT")],
        ],
      },
    },
    {
      id: "what-ai-means",
      title: l("What AI means in a clipboard manager", "クリップボードマネージャーにおけるAIとは"),
      paragraphs: [
        l("The label covers four separate jobs. Most tools do one or two of them. Only a few do all four.", "AIという言葉は、4つの別々の仕事をまとめたものです。ほとんどの製品はそのうち1つか2つしか行いません。4つすべてを行う製品は少数です。"),
        l("The first job is search by meaning. You type what you remember, in your own words, and the tool finds the clip even when the words do not match. ClipsX, Stashcut, RAAD, Clypy, Pickclip and Clipth all do this. In most of them the matching runs on your own machine. ClipsX uses an embedding model you pick yourself from Ollama. Stashcut and Clipth ship a model inside the app. Pickclip uses Apple Intelligence or your local Ollama.", "1つ目の仕事は、意味による検索です。覚えている内容を自分の言葉で入力すると、単語が一致しなくても目的のクリップを見つけます。ClipsX、Stashcut、RAAD、Clypy、Pickclip、Clipthがこれに対応しています。マッチング処理は、ほとんどの製品で自分のマシン上で動きます。ClipsXはOllamaから自分で選んだ埋め込みモデルを使います。StashcutとClipthはモデルをアプリに内蔵しています。PickclipはApple Intelligenceか、ローカルのOllamaを使います。"),
        l("The second job is asking your clipboard questions. You ask in plain language and get an answer built from your history, ideally with links back to the clips it used. Stashcut does this with citations. ClipsX does it with Recall, which traces each answer back to the source clips. Both need a chat model. In ClipsX that model is your own local Ollama setup.", "2つ目の仕事は、クリップボードへの質問です。普通の言葉で質問すると、履歴をもとに作られた答えが返ってきます。理想は、根拠になったクリップへのリンク付きです。Stashcutは出典付きでこれを行います。ClipsXはRecallで行い、各回答を元のクリップまでたどれるようにしています。どちらもチャットモデルが必要です。ClipsXの場合、そのモデルは自分のローカルOllama環境です。"),
        l("The third job is transforming text as you copy or paste it. Summarise this. Fix the spelling. Translate it. Pickclip builds its whole interface around actions like these, and lets you describe your own in plain English. Stashcut offers five built in actions. ClipsX has Rewrite for messages you copied. PowerToys Advanced Paste does transforms at paste time, with a model provider you choose.", "3つ目の仕事は、コピーや貼り付けのときのテキスト変換です。要約する。誤字を直す。翻訳する。Pickclipはこうしたアクションを中心にインターフェース全体を作っていて、自分のアクションを平易な英語で説明して作ることもできます。Stashcutには5つの内蔵アクションがあります。ClipsXには、コピーしたメッセージ向けのRewriteがあります。PowerToys Advanced Pasteは、選んだモデルプロバイダーを使って貼り付け時に変換します。"),
        l("The fourth job is reading screenshots. You copy an image, and the text inside it becomes searchable. Stashcut, Clypy, Paste, Pickclip, Clipth and Advanced Paste all read text in images in some form. RAAD makes screenshots searchable by the text inside them too.", "4つ目の仕事は、スクリーンショットの読み取りです。画像をコピーすると、その中の文字が検索できるようになります。Stashcut、Clypy、Paste、Pickclip、Clipth、Advanced Pasteはいずれも何らかの形で画像内の文字を読み取ります。RAADも、スクリーンショットをその中の文字で検索できるようにします。"),
        l("One honest note. None of this needs a cloud account by itself. The split in this category is not AI versus no AI. It is local models versus remote ones, and most of these tools let you stay local if you want to.", "正直な注意を1つ。これらの機能は、それ自体ではクラウドのアカウントを必要としません。このカテゴリの分かれ目は、AIがあるかないかではありません。ローカルのモデルか、リモートのモデルかです。そして、ほとんどの製品は、望めばローカルだけで使い続けられます。"),
      ],
    },
    {
      id: "the-price-ladder",
      title: l("The price ladder", "価格の段階"),
      paragraphs: [
        l("The free rung is stronger than it used to be. ClipsX costs nothing and has no paid tier. Clipth costs nothing. Advanced Paste costs nothing because it is part of Microsoft PowerToys. Clypy keeps unlimited local history, search by meaning and image text recognition in its free plan, and charges only for sync and agent access.", "無料の段は、以前より強力になりました。ClipsXは完全無料で、有料プランはありません。Clipthも無料です。Advanced PasteはMicrosoft PowerToysの一部なので無料です。Clypyは、無制限のローカル履歴、意味による検索、画像の文字認識を無料プランに含め、課金するのは同期とエージェント連携だけです。"),
        l("The middle rung is the one time payment, roughly ten to thirty dollars. Pickclip is $10 once at its early pricing. Clypy Pro is $29.99 once, listed at $19.99 on offer when we checked, and it covers every platform including phones. Paste also sells a Lifetime plan next to its subscription, although its pricing page does not state the Lifetime price.", "真ん中の段は、買い切りでおおよそ10ドルから30ドルです。Pickclipはアーリープライシングで買い切り10ドル。Clypy Proは買い切り29.99ドルで、確認時はセールで19.99ドルと表示され、スマホを含むすべてのプラットフォームで使えます。Pasteもサブスクリプションの横にLifetimeプランを販売していますが、価格ページにはLifetimeの価格が書かれていません。"),
        l("The top rung is the subscription. Stashcut is €2.99 a month, billed monthly, covering up to three Macs. Paste is $2.49 a month, billed as $29.99 a year. RAAD sells a Personal subscription next to its Lifetime option, with prices shown in your local currency.", "一番上の段はサブスクリプションです。Stashcutは月額2.99ユーロの月払いで、最大3台のMacで使えます。Pasteは月額2.49ドルで、請求は年29.99ドルです。RAADはLifetimeの選択肢の横にPersonalサブスクリプションを販売していて、価格は現地通貨で表示されます。"),
        l("What does the subscription buy you? Mostly polish, sync when it exists, and a maker who answers the mail. Stashcut says this plainly on its pricing page. What it does not buy is a different kind of AI. The free tools in this list run the same four jobs.", "サブスクリプションで買えるものは何でしょうか。主に、磨き上げられた使い心地、存在する場合は同期、そしてメールに答えてくれるメーカーです。Stashcutは価格ページでこの点を率直に述べています。買えないのは、別種のAIです。このリストの無料製品も、同じ4つの仕事をこなします。"),
      ],
    },
    {
      id: "the-secrets-question",
      title: l("The secrets question", "シークレットをどう扱うか"),
      paragraphs: [
        l("A clipboard sees everything. Passwords, API keys, card numbers, one time codes. What each tool does with them is the biggest real difference in this comparison.", "クリップボードはすべてを見ています。パスワード、APIキー、カード番号、ワンタイムコード。それらをどう扱うかが、この比較でいちばん大きな実質的な違いです。"),
        l("Stashcut detects secrets the moment you copy them and keeps them out of history. It also warns you before you paste something that looks like a credential into a chat, a terminal or a browser. RAAD strips keys and tokens before they reach storage, ignores copies from password managers, and never records anything an app marks as concealed. Clipth masks API keys, passwords and phone numbers everywhere it shows your history, including in exports and in the answers it gives to AI agents.", "Stashcutは、コピーした瞬間にシークレットを検出して、履歴に入れません。認証情報らしい内容をチャットやターミナル、ブラウザーに貼り付けようとすると、事前に警告もします。RAADは、キーやトークンを保存前に取り除き、パスワードマネージャーからのコピーを無視し、アプリが非表示とマークした内容は一切記録しません。Clipthは、APIキーやパスワード、電話番号を、履歴を表示するすべての場所でマスクします。エクスポートやAIエージェントへの回答も含まれます。"),
        l("The rest are thinner. Clypy keeps secrets out of what agents find through its search. Pickclip never shares password manager or concealed clips with agents. Paste lets you set rules to ignore passwords and sensitive apps. Advanced Paste documents no secret detection at all.", "残りの製品は薄めです。Clypyは、エージェントが検索で見つける範囲からシークレットを外しています。Pickclipは、パスワードマネージャーと非表示クリップをエージェントに共有しません。Pasteは、パスワードや機密性の高いアプリを無視するルールを設定できます。Advanced Pasteには、シークレット検出の記載がまったくありません。"),
        l("ClipsX sits in the middle. It has a built in secret detector that recognises real credential formats: provider API keys, private keys, passwords inside URLs, Authorization headers, and settings written as a name with a value. A clip that matches is hidden, kept out of meaning search, kept away from AI assistants, and can be cleared on its own. There is also a 'Don't save detected secrets' option, so a recognised credential can be left out of history entirely. What it does not do is flag a bare password just because it looks random, and it does not warn you before a risky paste the way Stashcut does. Stashcut and RAAD still go further in those two places.", "ClipsXは中間に位置します。実際の認証情報の形式を認識するシークレット検出が組み込まれています。各社のAPIキー、秘密鍵、URLに含まれるパスワード、Authorizationヘッダー、名前と値の形で書かれた設定などです。一致したクリップは非表示になり、意味検索からも、AIアシスタントの手の届く範囲からも外れ、自動で消去もできます。検出されたシークレットを保存しない設定もあり、認識された認証情報は履歴に残さずにすみます。一方で、ランダムに見えるというだけの理由で素のパスワードを検出はしませんし、Stashcutのように危険な貼り付けの前に警告もしません。その2点ではStashcutとRAADがまだ先を行っています。"),
      ],
    },
    {
      id: "mcp-compared",
      title: l("MCP compared", "MCPを比べる"),
      paragraphs: [
        l("MCP is the standard that lets an AI assistant use tools outside its own chat. In this category it means Claude Code, Codex, Cursor and similar tools can work with your clipboard history.", "MCPは、AIアシスタントが自分のチャットの外にあるツールを使えるようにする標準規格です。このカテゴリでは、Claude Code、Codex、Cursorのようなツールが、あなたのクリップボード履歴を扱えるようになることを意味します。"),
        l("A year ago this was rare. Now six of the eight tools here ship it. The difference is what the agent is allowed to do.", "1年前は珍しい機能でした。いまは、ここで紹介する8製品のうち6製品が搭載しています。違いは、エージェントに何を許可するかです。"),
        l("Read only is the cautious end. Stashcut gives agents three tools: search, fetch one clipping, and see the newest ones. It cannot write, delete or paste. Its server is off by default.", "読み取り専用は慎重な側です。Stashcutはエージェントに3つのツールを与えます。検索、クリップ1件の取得、最新のクリップの表示です。書き込み、削除、貼り付けはできません。サーバーは初期状態ではオフです。"),
        l("Read and write is the useful end, and it needs trust. ClipsX offers eight tools. Five read. Three write: creating clips, organising them, and undoing an agent action. The server is off by default, runs only on your own machine, and read only is the default grant. RAAD makes write access opt in and logs every write in an audit trail. Clypy lets agents save clips and search them later, as a shared memory between tools, and keeps secrets out of the results. Pickclip lets agents run your actions on clips and put results back on your clipboard. Clipth lets agents tag, pin, delete and create snippets, with protected clips redacted in its answers unless you opt in to raw access. Paste lets agents search and organise items into pinboards.", "読み書きできる側は便利ですが、信頼が必要です。ClipsXは8つのツールを提供します。5つが読み取り用です。3つが書き込み用で、クリップの作成、整理、エージェントの操作の取り消しができます。サーバーは初期状態ではオフで、自分のマシン上でのみ動き、初期の権限は読み取り専用です。RAADは書き込みをオプトインにし、すべての書き込みを監査証跡に記録します。Clypyは、エージェントがクリップを保存してあとで検索できるようにし、ツール間で共有するメモリとして使わせます。そして結果からシークレットを外します。Pickclipは、エージェントがクリップにアクションを実行し、結果をクリップボードに戻せるようにします。Clipthは、エージェントによるタグ付け、ピン留め、削除、スニペットの作成を許可し、保護されたクリップは、未加工のアクセスを選ばない限り回答の中でマスクされます。Pasteは、エージェントが項目を検索し、ピンボードに整理できるようにします。"),
        l("Advanced Paste has no MCP. Its AI path is the model provider you plug into PowerToys itself.", "Advanced PasteにMCPはありません。そのAIの経路は、PowerToys自体に接続するモデルプロバイダーです。"),
      ],
    },
    {
      id: "which-one-fits-whom",
      title: l("Which one fits whom", "誰にどれが向くか"),
      paragraphs: [
        l("If you use Windows or Linux, start with ClipsX or Clypy. Advanced Paste is worth having on Windows for transforms and OCR, but it keeps no searchable history of its own, so it pairs with a history tool rather than replacing one.", "WindowsやLinuxを使うなら、まずClipsXかClypyです。Advanced Pasteは、変換とOCRのためにWindowsに入れておく価値がありますが、検索できる独自の履歴を持たないため、履歴ツールと組み合わせるものであって、置き換えるものではありません。"),
        l("If you are Mac only and copy secrets all day, look at Stashcut or RAAD first. Their secret handling is the best in this list, and both keep everything on the Mac.", "Macだけで、一日中シークレットをコピーするなら、まずStashcutかRAADを見てください。シークレットの扱いはこのリストで最良で、どちらもすべてをMac上に保持します。"),
        l("If you want an iPhone in the picture, the choice narrows to Paste and Clypy. Paste syncs through iCloud inside the Apple world. Clypy syncs across Apple, Windows, Linux and Android with end to end encryption, and its local plan is free.", "iPhoneも含めたい場合、選択肢はPasteとClypyに絞られます。PasteはAppleの世界の中でiCloud経由で同期します。ClypyはApple、Windows、Linux、Androidの間でエンドツーエンド暗号化つきで同期し、ローカルプランは無料です。"),
        l("If you want to read the source code of the tool that holds your history, the open source options are ClipsX, Clipth and PowerToys. Clipth is Mac only. ClipsX is the only one of the three that runs on Windows, macOS and Linux with search by meaning and MCP built in.", "履歴を預けるツールのソースコードを読みたい場合、オープンソースの選択肢はClipsX、Clipth、PowerToysです。ClipthはMac専用です。ClipsXは3つのうち唯一、Windows、macOS、Linuxで動き、意味による検索とMCPを内蔵しています。"),
        l("If you want AI actions at the moment you copy, Pickclip is built for exactly that, at $10 once, as long as your Mac runs macOS 26 on Apple Silicon.", "コピーした瞬間にAIアクションを使いたいなら、Pickclipはまさにそのために作られています。買い切り10ドルで、MacがApple Silicon上のmacOS 26で動いていることが条件です。"),
      ],
    },
    {
      id: "where-clipsx-wins-and-loses",
      title: l("Where ClipsX wins, and where it loses", "ClipsXが勝つところ、負けるところ"),
      paragraphs: [
        l("ClipsX wins on reach and price. It is free, with no paid tier and no account needed for the app itself. It runs on Windows, macOS and Linux. It is open source under Apache-2.0, so anyone can read what it does with your history. Its MCP server has the widest tool set in this list, and Recall answers questions with the source clips attached, so you can check the answer instead of trusting it.", "ClipsXが勝つのは、対応範囲と価格です。無料で、有料プランはなく、アプリ自体にアカウントは不要です。Windows、macOS、Linuxで動きます。Apache-2.0のオープンソースなので、履歴をどう扱うかは誰でも読んで確認できます。MCPサーバーはこのリストで最もツールが豊富で、Recallは元のクリップを添えて質問に答えるので、答えを鵜呑みにせず自分で確かめられます。"),
        l("ClipsX loses in four places, plainly. It has no mobile app, while Paste and Clypy both reach your phone. It has no clipboard sync, while Clypy syncs across devices and Paste syncs inside the Apple world. Its secret detection covers known credential formats only, where Stashcut and RAAD go further, as the secrets section above says. And it is a young project. Clipth also means ClipsX is no longer the only free open source option with search by meaning and MCP, although Clipth is Mac only.", "ClipsXが負けるのは、率直に4点です。モバイルアプリがありません。PasteもClypyもスマホに届きます。クリップボードの同期もありません。Clypyは端末間で同期し、PasteはAppleの世界の中で同期します。シークレット検出は既知の認証情報の形式のみが対象で、その点では上のセクションで述べたとおり、StashcutとRAADが先を行っています。そして、若いプロジェクトです。さらにClipthの登場で、意味による検索とMCPを備えた無料のオープンソースはClipsXだけではなくなりました。ただしClipthはMac専用です。"),
        l("If those losses do not bite you, ClipsX is free at clipsx.app, and the source is on GitHub.", "それらの弱点が気にならないなら、ClipsXはclipsx.appで無料で入手でき、ソースはGitHubにあります。"),
      ],
      links: [
        { label: l("Download ClipsX", "ClipsX をダウンロード"), href: "/download" },
        { label: l("ClipsX on GitHub", "GitHub の ClipsX"), href: "https://github.com/azure06/clipsx" },
      ],
    },
    {
      id: "faq",
      title: l("Frequently asked questions", "よくある質問"),
      paragraphs: [
        l("Is an AI clipboard manager worth paying for?", "AIクリップボードマネージャーに本当にお金を払う価値はありますか？"),
        l("For most people, start free. ClipsX, Clipth, Advanced Paste and the free Clypy plan cover search by meaning, transforms and screenshot text between them. Pay when a specific thing you need sits behind the price, such as phone sync, or the secret handling in Stashcut and RAAD.", "ほとんどの人は、まず無料から始めてください。ClipsX、Clipth、Advanced Paste、Clypyの無料プランで、意味による検索、変換、スクリーンショットの文字認識はひと通りカバーできます。支払うのは、スマホとの同期や、StashcutとRAADのシークレット保護など、必要な具体的なものが価格の向こうにあるときです。"),
        l("Which of these work on Windows or Linux?", "WindowsやLinuxでも使えるのは、この中のどれですか？"),
        l("ClipsX and Clypy run on Windows, macOS and Linux, and Clypy adds iPhone and Android. Advanced Paste is Windows only. The other five are Mac only, and Paste adds iPhone and iPad.", "ClipsXとClypyはWindows、macOS、Linuxで動き、ClypyはiPhoneとAndroidにも対応します。Advanced PasteはWindows専用です。残りの5製品はMac専用で、PasteはiPhoneとiPadにも対応します。"),
        l("Do these tools send my clipboard to the cloud?", "これらのツールは、私のクリップボードの内容をクラウドに送りますか？"),
        l("The history stays on your device in all eight tools. What can leave is the text you send to a model. Tools that run local models, such as ClipsX with your Ollama setup, Stashcut with its built in model, or Pickclip with Apple Intelligence, keep that text on your machine too. If a tool offers a remote model endpoint and you choose it, your text goes to that provider.", "履歴は、8製品すべてで端末上に残ります。外に出る可能性があるのは、モデルに送るテキストです。ClipsXと自分のOllama環境、内蔵モデルを使うStashcut、Apple Intelligenceを使うPickclipのように、ローカルのモデルで動くツールは、そのテキストも自分のマシン上に保持します。リモートのモデルの接続先を用意しているツールでそれを選ぶと、テキストはそのプロバイダーに送られます。"),
        l("What happens when I copy a password?", "パスワードやAPIキーをコピーしたとき、各ツールで何が起こりますか？"),
        l("It depends on the tool, and the gap is wide. Stashcut keeps detected secrets out of history. RAAD strips keys and tokens before storage and ignores password managers. Clipth masks secrets in what it shows and shares. ClipsX detects clips that match real credential formats and hides them, keeping them out of search and away from assistants. A plain password with no credential shape is not flagged, so it is a real protection, not a complete one.", "ツールによって異なり、差は大きいです。Stashcutは、検出したシークレットを履歴に入れません。RAADは保存前にキーやトークンを取り除き、パスワードマネージャーを無視します。Clipthは、表示や共有の場面でシークレットをマスクします。ClipsXは、実際の認証情報の形式に一致するクリップを検出して非表示にし、検索からもアシスタントの手の届く範囲からも外します。認証情報らしい形のない素のパスワードは検出されないので、確かな保護ではありますが、完全ではありません。"),
        l("What is MCP, explained in plain words?", "MCPとはそもそも何ですか？平たく言うと、どういう仕組みですか？"),
        l("It is a standard plug that lets an AI assistant use another app as a tool. Here, it means an assistant like Claude Code or Codex can search your clipboard history instead of you pasting the same context into every chat. The tools differ in whether the assistant can only read, or can also create and organise clips, and every server in this list is off or limited by default.", "AIアシスタントが別のアプリをツールとして使えるようにする、標準の接続口です。ここでは、Claude CodeやCodexのようなアシスタントが、クリップボード履歴を検索できるようになることを意味します。同じ内容を毎回チャットに貼り直す必要がなくなります。ツールごとに、アシスタントが読み取りだけか、クリップの作成や整理までできるかが異なり、このリストのサーバーはすべて初期状態ではオフか、制限付きです。"),
        l("Which one should a developer pick?", "ふだんAIアシスタントを使う開発者は、まずどれを選ぶべきですか？"),
        l("If your assistant is already part of your day, pick by MCP depth and platform. ClipsX gives the most tools and runs everywhere desktop. RAAD gives an audit trail for writes. Clypy gives agents a memory shared across your devices. Stashcut is the pick when the agent should never be able to change anything.", "アシスタントがすでに日常の一部なら、MCPの深さとプラットフォームで選んでください。ClipsXはツール数が最も多く、デスクトップのどこでも動きます。RAADは書き込みに監査証跡を残します。Clypyは、エージェントに端末間で共有するメモリを与えます。Stashcutは、エージェントに決して変更させたくない場合の選択です。"),
      ],
      links: [
        { label: l("Search by meaning with a local model", "ローカルモデルで意味から検索する"), href: "/blog/meaning-search-with-ollama" },
      ],
    },
  ],
  resources: [
    { label: l("Download ClipsX", "ClipsX をダウンロード"), href: "/download" },
    { label: l("Connect your assistant to your clipboard with MCP", "MCPでアシスタントをクリップボードにつなぐ"), href: "/blog/connect-your-assistant-to-clipboard-with-mcp" },
    { label: l("ClipsX on GitHub", "GitHub の ClipsX"), href: "https://github.com/azure06/clipsx" },
  ],
};

const clipsxVsWinV: BlogPost = {
  category: 'comparisons',
  slug: "clipsx-vs-winv",
  date: "2026-12-15",
  topic: l("Comparisons", "比較"),
  title: l("ClipsX vs Win+V: clipboard history past the 25 item limit", "Win+V と ClipsX を比較。25件制限を超えるクリップボード履歴"),
  excerpt: l('When is Win+V enough? See how the two tools handle large clips, search and restarts.', 'Win+V で十分な場面は？ 大きなデータのコピー、履歴の検索、再起動後の保存を比較します。'),
  description: l("Win+V stops at 25 items, drops clips over 4 MB, and clears unpinned items on restart. ClipsX keeps searchable history on your device. An honest comparison, including where Win+V wins.", "Win+V は25件まで、4 MB 超のコピーは残らず、ピン留めしていない項目は再起動で消えます。ClipsX は検索できる履歴を端末内に残します。Win+V が勝つ点も含めた、正直な比較です。"),
  takeaway: l("Win+V is fine for quick copy and paste on one Windows PC. If you search old clips, copy large logs or images, or want history that survives restarts, ClipsX keeps it on your device, free and open source.", "1台の Windows PC でさっとコピーして貼るだけなら Win+V で十分です。古いコピーを検索する人、大きなログや画像をコピーする人、再起動後も履歴を残したい人には、端末内に履歴を残す無料のオープンソース、ClipsX が向いています。"),
  image: {
    src: "/images/blog/clipsx-vs-winv.webp",
    width: 1600,
    height: 900,
    alt: l("The yellow clipboard mascot stands beside a tall searchable stack of clipboard cards, while a grey clipboard nearby loses its few cards.", "黄色いクリップボードのマスコットが、検索できるカードの高い山の横に立ち、近くの灰色のクリップボードからは数枚のカードがこぼれ落ちている。"),
    caption: l("Win+V keeps 25 items and clears unpinned clips on restart. ClipsX keeps searchable history on your device.", "Win+V は25件までで、ピン留めしていない項目は再起動で消えます。ClipsX は検索できる履歴を端末内に残します。"),
  },
  sections: [
    {
      id: "the-short-answer",
      title: l("The short answer", "まず結論"),
      paragraphs: [
        l("Win+V is fine for quick copy and paste. It stops at 25 items, drops clips over 4 MB, and clears unpinned items when you restart. ClipsX keeps history on your device, past those limits. It is free and open source.", "Win+V は、さっとコピーして貼り付ける用途には十分です。ただし履歴は25件までで、4 MB を超えるコピーは残らず、ピン留めしていない項目は再起動で消えます。ClipsX は履歴を端末内に保存し、その制限を超えて残せます。無料で、オープンソースです。"),
        l("One disclosure first. ClipsX is made by the author of this site. That is why Win+V comes first in the table and ClipsX second.", "先に正直にお伝えします。ClipsX はこのサイトの運営者が作っているアプリです。そのため表では Win+V を先に、ClipsX を後に置いています。")
      ],
    },
    {
      id: "at-a-glance",
      title: l("At a glance", "ひと目で比較"),
      paragraphs: [
        l("Win+V comes first and ClipsX second. The table covers capacity, restart behaviour, size, search, sync, platforms, price, secrets and assistant access.", "表では Win+V を先に、ClipsX を後に置いています。件数、再起動後の動作、サイズ、検索、同期、対応 OS、価格、シークレットの扱い、アシスタント連携を比べます。")
      ],
      table: {
        caption: l("ClipsX vs Win+V compared", "Win+V と ClipsX の比較表"),
        headers: [l("Item", "項目"), l("Win+V (built into Windows)", "Win+V（Windows 標準）"), l("ClipsX", "ClipsX")],
        rows: [
          [l("History capacity", "履歴の件数"), l("Up to 25 items. Copying a 26th removes the oldest unpinned item", "最大25件。26件目をコピーすると、ピン留めしていない最も古い項目が消えます"), l("Keeps 1,000 ordinary clips by default. The setting can be raised or set to no cap", "既定で通常のクリップを1,000件まで保存。設定で件数を変えたり、上限なしにしたりできます")],
          [l("After a restart", "再起動後"), l("Only pinned items remain", "ピン留めした項目だけ残ります"), l("Saved history remains after a restart", "保存した履歴は再起動後も残ります")],
          [l("Size per clip", "1件あたりのサイズ"), l("Up to 4 MB. Text, HTML and bitmap images", "4 MB まで。テキスト、HTML、ビットマップ画像に対応"), l("Up to 50 MB per clip by default. Text, HTML, RTF, images, files, PDFs and more", "既定で1件あたり50 MB まで。テキスト、HTML、RTF、画像、ファイル、PDF などに対応")],
          [l("Search", "検索"), l("No search. You scroll and look", "検索機能はありません。目でスクロールして探します"), l("Keyword search. Meaning Search is optional and needs an Ollama embedding model you pick yourself", "キーワード検索ができます。意味検索は任意で、Ollama の埋め込みモデルを自分で選んで設定します")],
          [l("Sync", "同期"), l("Text can sync to your other Windows devices through your Microsoft account", "Microsoft アカウントで、他の Windows デバイスへテキストを同期できます"), l("No clipboard sync. History stays on the device", "クリップボードの同期はありません。履歴は端末内だけに残ります")],
          [l("Platforms", "対応 OS"), l("Windows only", "Windows のみ"), l("Windows, macOS and Linux (Linux is X11 only)", "Windows、macOS、Linux（Linux は X11 のみ）")],
          [l("Price and source", "価格と公開形態"), l("Built into Windows. Closed source", "Windows に標準搭載。ソースコードは非公開"), l("Free and open source (Apache-2.0). No account needed", "無料。オープンソース（Apache-2.0）。アカウント不要")],
          [l("Passwords and API keys", "パスワードや API キー"), l("Copied content stays in history as it is", "コピーした内容は履歴にそのまま残ります"), l("A built in detector recognises known credential shapes. Turn on \"Don't save detected secrets\" and recognised credentials are not saved to history", "認識できる認証情報を検出する機能が組み込まれています。「検出したシークレットを保存しない」設定をオンにすると、履歴に保存しません")],
          [l("AI assistant access", "AI アシスタント連携"), l("None", "ありません"), l("Built in MCP server, off by default, 8 tools, read only grant by default. Recall can answer questions about your history", "MCP サーバーを内蔵。既定ではオフで、ツールは8つ、初期の権限は読み取り専用です。履歴に質問できる Recall もあります")],
        ],
      },
    },
    {
      id: "where-winv-falls-short",
      title: l("Where Win+V falls short", "Win+V の弱いところ"),
      paragraphs: [
        l("The main wall is the 25 item cap. A link or snippet you copied in the morning can be pushed out by the afternoon if you copy a lot. Nothing warns you when it happens.", "一番の壁は25件という上限です。朝コピーしたリンクやコードも、その後にコピーを重ねれば、夕方には押し出されて消えています。警告は出ません。"),
        l("Size is the second wall. A clip over 4 MB never enters history. A high resolution screenshot or a long log can fail to save without any message.", "次にサイズです。1件あたり4 MB を超えるコピーは履歴に残りません。高解像度のスクリーンショットや長いログが、知らないうちに保存されていないことがあります。"),
        l("Restart is the third. Unpinned items are cleared every time the PC restarts, including restarts for Windows Update.", "再起動でも消えます。ピン留めしていない項目は、PC を再起動するとすべて消去されます。Windows Update の再起動でも同じです。"),
        l("Finding things is also limited. There is no search, no tags and no date filter. You scroll the panel and look with your eyes, which gets painful as the list grows.", "探す手段も限られています。検索もタグも日付の絞り込みもなく、パネルをスクロールして目で探すしかありません。項目が増えるほど、この探し方はつらくなります。"),
        l("Win+V has clear strengths too. There is nothing to install, it is already on the PC. Pinned items survive restarts and Clear all. With sync on, copied text follows you to your other Windows devices. If you copy a few things a day, you may never hit the 25 item limit, and the built in tool is enough.", "ただし、Win+V にもはっきりした強みがあります。インストール不要で、すでに PC に入っています。ピン留めした項目は再起動や「すべてクリア」でも守られます。同期をオンにすれば、コピーしたテキストが他の Windows デバイスでも使えます。1日に数回しかコピーしない人なら、25件の制限にぶつかることはまずありません。その場合は標準機能で十分です。")
      ],
    },
    {
      id: "where-clipsx-falls-short",
      title: l("Where ClipsX falls short", "ClipsX の弱いところ"),
      paragraphs: [
        l("It is another app to install and keep running. It does not have the zero effort feel of a built in feature.", "まず、もう1つアプリをインストールして、動かし続ける必要があります。標準機能のような手軽さはありません。"),
        l("There is no sync. History stays on that one device, so a clip does not follow you to another PC or to your phone. There is no mobile app. On Linux it is X11 only, with no Wayland support.", "同期もありません。履歴はその端末の中だけに残るので、別の PC やスマートフォンで同じコピーを使うことはできません。モバイルアプリもありません。Linux 版は X11 のみで、Wayland には対応していません。"),
        l("History uses your disk. By default it keeps 1,000 ordinary clips and up to 50 MB per clip, so it does not grow without limit. You can change those settings, but the storage is your own drive.", "履歴は端末のディスクを使います。既定では通常のクリップが1,000件、1件あたり50 MB までという上限があり、無制限に溜まり続けるわけではありません。上限は設定で変えられますが、保存場所は自分のディスクです。"),
        l("Meaning Search needs setup. You pick an Ollama embedding model yourself, and there is no default model ready to go. Keyword search works without any model.", "意味検索は設定が必要です。Ollama の埋め込みモデルを自分で選ぶ必要があり、最初から用意された既定のモデルはありません。キーワード検索だけなら、モデルなしで使えます。"),
        l("The secret detector has limits too. It recognises known credential shapes. A bare password with no recognisable shape will not be flagged.", "シークレット検出にも限界があります。検出できるのは、既知の認証情報の形に当てはまるものです。形のない、ただのパスワード文字列までは判定できません。"),
        l("ClipsX is also a young project, started in February 2026. It does not have the track record of a built in Windows feature.", "そして ClipsX は2026年2月に始まったばかりの若いプロジェクトです。実績の長さでは標準機能に及びません。")
      ],
    },
    {
      id: "who-each-one-is-for",
      title: l("Who each one is for", "どちらが向いているか"),
      paragraphs: [
        l("Win+V suits light, same day copy and paste on one Windows PC. Pin a few snippets you reuse and you are probably done.", "Win+V が向いているのは、1台の Windows PC で、その日のうちに貼り付ける使い方をする人です。よく使う定型文をいくつかピン留めしておけば、それで足りることが多いはずです。"),
        l("ClipsX suits people who search old clips. It also fits copying large logs or images, wanting history that survives restarts, and working across Windows, macOS and Linux. If you cannot tell in advance which copy you will need later, history that does not quietly disappear makes a real difference.", "ClipsX が向いているのは、古いコピーを検索して探す人です。大きなログや画像をコピーする人、再起動をまたいで履歴を残したい人、Windows と macOS と Linux を行き来する人にも向いています。どのコピーが後で必要になるか分からない、という働き方なら、履歴が勝手に消えないことが効いてきます。")
      ],
    },
    {
      id: "how-this-was-checked",
      title: l("How this was checked", "確認方法"),
      paragraphs: [
        l("The Win+V limits were checked on Microsoft's own support page, \"Using the clipboard\", on 15 December 2026. The 25 entry limit, the 4 MB per item limit, clearing on restart except pinned items, pinning and cloud sync are all stated there.", "Win+V の制限は、Microsoft の公式サポートページ「クリップボードの使用」で2026年12月15日に確認しました。25件の上限、1件あたり4 MB、再起動でピン留め以外が消えること、ピン留めとクラウド同期の仕様は、すべてそのページに書かれています。"),
        l("The ClipsX rows were checked the same day against the app repository (github.com/azure06/clipsx) and the live docs (docs.clipsx.app). The default clip count and size limit come from the settings code. The secret setting name comes from the app's own interface text.", "ClipsX の各項目は、同じ日にアプリのリポジトリ（github.com/azure06/clipsx）と公式ドキュメント（docs.clipsx.app）で確認しました。件数とサイズの既定値は設定のコードで、シークレット検出の設定名はアプリ内の日本語表示で確認しています。")
      ],
    },
    {
      id: "faq",
      title: l("Frequently asked questions", "よくある質問"),
      paragraphs: [
        l("Can I raise the Win+V 25 item limit?", "Win+V のクリップボード履歴の25件制限は、設定で増やすことができますか？"),
        l("No. Microsoft's page states the history is limited to 25 copied entries. When you copy a 26th item, the oldest unpinned entry is removed automatically.", "増やせません。Microsoft の公式ページでは、履歴は25件までと明記されています。26件目をコピーすると、ピン留めしていない最も古い項目が自動で削除されます。"),
        l("Can a registry edit raise the limit?", "レジストリを編集すれば、25件の上限や4 MB の制限を上げられますか？"),
        l("No. There is no setting, registry key or policy that raises the 25 item cap or the 4 MB limit. Registry tricks shared online are ignored by Windows.", "上げられません。25件の上限や4 MB の制限を引き上げる設定、レジストリキー、ポリシーは用意されていません。ネット上で紹介されているレジストリの裏技は、Windows に無視されます。"),
        l("Why does my history disappear after a restart?", "PC を再起動するとクリップボード履歴が消えるのは、どういう仕様ですか？"),
        l("That is how Windows works. Clipboard history is cleared each time you restart your PC, except for items you pinned. ClipsX saves history on the device, so it remains after a restart.", "Windows の仕様です。ピン留めしていない項目は再起動のたびに消去されます。残したい項目は、再起動前にピン留めしておく必要があります。ClipsX の履歴は端末に保存されるため、再起動後も残ります。"),
        l("Is it safe to copy passwords and API keys?", "パスワードや API キーのような機密情報をコピーしても大丈夫ですか？"),
        l("With Win+V, copied content stays in history, and anyone who presses Win+V on your unlocked PC can see it. ClipsX has a built in secret detector, and with \"Don't save detected secrets\" turned on, recognised credentials are not saved to history. It cannot catch every secret, so care is still needed.", "Win+V では、コピーした内容がそのまま履歴に残り、ロックされていない PC で Win+V を押した人なら誰でも見られます。ClipsX には認証情報を検出する機能が組み込まれていて、「検出したシークレットを保存しない」をオンにすると、認識できた認証情報は履歴に保存されません。ただし、すべての秘密を検出できるわけではないので、扱いには注意が必要です。"),
        l("What does ClipsX cost, and do I need an account?", "ClipsX はいくらですか？アカウント登録は必要ですか？料金プランはありますか？"),
        l("Nothing. It is free and open source under Apache-2.0, with no account needed. It runs on Windows, macOS and Linux.", "無料です。オープンソース（Apache-2.0）で、アカウントも必要ありません。Windows、macOS、Linux で使えます。")
      ],
    },
    {
      id: "closing",
      title: l("Closing", "まとめ"),
      paragraphs: [
        l("If the 25 item cap, the 4 MB limit and restart clearing do not bother you, Win+V is fine as it is. If you often hunt for older copies, a history that stays on your device and can be searched is worth trying.", "25件と4 MB と再起動、この3つに困っていないなら、Win+V のままで問題ありません。古いコピーを探すことが多いなら、履歴を端末に残して検索できる道具を試す価値があります。"),
        l("The links below cover the download, the source code, and the related guides on the Windows limits, history that stops working, and history that disappears.", "下のリンクから、ダウンロード、ソースコード、関連記事に進めます。Windows の制限、履歴が動かないとき、履歴が消えたときの記事と、意味検索の設定方法です。")
      ],
      links: [
        { label: l("Download ClipsX", "ClipsX をダウンロード"), href: "/download" },
        { label: l("ClipsX on GitHub", "GitHub の ClipsX"), href: "https://github.com/azure06/clipsx" },
        { label: l("The Windows limits explained", "Windows の制限そのものを解説した記事"), href: "/blog/windows-clipboard-history-limit" },
        { label: l("Fixes when history stops working", "履歴が動かないときの対処法"), href: "/blog/windows-clipboard-history-not-working" },
        { label: l("What to check when history disappears", "消えた履歴の確認方法"), href: "/blog/clipboard-history-disappeared-recover" },
        { label: l("Meaning Search setup in the docs", "意味検索の設定方法（公式ドキュメント）"), href: "https://docs.clipsx.app/meaning-search" },
      ],
    },
  ],
  resources: [
    { label: l("Download ClipsX", "ClipsX をダウンロード"), href: "/download" },
    { label: l("ClipsX on GitHub", "GitHub の ClipsX"), href: "https://github.com/azure06/clipsx" },
    { label: l("The Windows limits explained", "Windows の制限そのものを解説した記事"), href: "/blog/windows-clipboard-history-limit" },
  ],
};
export const blogPosts: BlogPost[] = [clipboardRecovery, localMessageRewrite, localFirst, meaningSearch, extensions, clipboardMcp, windowsClipboardLimit, macClipboardHistory, windowsClipboardNotWorking, aiClipboardComparison, clipsxVsWinV].sort((a, b) => b.date.localeCompare(a.date));

export function blogText(post: BlogPost, locale: Locale): string {
  return [post.title, post.description, post.takeaway,
    ...(post.overview ? [post.overview.caption, ...post.overview.steps.flatMap(step => [step.title, step.detail]), post.overview.note] : []),
    ...post.sections.flatMap(section => [section.title, ...section.paragraphs, ...(section.list?.items ?? []),
      ...(section.image ? [section.image.caption] : []),
      ...(section.rewriteExample ? Object.values(section.rewriteExample) : []),
      ...(section.details ? [section.details.summary, ...section.details.paragraphs] : []),
      ...(section.table ? [section.table.caption, ...section.table.headers, ...section.table.rows.flat()] : [])])]
    .map(text => pick(text, locale)).join(' ');
}

export function readingMinutes(post: BlogPost, locale: Locale): number {
  const text = blogText(post, locale);
  const units = locale === 'ja' ? Array.from(text.replace(/\s/g, '')).length : text.split(/\s+/).length;
  return Math.max(1, Math.ceil(units / (locale === 'ja' ? 500 : 220)));
}
