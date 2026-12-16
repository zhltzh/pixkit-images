import { GuideToolCta } from "../guide-article";

export const faqZh = [
  {
    q: "批量改尺寸会把图片拉变形吗？",
    a: "不会。只需设置最大宽度，高度会按原始宽高比自动计算，不会出现拉长或压扁。",
  },
  {
    q: "可以输入精确的宽度和高度吗？",
    a: "当前工具只设置最大宽度，高度自动跟随比例。如果必须固定宽高比，先用裁剪工具统一比例，再调整宽度。",
  },
  {
    q: "小尺寸图片会被放大吗？",
    a: "默认不会。把 600 像素的图片拉到 1600 像素只会更模糊、文件更大，所以工具不会主动放大小图。",
  },
  {
    q: "一次能批量处理多少张图片？",
    a: "没有人为的次数限制，实际数量取决于设备内存和单张图片的分辨率。50 张常见尺寸的照片通常可以一次处理。",
  },
  {
    q: "图片会被上传到服务器吗？",
    a: "不会。缩放和导出都在当前浏览器中完成，关闭页面后不留副本。",
  },
];

export const faqEn = [
  {
    q: "Will batch resizing distort my images?",
    a: "No. You only set a maximum width — the height is computed from the original aspect ratio, so nothing gets stretched or squashed.",
  },
  {
    q: "Can I enter exact width and height?",
    a: "The tool takes a maximum width only; height follows the ratio. If you need a fixed aspect ratio, unify it with the crop tool first, then resize.",
  },
  {
    q: "Will small images be enlarged?",
    a: "Not by default. Stretching a 600px image to 1600px only makes it blurrier and the file bigger, so the tool never upscales on its own.",
  },
  {
    q: "How many images can one batch handle?",
    a: "There is no artificial cap — the real limit is your device's memory and each image's resolution. 50 typical photos usually process in one go.",
  },
  {
    q: "Are images uploaded to a server?",
    a: "No. Scaling and export happen entirely in your current browser; closing the page leaves nothing behind.",
  },
];

export function BodyZh({ locale }: { locale: string }) {
  return (
    <>
      <p>
        一次要给几十张图片改尺寸，逐张打开修图软件太慢，用在线工具又担心素材被上传。其实图片批量改尺寸可以很轻：定一个目标宽度，剩下的交给浏览器处理。
        下面按「先定宽度、再看比例、最后检查」的顺序讲清楚，也说明哪些情况单靠缩放解决不了。
      </p>

      <h2>批量改尺寸最常见的三个坑</h2>
      <p>
        先说结论：<strong>改尺寸不是把图片硬拉成某个宽高</strong>。很多人一次性输入 800×800，结果人物变瘦长、圆形变成椭圆，还得返工。
      </p>
      <ul>
        <li>
          <strong>强制宽高导致变形</strong>：原图是 3:2，输出却要求 1:1，画面里多出来的部分只能被压扁。
        </li>
        <li>
          <strong>把缩略图放大</strong>：小图放大不会增加细节，只会变模糊，文件还可能更大。
        </li>
        <li>
          <strong>以为改尺寸等于压缩</strong>：像素少了体积通常会降，但一张 1200 像素的图仍然可能有好几 MB，那是编码参数和格式的问题。
        </li>
      </ul>

      <h2>第一步：先确定目标宽度</h2>
      <p>宽度由用途决定，不要凭感觉填。下面是常见参考：</p>
      <ul>
        <li>
          <strong>文章正文配图</strong>：1200 或 1600 像素，能覆盖大多数单栏和两栏布局。
        </li>
        <li>
          <strong>列表缩略图</strong>：400 到 600 像素即可，再大也会被浏览器缩小显示。
        </li>
        <li>
          <strong>桌面端大图或轮播</strong>：1920 像素，适配常见的高分辨率屏幕。
        </li>
        <li>
          <strong>平台上传要求</strong>：以平台写明的像素或体积为准，不确定时先按 1200 像素处理。
        </li>
      </ul>
      <p>
        另外不要把 DPI 和像素混在一起。网页和绝大多数上传系统只看像素，DPI 只在打印时参与厘米换算。一张 1200 像素宽的图片，无论标 72 还是 300 DPI，在屏幕上的显示宽度都一样。
      </p>

      <h2>第二步：用「最大宽度」，而不是固定宽高</h2>
      <p>
        「最大宽度」的意思是：图片比目标宽就缩到目标宽度，比目标窄就保持原样，高度始终按原始宽高比计算。这样既不会变形，也不会把已经够小的图片重新编码一遍。
      </p>
      <p>
        默认不放大小图是有意为之。批量处理追求的是统一上限，而不是把所有图片都塞进同一个尺寸。如果某张图确实需要更大的展示尺寸，回到原始素材重新导出才是正确做法。
      </p>

      <h2>具体操作步骤</h2>
      <ol>
        <li>
          打开站内的<a href={`/${locale}/tools/batch-image-resizer`}>批量调整尺寸</a>工具。处理在当前浏览器完成，图片不会上传。
        </li>
        <li>把图片拖进页面，或点击「选择文件夹」一次性导入整个目录。</li>
        <li>在宽度输入框填写目标值，也可以直接点 800、1200、1600、1920 预设。</li>
        <li>不需要手填高度，它会按原始比例自动计算。</li>
        <li>点击「开始处理 →」，等待每张图片生成结果。</li>
        <li>单张下载，或一次打包成 ZIP 下载全部结果。</li>
      </ol>

      <GuideToolCta
        locale={locale}
        href={`/${locale}/tools/batch-image-resizer`}
        label="批量调整图片尺寸（浏览器本地处理，免费无水印）"
        description="设置一个最大宽度就能批量等比例缩放，支持拖拽、选择文件夹和 ZIP 下载，原图不会被覆盖。"
      />

      <h2>处理完要检查什么</h2>
      <p>
        批量操作最怕「全都错了」。下载前至少抽查三类图片：尺寸最大的、尺寸最小的，以及带文字或人脸的那张。放大看文字边缘和皮肤过渡，能最快发现过度缩小的问题。
      </p>
      <p>
        结果文件名会自动带上 <strong>-pixkit-序号</strong> 后缀，所以原始文件不会被覆盖。如果发现某一批参数选错了，改回原图重新处理即可，不需要提前备份。
      </p>

      <h2>改完尺寸还是太大怎么办</h2>
      <p>
        尺寸和体积是两件事。把 4000 像素的照片缩到 1600 像素，体积通常明显下降；但如果 1200 像素的图片仍然有好几 MB，说明要处理的是压缩参数和格式。这时接着用
        <a href={`/${locale}/tools/batch-image-compressor`}>批量压缩</a>降低质量，或把照片转成 WebP。
      </p>
      <p>
        如果图片本身有大面积留白，也可以先用<a href={`/${locale}/tools/batch-image-crop-rotate`}>批量裁剪</a>去掉多余区域再调尺寸，效果往往比单纯压缩更明显。
      </p>

      <h2>什么时候不该改尺寸</h2>
      <p>
        需要打印、投稿审核或印刷的图片，不要只按屏幕效果缩图。这类场景应该保留原始分辨率，由输出环节决定最终尺寸。批量改尺寸更适合网页配图、商品展示、内部传阅这类以屏幕观看为主的用途。
      </p>

      <h2>尺寸对了，为什么看起来还是不够清晰</h2>
      <p>
        常见原因是原图本身分辨率不足。一张 800 像素宽的照片，缩到 800 像素不会变差，但也无法在 2560 像素宽的屏幕上铺满还保持锐利。
        这种情况下再放大尺寸没有意义，应该回到拍摄或导出环节拿更高分辨率的原图。
      </p>
      <p>
        另一个原因是浏览器缩放。网页把图片按容器宽度显示，如果容器比图片大，浏览器会把小图拉伸，看起来就发虚。
        实际排版时让图片宽度略大于展示宽度即可，例如两栏布局的配图用 1200 像素，已经足够覆盖大多数屏幕。
      </p>

      <h2>处理前的两个小建议</h2>
      <p>
        第一，先确认目标宽度再导入，避免处理一半发现参数不对。第二，把需要保留原始分辨率的图片单独放一个文件夹，不要和待压缩的素材混在一起。
        批量操作的特点是一次影响很多文件，前期多花一分钟确认，比事后逐张找回原图更省事。
      </p>
    </>
  );
}

export function BodyEn({ locale }: { locale: string }) {
  return (
    <>
      <p>
        Resizing dozens of images one by one in an editor is slow, and online tools raise the
        worry of uploads. Batch resizing can actually be light work: pick one target width and
        let the browser do the rest. Below, in “pick the width, mind the ratio, then check”
        order — plus which problems scaling alone can't fix.
      </p>

      <h2>The three classic batch-resize mistakes</h2>
      <p>
        Up front: <strong>resizing is not forcing images into a fixed box</strong>. Enter
        800×800 for a 3:2 batch and people turn gaunt, circles become ovals — then you redo
        everything.
      </p>
      <ul>
        <li>
          <strong>Forced dimensions cause distortion</strong>: a 3:2 original squeezed into 1:1
          must flatten part of the picture.
        </li>
        <li>
          <strong>Upscaling thumbnails</strong>: enlarging a small image adds no detail — only
          blur, and often a bigger file.
        </li>
        <li>
          <strong>Assuming resize equals compression</strong>: fewer pixels usually shrink the
          file, but a 1200px image can still weigh several MB — that's about encoding and
          format.
        </li>
      </ul>

      <h2>Step 1: decide the target width</h2>
      <p>Let the use case decide — don't guess. Common references:</p>
      <ul>
        <li>
          <strong>Article body images</strong>: 1200 or 1600px, covering most single- and
          two-column layouts.
        </li>
        <li>
          <strong>List thumbnails</strong>: 400–600px is enough; browsers shrink anything larger
          anyway.
        </li>
        <li>
          <strong>Desktop heroes and carousels</strong>: 1920px for common high-resolution
          screens.
        </li>
        <li>
          <strong>Platform upload specs</strong>: follow what the platform states; unsure, start
          at 1200px.
        </li>
      </ul>
      <p>
        Also, don't conflate DPI with pixels. The web and almost every upload system look at
        pixels only; DPI matters for print conversion to centimeters. A 1200px-wide image
        displays at the same width whether it says 72 or 300 DPI.
      </p>

      <h2>Step 2: use “max width”, not fixed dimensions</h2>
      <p>
        “Max width” means: images wider than the target shrink to it, narrower ones stay as-is,
        and the height always follows the original ratio. Nothing distorts, and
        already-small images aren't pointlessly re-encoded.
      </p>
      <p>
        Not upscaling by default is deliberate. Batch processing aims to unify an upper bound,
        not to force every image into one size. If one picture truly needs a larger display
        size, the right fix is re-exporting from the original material.
      </p>

      <h2>Step by step</h2>
      <ol>
        <li>
          Open the
          <a href={`/${locale}/tools/batch-image-resizer`}>Batch Resize</a>
          tool. Processing happens in your browser; nothing uploads.
        </li>
        <li>Drag images in, or click “Choose folder” to import a whole directory.</li>
        <li>Type the target width, or tap a preset: 800, 1200, 1600, 1920.</li>
        <li>No need to enter a height — it's computed from the original ratio.</li>
        <li>Click “Start →” and wait for each image to finish.</li>
        <li>Download individually or pack everything into a ZIP.</li>
      </ol>

      <GuideToolCta
        locale={locale}
        href={`/${locale}/tools/batch-image-resizer`}
        label="Batch-resize images (local in-browser, free, no watermark)"
        description="One max-width setting scales the whole batch proportionally — drag & drop, folder import and ZIP download; originals are never overwritten."
      />

      <h2>What to check afterwards</h2>
      <p>
        The scariest batch failure is “all of them are wrong”. Before downloading, spot-check
        three kinds: the largest, the smallest, and the one with text or faces. Zoom into text
        edges and skin transitions — that's where over-shrinking shows first.
      </p>
      <p>
        Output files carry a <strong>-pixkit-N</strong> suffix, so originals are never
        overwritten. Picked the wrong settings? Start over from the originals — no backup
        needed beforehand.
      </p>

      <h2>Resized, but still too big?</h2>
      <p>
        Dimensions and file size are different things. Shrinking a 4000px photo to 1600px
        usually trims a lot; but if a 1200px image still weighs several MB, the problem is
        compression and format. Follow up with
        <a href={`/${locale}/tools/batch-image-compressor`}>Batch Compress</a>
        to lower quality, or convert the photos to WebP.
      </p>
      <p>
        If the images have large empty margins, crop the extra area first with
        <a href={`/${locale}/tools/batch-image-crop-rotate`}>Batch Crop</a>
        and then resize — often more effective than compression alone.
      </p>

      <h2>When you shouldn't resize at all</h2>
      <p>
        Images destined for printing, submission review or press work shouldn't be shrunk to
        screen standards. Keep the original resolution and let the output stage decide.
        Batch resizing fits web illustrations, product displays and internal sharing —
        screen-first uses.
      </p>

      <h2>Right size, but still not sharp — why?</h2>
      <p>
        Usually the original lacks resolution. An 800px-wide photo resized to 800px doesn't
        degrade, but it can't fill a 2560px screen and stay crisp. Upscaling won't help — get a
        higher-resolution original from the shooting or export stage instead.
      </p>
      <p>
        The other cause is browser scaling. Pages render images at the container width; if the
        container is wider than the image, the browser stretches it soft. In layouts, keep the
        image slightly wider than its display width — 1200px covers most two-column setups.
      </p>

      <h2>Two tips before you start</h2>
      <p>
        First, confirm the target width before importing, so you don't discover a wrong setting
        halfway through. Second, keep images that must retain full resolution in their own
        folder, away from material awaiting compression. A batch run touches many files at once
        — one minute of checking up front beats hunting for originals afterwards.
      </p>
    </>
  );
}
