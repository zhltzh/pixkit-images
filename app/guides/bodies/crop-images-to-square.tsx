import { GuideToolCta } from "../guide-article";

export const faqZh = [
  {
    q: "裁剪成正方形会切掉图片内容吗？",
    a: "会。裁剪会去掉比例之外的区域，这是它和缩放的差别。选择保留位置时，先看主体在哪一侧，再决定用九宫格里的哪个位置。",
  },
  {
    q: "九张图主体位置不一样，必须用同一个设置吗？",
    a: "不必。可以逐张调整保留位置，也可以把某一组设置一次应用到全部图片。",
  },
  {
    q: "裁剪和调尺寸应该先做哪个？",
    a: "先裁剪统一比例，再调整宽度。反过来先缩图，之后裁剪像素更少，细节会吃亏。",
  },
  {
    q: "裁剪会覆盖原图吗？",
    a: "不会。结果作为新文件下载，原始图片保持不变。",
  },
  {
    q: "可以同时旋转或翻转吗？",
    a: "可以。裁剪比例、旋转角度和翻转方向会在一次批量处理中一起完成。",
  },
];

export const faqEn = [
  {
    q: "Does cropping to a square cut content off?",
    a: "Yes — cropping discards everything outside the ratio; that's what distinguishes it from scaling. Before choosing an anchor, find where the subject sits and pick the matching position on the nine-point grid.",
  },
  {
    q: "My nine images have different subject positions — one setting for all?",
    a: "No need. You can adjust the anchor per image, or apply one group's setting to all images at once.",
  },
  {
    q: "Crop or resize first?",
    a: "Crop to unify the ratio first, then set the width. The other way round, you crop from fewer pixels and lose detail.",
  },
  {
    q: "Does cropping overwrite the original?",
    a: "No. Results download as new files; the original stays untouched.",
  },
  {
    q: "Can I rotate or flip at the same time?",
    a: "Yes. Crop ratio, rotation and flipping all complete in one batch run.",
  },
];

export function BodyZh({ locale }: { locale: string }) {
  return (
    <>
      <p>
        电商主图要 1:1，视频封面要 16:9，手机海报要 9:16。手上图片比例乱七八糟时，一张张手动裁很费时间。
        把图片裁剪成统一比例可以批量做，难点不在操作，而在<strong>怎么裁才不切掉主体</strong>。下面按「先分清裁剪和缩放、再选比例、最后定位主体」来讲。
      </p>

      <h2>裁剪和缩放是两件不同的事</h2>
      <p>
        缩放是整张图一起变小或变大，画面内容不变；裁剪是把比例之外的部分去掉，像素直接减少。
        如果直接把 3:2 的照片改成 1:1，工具只能两种选择：要么压扁变形，要么裁掉左右两侧。正确做法是先裁剪确定构图，再调整输出宽度。
      </p>
      <p>
        所以流程建议是：<strong>先裁剪比例 → 再调整尺寸 → 需要时再压缩体积</strong>。顺序反了，最后裁出来的图会明显更糊。
      </p>

      <h2>常用比例怎么选</h2>
      <ul>
        <li>
          <strong>1:1</strong>：电商主图、社交头像、商品列表缩略图，最常见也最通用。
        </li>
        <li>
          <strong>4:3 / 3:4</strong>：传统相册、部分内容平台的横图和竖图。
        </li>
        <li>
          <strong>16:9</strong>：视频封面、幻灯片、宽屏横幅。
        </li>
        <li>
          <strong>9:16</strong>：手机全屏海报、短视频封面。
        </li>
      </ul>
      <p>不确定平台要求时，先查后台上传说明；实在找不到，用 1:1 最不容易出错。</p>

      <h2>九个保留位置怎么用</h2>
      <p>
        裁剪 1:1 时，画面只能留下中间一块。工具提供左上、上方、右上、左侧、居中、右侧、左下、下方、右下九个位置，用来指定保留哪一块。
      </p>
      <ul>
        <li>人物或商品居中：选「居中」。</li>
        <li>主体偏上、下方是地面或桌面：选「上方」。</li>
        <li>文字标题在左上角：选「左上」。</li>
        <li>竖图里主体靠右：选「右侧」。</li>
      </ul>
      <p>判断方法很简单：先在原图上找到不能丢的部分，再看它在九宫格的哪一格。</p>

      <h2>具体操作步骤</h2>
      <ol>
        <li>
          打开<a href={`/${locale}/tools/batch-image-crop-rotate`}>批量裁剪旋转</a>工具，处理在浏览器本地完成。
        </li>
        <li>导入需要统一构图的图片，可以拖拽或选择文件夹。</li>
        <li>选择裁剪比例，做正方形就选 1:1。</li>
        <li>在九宫格里点选需要保留的位置，预览会同步变化。</li>
        <li>需要纠正方向时，设置旋转角度或水平、垂直翻转。</li>
        <li>确认后开始批量处理，再单张或打包下载结果。</li>
      </ol>

      <GuideToolCta
        locale={locale}
        href={`/${locale}/tools/batch-image-crop-rotate`}
        label="批量裁剪与旋转（本地处理，免费无水印）"
        description="统一 1:1、4:3、16:9 等比例，九个位置指定保留区域，可同时旋转和翻转。"
      />

      <h2>批量裁剪怎么避免切掉主体</h2>
      <p>
        同一批图片的主体位置往往不一致。全用「居中」可能把偏左的商品切掉一半，全用「左侧」又可能让另一张图的文字出界。
        比较稳妥的做法是：先按主体位置把图片分成两三组，每组用同一个位置批量处理；或者逐张确认后再应用。
      </p>
      <p>
        处理前一定看预览。缩略图虽然小，但足以判断主体是否完整、边缘有没有切到文字。担心出错时，先处理两三张，确认效果后再放开整批。
      </p>

      <h2>裁完还要做什么</h2>
      <p>
        裁剪只是确定构图，输出尺寸还要单独设置。用<a href={`/${locale}/tools/batch-image-resizer`}>批量调整尺寸</a>把正方形图统一到平台要求的宽度，例如 800 或 1200 像素。
        如果体积超标，再用<a href={`/${locale}/tools/batch-image-compressor`}>批量压缩</a>降低质量，三步下来一组商品图就能直接上传。
      </p>

      <h2>比例和输出像素不是一回事</h2>
      <p>
        很多平台会写「1:1，建议 800×800 以上」，这里其实包含两个要求：画面比例是正方形，像素尺寸要够大。
        裁剪工具只负责比例，裁完可能是 3000×3000，也可能只有 500×500；具体像素大小取决于原图被裁掉多少。
      </p>
      <p>
        所以完整流程是两段：先用裁剪把比例统一，再用尺寸工具设定最大宽度。只改尺寸不裁剪，比例仍然是原图的；只裁剪不调尺寸，输出像素可能忽大忽小，上传后显示效果不一致。
      </p>

      <h2>竖图裁成横图，先想清楚留哪一段</h2>
      <p>
        手机竖拍的照片要做 16:9 封面，画面会丢掉上下很大一部分。这时不要直接选「居中」了事，先看原图：人物眼睛大致在哪个高度、标题文字在哪一侧、有没有必须保留的完整物体。
      </p>
      <p>
        实在拿不准时，可以先在一张图上试两三个位置，比较哪个版本主体最完整，再把这个位置套用到同组的其他图片。裁剪是不可逆的像素删除，但这只是结果文件，原图始终还在，随时可以重来。
      </p>

      <h2>哪些情况不适合裁剪</h2>
      <p>
        需要保留完整画面证据的图片，例如证件、票据、合同扫描件，不要为了凑比例裁掉边缘。这类文件更适合保持原始比例，由展示方去做留白或缩放。
        另外，已经接近目标比例、只差一点点时，优先考虑补边而不是裁剪，避免为了几个像素丢掉画面内容。
      </p>
    </>
  );
}

export function BodyEn({ locale }: { locale: string }) {
  return (
    <>
      <p>
        Product shots want 1:1, video covers want 16:9, phone posters want 9:16 — and your
        images arrive in every ratio imaginable. Cropping them one by one is slow work. Batch
        cropping to a unified ratio is easy; the hard part is <strong>cutting without
        losing the subject</strong>. Here's the flow: tell crop from scale, choose the ratio,
        then anchor the subject.
      </p>

      <h2>Cropping and scaling are different things</h2>
      <p>
        Scaling shrinks or grows the whole picture — content stays the same. Cropping discards
        everything outside the target ratio — pixels are simply gone. Turn a 3:2 photo into
        1:1 and a tool has only two options: squash it into distortion, or cut the sides off.
        The right way is to crop for composition first, then set the output width.
      </p>
      <p>
        So the recommended pipeline is: <strong>crop the ratio → resize → compress if
        needed</strong>. Reverse the order and the final crop works from fewer pixels — visibly
        softer results.
      </p>

      <h2>Choosing among common ratios</h2>
      <ul>
        <li>
          <strong>1:1</strong>: product heroes, avatars, listing thumbnails — the most common
          and most versatile.
        </li>
        <li>
          <strong>4:3 / 3:4</strong>: classic albums and some platforms' landscape/portrait
          posts.
        </li>
        <li>
          <strong>16:9</strong>: video covers, slides, wide banners.
        </li>
        <li>
          <strong>9:16</strong>: full-screen phone posters, short-video covers.
        </li>
      </ul>
      <p>
        Not sure what the platform wants? Check its upload docs; if you truly can't find out,
        1:1 is the least error-prone choice.
      </p>

      <h2>Using the nine anchor positions</h2>
      <p>
        Cropping to 1:1 keeps only one square of the frame. The tool offers nine anchors —
        top-left, top, top-right, left, center, right, bottom-left, bottom, bottom-right — to
        decide which square survives.
      </p>
      <ul>
        <li>Subject centered: pick “center”.</li>
        <li>Subject high, floor or desk below: pick “top”.</li>
        <li>Title text in the upper-left: pick “top-left”.</li>
        <li>In a portrait shot the subject leans right: pick “right”.</li>
      </ul>
      <p>
        The method is simple: find the part of the original that must survive, then see which
        grid cell it lives in.
      </p>

      <h2>Step by step</h2>
      <ol>
        <li>
          Open the
          <a href={`/${locale}/tools/batch-image-crop-rotate`}>Batch Crop & Rotate</a>
          tool — everything runs locally in the browser.
        </li>
        <li>Import the images by dragging or choosing a folder.</li>
        <li>Pick the crop ratio — 1:1 for squares.</li>
        <li>Click the anchor position to keep; the preview updates live.</li>
        <li>Fix orientation if needed: rotation or horizontal/vertical flip.</li>
        <li>Confirm, batch-process, then download singly or as a ZIP.</li>
      </ol>

      <GuideToolCta
        locale={locale}
        href={`/${locale}/tools/batch-image-crop-rotate`}
        label="Batch crop & rotate (local processing, free, no watermark)"
        description="Unify 1:1, 4:3, 16:9 and more; nine anchor positions pick the surviving region; rotate and flip in the same run."
      />

      <h2>How not to cut off the subject in a batch</h2>
      <p>
        Subject positions vary across a batch. All-center may slice half off a left-leaning
        product; all-left may push another image's text out of frame. The safe approach: group
        images by subject position into two or three sets, process each group with its own
        anchor — or confirm image by image before applying.
      </p>
      <p>
        Always read the preview. Thumbnails are small but enough to judge whether the subject
        survives and text stays inside the frame. Nervous about a big batch? Run two or three
        first, then release the rest.
      </p>

      <h2>What to do after cropping</h2>
      <p>
        Cropping only fixes composition — output size is set separately. Take the squares to
        the platform's required width (800 or 1200px, say) with
        <a href={`/${locale}/tools/batch-image-resizer`}>Batch Resize</a>
        . If files exceed the size cap, lower quality with
        <a href={`/${locale}/tools/batch-image-compressor`}>Batch Compress</a>
        . Three steps and a product-image set is ready to upload.
      </p>

      <h2>Ratio and output pixels are not the same thing</h2>
      <p>
        Platforms often write “1:1, 800×800 or larger recommended” — that's two requirements:
        a square frame and enough pixels. The crop tool only handles the ratio; the result may
        be 3000×3000 or 500×500, depending on how much was cut from the original.
      </p>
      <p>
        So the full flow has two stages: crop to unify the ratio, then set the max width with
        the resize tool. Resize without crop keeps the original ratio; crop without resize
        produces wildly different pixel sizes that display inconsistently after upload.
      </p>

      <h2>Portrait to landscape: decide what survives first</h2>
      <p>
        Turning a phone-portrait photo into a 16:9 cover throws away a large top-and-bottom
        band. Don't just click “center” — study the original first: where are the subject's
        eyes, which side holds the title text, is there an object that must stay whole?
      </p>
      <p>
        When it's hard to judge, try two or three anchors on one image, compare which version
        keeps the subject most intact, then apply that anchor to the rest of the group.
        Cropping is irreversible pixel deletion — but only for the output file; the original
        always remains, so you can redo at any time.
      </p>

      <h2>When cropping is the wrong tool</h2>
      <p>
        Images that serve as full-frame evidence — IDs, receipts, contract scans — should
        never be cropped to fit a ratio. Keep their original proportions and let the display
        side pad or scale. And when an image is already within a hair of the target ratio,
        prefer adding a border over cropping: don't lose content over a few pixels.
      </p>
    </>
  );
}
