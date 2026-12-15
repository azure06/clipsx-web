import type { BlogPost } from './blog';
import { l } from './marketing';

export const clipboardRecovery: BlogPost = {
  category: 'guides',
  slug: 'clipboard-history-disappeared-recover',
  date: '2026-12-06',
  topic: l('Clipboard workflows', 'クリップボード活用'),
  title: l('Clipboard history disappeared? What you can recover', 'クリップボード履歴が消えたときに確認すること'),
  excerpt: l('Check where a missing clip might still exist on Windows or Mac.', 'Windows と Mac で、コピーした内容がまだ残っている場所を探します。'),
  description: l('Find a missing clip on Windows or Mac, check where the content still exists, and learn what to save before a restart.', 'Windows や Mac で消えたクリップを探し、元の内容が残っている場所や、再起動前に保存しておきたいものを確認します。'),
  takeaway: l('Check the current clipboard and any history that was recording when you copied. If the entry is gone, look for another copy in the original app, a paste destination, or a saved version.', 'まず現在のクリップボードと、コピー時に有効だった履歴を確認します。履歴に見つからなければ、コピー元、貼り付け先、ファイルの過去のバージョンを探しましょう。'),
  image: {
    src: '/images/blog/clipboard-recovery-detective.webp',
    width: 1600,
    height: 900,
    alt: l('A worried yellow clipboard searches the floor with a magnifying glass while the missing note grins from its forehead.', '黄色いクリップボードが困った顔で虫眼鏡を使って床を探している。探し物の付箋はおでこにくっついて笑っている。'),
    caption: l('The missing clip might be closer than you think. Check the app you copied it from.', '探している内容は意外と身近に残っているかもしれません。コピー元のアプリを確認してみましょう。'),
  },
  sections: [
    {
      id: 'check-the-clipboard',
      title: l('Check what is still on the clipboard', '現在のクリップボードを確認する'),
      paragraphs: [
        l('If you just copied the item, try pasting into a local draft or a scratch file. For an image, use an app that accepts images. If it shows up, save it somewhere you can find again before copying anything else.', 'コピーした直後なら、端末上の下書きや作業用ファイルに貼り付けてみてください。画像の場合は画像を貼り付けられるアプリを使います。内容が見つかったら、次のコピーをする前に保存しましょう。'),
        l('On Windows, press Win+V. On macOS Tahoe, open Spotlight and press Command+4 to check Clipboard History if it was enabled. Also check any clipboard manager that was running when you copied the item.', 'Windows では Win+V を押します。macOS Tahoe では、クリップボード履歴を有効にしていた場合、Spotlight を開いて Command+4 を押します。コピー時に使っていたクリップボード管理アプリの履歴も確認してください。'),
      ],
    },
    {
      id: 'find-another-copy',
      title: l('Find another copy of the missing content', '同じ内容が残っている場所を探す'),
      paragraphs: [
        l('Suppose you copied a paragraph from a document, restarted your computer, and came back to an empty history. Reopening that document gives you a better chance of getting the paragraph back than changing clipboard settings.', 'たとえば、書類から文章をコピーしたあと、PC を再起動して履歴が空になったとします。クリップボードの設定を変更するより、まずその書類を開き直してみましょう。'),
      ],
      list: { ordered: true, items: [
        l('Return to the source. Check the original tab, document, or conversation. If you cut text from an editor that is still open, check whether Undo can restore it without losing later edits.', 'コピー元に戻ります。元のタブ、書類、会話を開きます。編集中のアプリで切り取った場合は、その後の編集を失わずに「元に戻す」を使えるか確認します。'),
        l('Check where you already pasted it. Look in a saved draft, notes app, or conversation. Search for a phrase or a nearby heading you remember.', 'すでに貼り付けた場所を確認します。保存済みの下書き、メモ、会話などで、覚えている一節や近くの見出しを検索します。'),
        l('Open version history if the source app supports it. Preview an earlier version and copy the passage you need. Previewing first lets you keep the current document intact.', 'コピー元のアプリにバージョン履歴があれば、過去の版をプレビューして必要な箇所だけコピーします。現在の書類を上書きせずに取り出せます。'),
      ] },
    },
    {
      id: 'understand-what-was-saved',
      title: l('Work out why the entry disappeared', '履歴から消えた理由を確認する'),
      paragraphs: [
        l('Windows clears unpinned history when you restart. A clip can also be missing because history was off when you copied or because the entry aged out of a limited list. Turning history on starts collecting future copies.', 'Windows では再起動時にピン留めしていない履歴が消えます。コピー時に履歴がオフだったり、件数上限で古い項目が押し出されたりした場合も見つかりません。履歴をオンにすると、その後のコピーが記録されます。'),
      ],
      links: [
        { label: l('Windows clipboard history limits', 'Windows のクリップボード履歴の制限'), href: '/blog/windows-clipboard-history-limit' },
        { label: l('Mac clipboard history limits', 'Mac のクリップボード履歴の制限'), href: '/blog/mac-clipboard-history-limit' },
      ],
    },
    {
      id: 'know-when-to-stop',
      title: l('Separate recovery from troubleshooting', '内容の復元と履歴機能の修復を分ける'),
      paragraphs: [
        l('If every recorded copy is gone, including any copy in the source app or a saved version, clipboard recovery ends there. Before trying a reset, save any entries that are still visible. A reset may get the history panel collecting again and can clear entries you still have.', '履歴、コピー元、保存済みの版など、どこにも内容が残っていなければ復元はできません。履歴をリセットする前に、まだ表示されている項目を保存してください。リセットで記録が再開する場合がありますが、残っている項目が消えることもあります。'),
      ],
      links: [{ label: l('Fix Windows clipboard history that stopped working', 'Windows のクリップボード履歴が動作しないとき'), href: '/blog/windows-clipboard-history-not-working' }],
    },
    {
      id: 'keep-important-copies',
      title: l('Keep important copies somewhere you can search', '大切な内容をあとから探せる場所に保存する'),
      paragraphs: [
        l('For anything you will need tomorrow, save it in a document or notes app. For everyday snippets, ClipsX keeps captured clips in local history across restarts, subject to your retention settings. Search for a phrase you remember, or use Meaning Search after configuring it to find clips by idea.', '翌日も必要な内容は、書類やメモアプリに保存しましょう。日常のコピーには ClipsX を使えます。記録したクリップは保持設定に従って再起動後も端末上の履歴に残り、覚えている一節で検索できます。意味検索を設定すると、言葉がうろ覚えでも内容の意味から探せます。'),
      ],
      links: [{ label: l('Set up Meaning Search', '意味検索を設定する'), href: '/blog/meaning-search-with-ollama' }],
    },
  ],
  resources: [
    { label: l('Microsoft: Using the clipboard', 'Microsoft：クリップボードの使用'), href: 'https://support.microsoft.com/en-us/windows/apps/using-the-clipboard' },
    { label: l('Apple: Search your Clipboard history in Spotlight', 'Apple：Spotlight でクリップボード履歴を検索する'), href: 'https://support.apple.com/en-hk/guide/mac-help/mchl40d5b86b/mac' },
  ],
};
