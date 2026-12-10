/**
 * Sample content for a new starter site, written as a field journal: media, photos, a gallery,
 * pages, news, stories and the home page's parts, in English and Thai. Replace or delete it
 * once real content is in place.
 *
 * Images come from Picsum (https://picsum.photos), which serves photographs
 * from Unsplash under the Unsplash License: free to use, credit appreciated. Each photograph
 * names its photographer below, and the About page lists them all under "Photo credits".
 */
import { bannerBlock, faqBlock, quoteBlock, richTextBlock } from './lexical'

type Localized = { en: string; th: string }

export interface SampleMedia {
  key: string
  picsumId: number
  /** The photographer, as Picsum names them. Shown as the credit and listed on the About page. */
  author: string
  title: string
  altText: string
}

export const sampleMedia: SampleMedia[] = [
  {
    key: 'fjord',
    picsumId: 1015,
    author: 'Alexey Topolyanskiy',
    title: 'Fjord from the clifftop',
    altText: 'A deep blue fjord between steep rocky cliffs under a bright sky',
  },
  {
    key: 'canyon',
    picsumId: 1016,
    author: 'Philippe Wuyts',
    title: 'Red rock at sunset',
    altText: 'Red sandstone cliffs glowing in late evening light',
  },
  {
    key: 'highlands',
    picsumId: 1018,
    author: 'Andrew Ridley',
    title: 'Highland road',
    altText: 'A narrow road winding below green cliffs on a misty day',
  },
  {
    key: 'camp',
    picsumId: 1036,
    author: 'Wolfgang Lutz',
    title: 'Mountain camp',
    altText: 'Yellow tents in deep snow below high peaks',
  },
  {
    key: 'waterfall',
    picsumId: 1039,
    author: 'Andrew Coelho',
    title: 'Forest waterfall',
    altText: 'A waterfall dropping into a mossy gorge in a pine forest',
  },
  {
    key: 'valley',
    picsumId: 1043,
    author: 'Christian Joudrey',
    title: 'Granite valley',
    altText: 'A granite cliff rising above pine trees and a calm river',
  },
  {
    key: 'river',
    picsumId: 1044,
    author: 'Steve Carter',
    title: 'River in the mist',
    altText: 'A person standing on rocks beside a fast river in a misty forest valley',
  },
  {
    key: 'coast',
    picsumId: 1050,
    author: 'Joseph Barrientos',
    title: 'Coastal arches',
    altText: 'Sea stacks and white cliffs along a rugged coastline',
  },
]

const options = {
  display: 'normal_page',
  showBreadcrumbs: true,
  showAvailableLanguages: true,
  showSocialShare: true,
}

const storyOptions = { ...options, display: 'reduced_hero' }

export interface SampleDocument {
  path: string
  title: Localized
  summary: Localized
  image?: string
  /** Days before today, for `publishedOn`. */
  daysAgo: number
  fields?: Record<string, unknown>
  content: unknown[]
}

/** One line for each sample photograph: its title and who took it. */
const photoCredits = (by: string) =>
  sampleMedia.map((item) => `${item.title}, ${by} ${item.author}`)

export const samplePages: SampleDocument[] = [
  {
    path: 'about',
    title: { en: 'About', th: 'เกี่ยวกับเรา' },
    summary: {
      en: 'Who keeps this journal, what you will find in it and how the site is put together.',
      th: 'ใครเป็นผู้เขียนบันทึกนี้ คุณจะพบอะไรในนี้ และเว็บไซต์นี้สร้างขึ้นอย่างไร',
    },
    image: 'valley',
    daysAgo: 30,
    fields: { area: 'root', options: { ...options, display: 'reduced_hero' } },
    content: [
      richTextBlock(
        [
          'This journal is kept by a small expedition team and the volunteers who travel with us. We write up each trip when we get back: where we went, what we saw and what we would do differently.',
          'It is also sample content. Replace it with your own story: who you are, what you do and why it matters.',
          '## How this site works',
          'Pages, news and stories are edited in the Byline admin at /admin. Each one can have an English and a Thai version, and readers can switch language from the menu.',
        ],
        [
          'บันทึกนี้เขียนโดยทีมสำรวจขนาดเล็กและอาสาสมัครที่ร่วมเดินทางกับเรา เราเขียนบันทึกทุกครั้งเมื่อกลับมา ว่าไปที่ไหน เห็นอะไร และครั้งหน้าจะทำอะไรต่างออกไป',
          'เนื้อหานี้เป็นตัวอย่างเช่นกัน แทนที่ด้วยเรื่องราวของคุณเอง ว่าคุณคือใคร ทำอะไร และเหตุใดจึงสำคัญ',
          '## เว็บไซต์นี้ทำงานอย่างไร',
          'หน้า ข่าว และเรื่องราวแก้ไขได้ในระบบจัดการ Byline ที่ /admin แต่ละรายการมีทั้งฉบับภาษาอังกฤษและภาษาไทย และผู้อ่านสามารถเปลี่ยนภาษาได้จากเมนู',
        ]
      ),
      faqBlock([
        {
          q: { en: 'How do I add a page?', th: 'จะเพิ่มหน้าใหม่ได้อย่างไร' },
          a: {
            en: 'Sign in to /admin, open Pages and choose Create. Pick an area to set where the page sits in the URL.',
            th: 'เข้าสู่ระบบที่ /admin เปิดหน้า Pages แล้วเลือก Create เลือกพื้นที่เพื่อกำหนดตำแหน่งของหน้าใน URL',
          },
        },
        {
          q: { en: 'How do readers find content?', th: 'ผู้อ่านค้นหาเนื้อหาได้อย่างไร' },
          a: {
            en: 'Through the menu, the recent stories and news on the home page, and site search.',
            th: 'ผ่านเมนู เรื่องราวและข่าวล่าสุดในหน้าแรก และการค้นหาภายในเว็บไซต์',
          },
        },
      ]),
      richTextBlock(
        [
          '## Photo credits',
          'The photographs on this site come from Unsplash, by way of Picsum, and are used under the Unsplash License. Thank you to the photographers.',
          ...photoCredits('by'),
        ],
        [
          '## เครดิตภาพถ่าย',
          'ภาพถ่ายในเว็บไซต์นี้มาจาก Unsplash ผ่าน Picsum และใช้งานภายใต้สัญญาอนุญาตของ Unsplash ขอขอบคุณช่างภาพทุกท่าน',
          ...photoCredits('โดย'),
        ]
      ),
    ],
  },
  ...(
    [
      ['terms-of-use', 'Terms of Use', 'ข้อกำหนดการใช้งาน'],
      ['privacy-policy', 'Privacy Policy', 'นโยบายความเป็นส่วนตัว'],
      ['cookies', 'Cookies Policy', 'นโยบายคุกกี้'],
    ] as const
  ).map(([path, en, th], index) => ({
    path,
    title: { en, th },
    summary: {
      en: `Sample ${en.toLowerCase()} for this site. Replace it before you launch.`,
      th: `ตัวอย่าง${th}ของเว็บไซต์นี้ โปรดแทนที่ก่อนเปิดใช้งาน`,
    },
    daysAgo: 29 - index,
    fields: { area: 'legal', options },
    content: [
      richTextBlock(
        [
          `This is placeholder text for the ${en.toLowerCase()}. It is not legal advice.`,
          '## Your text here',
          'Ask a qualified adviser to write the version that applies to your organisation.',
        ],
        [
          `นี่คือข้อความตัวอย่างสำหรับ${th} ไม่ใช่คำแนะนำทางกฎหมาย`,
          '## ข้อความของคุณ',
          'โปรดให้ผู้เชี่ยวชาญที่มีคุณสมบัติเขียนฉบับที่ใช้กับองค์กรของคุณ',
        ]
      ),
    ],
  })),
]

const newsItems: SampleDocument[] = [
  {
    path: 'welcome-to-our-new-website',
    title: { en: 'Welcome to our new website', th: 'ยินดีต้อนรับสู่เว็บไซต์ใหม่ของเรา' },
    summary: {
      en: 'A faster, simpler site in English and Thai, with search across every page.',
      th: 'เว็บไซต์ที่เร็วและเรียบง่ายขึ้น ทั้งภาษาอังกฤษและภาษาไทย พร้อมการค้นหาทุกหน้า',
    },
    image: 'fjord',
    daysAgo: 1,
    content: [
      richTextBlock(
        [
          'Our new website is live. It is quicker to load, easier to read on a phone and available in English and Thai.',
          'Use the search icon in the menu to find any page, news item or story.',
        ],
        [
          'เว็บไซต์ใหม่ของเราเปิดใช้งานแล้ว โหลดเร็วขึ้น อ่านบนโทรศัพท์ได้ง่ายขึ้น และมีทั้งภาษาอังกฤษและภาษาไทย',
          'ใช้ไอคอนค้นหาในเมนูเพื่อค้นหาหน้า ข่าว หรือเรื่องราวใดก็ได้',
        ]
      ),
    ],
  },
  {
    path: 'spring-volunteer-days-announced',
    title: { en: 'Spring volunteer days announced', th: 'ประกาศวันอาสาสมัครฤดูใบไม้ผลิ' },
    summary: {
      en: 'Join us for three days of river clean-up and tree planting this spring.',
      th: 'ร่วมกับเราสามวันในการทำความสะอาดแม่น้ำและปลูกต้นไม้ในฤดูใบไม้ผลิ',
    },
    image: 'river',
    daysAgo: 5,
    content: [
      richTextBlock(
        [
          'We are holding three volunteer days this spring. Each day starts at nine and finishes by three, with lunch provided.',
          '## What to bring',
          'Sturdy shoes, a water bottle and clothes you do not mind getting muddy.',
        ],
        [
          'ในฤดูใบไม้ผลินี้เราจัดวันอาสาสมัครสามวัน แต่ละวันเริ่มเก้าโมงและเสร็จภายในบ่ายสาม มีอาหารกลางวันให้',
          '## สิ่งที่ควรนำมา',
          'รองเท้าที่แข็งแรง ขวดน้ำ และเสื้อผ้าที่เปื้อนโคลนได้',
        ]
      ),
    ],
  },
  {
    path: 'annual-report-published',
    title: { en: 'Our annual report is out', th: 'รายงานประจำปีของเราเผยแพร่แล้ว' },
    summary: {
      en: 'A look back at the year: what went well, what we learned and what comes next.',
      th: 'มองย้อนกลับไปตลอดปี สิ่งที่ทำได้ดี สิ่งที่ได้เรียนรู้ และสิ่งที่จะทำต่อไป',
    },
    image: 'canyon',
    daysAgo: 12,
    content: [
      richTextBlock(
        [
          'Our annual report covers the projects we ran this year, the people who made them happen and how funds were spent.',
        ],
        ['รายงานประจำปีของเราครอบคลุมโครงการที่ดำเนินการในปีนี้ ผู้คนที่ทำให้เกิดขึ้น และการใช้จ่ายเงินทุน']
      ),
    ],
  },
  {
    path: 'new-partnership-on-coastal-research',
    title: { en: 'New partnership on coastal research', th: 'ความร่วมมือใหม่ด้านการวิจัยชายฝั่ง' },
    summary: {
      en: 'We are working with a local university to monitor erosion along the coast.',
      th: 'เราร่วมมือกับมหาวิทยาลัยในท้องถิ่นเพื่อติดตามการกัดเซาะชายฝั่ง',
    },
    image: 'coast',
    daysAgo: 20,
    content: [
      richTextBlock(
        [
          'Over the next two years, students and volunteers will survey the same stretch of coast each season and share the results openly.',
        ],
        ['ตลอดสองปีข้างหน้า นักศึกษาและอาสาสมัครจะสำรวจแนวชายฝั่งเดียวกันทุกฤดูกาลและเผยแพร่ผลอย่างเปิดเผย']
      ),
    ],
  },
  {
    path: 'office-closed-for-the-holidays',
    title: { en: 'Office closed for the holidays', th: 'สำนักงานปิดทำการช่วงวันหยุด' },
    summary: {
      en: 'Our office will be closed over the holidays and will reopen in the new year.',
      th: 'สำนักงานของเราจะปิดทำการช่วงวันหยุดและเปิดอีกครั้งในปีใหม่',
    },
    daysAgo: 40,
    content: [
      richTextBlock(
        ['We will reply to messages as soon as we are back. Thank you for your patience.'],
        ['เราจะตอบกลับข้อความทันทีที่กลับมา ขอบคุณสำหรับความอดทน']
      ),
    ],
  },
]

const storyItems: SampleDocument[] = [
  {
    path: 'a-week-at-the-mountain-camp',
    title: { en: 'A week at the mountain camp', th: 'หนึ่งสัปดาห์ที่ค่ายบนภูเขา' },
    summary: {
      en: 'Snow, early starts and a team that kept each other going.',
      th: 'หิมะ การตื่นแต่เช้า และทีมที่คอยให้กำลังใจกันและกัน',
    },
    image: 'camp',
    daysAgo: 3,
    fields: { format: 'editorial', options: storyOptions, featured: true },
    content: [
      richTextBlock(
        [
          'We arrived in the dark and woke to a camp buried in fresh snow. The first job each morning was digging out the tents.',
          '## What we learned',
          'Small routines matter: hot water before sunrise, a check-in at every rest stop and a shared meal at the end of the day.',
        ],
        [
          'เรามาถึงตอนมืดและตื่นขึ้นมาพบว่าค่ายถูกหิมะใหม่ปกคลุม งานแรกของทุกเช้าคือการขุดเต็นท์ออกมา',
          '## สิ่งที่เราได้เรียนรู้',
          'กิจวัตรเล็ก ๆ มีความสำคัญ น้ำร้อนก่อนพระอาทิตย์ขึ้น การเช็กอินทุกจุดพัก และอาหารร่วมกันในตอนท้ายของวัน',
        ]
      ),
      quoteBlock(
        {
          en: 'Nobody remembers the cold. Everybody remembers who shared their tea.',
          th: 'ไม่มีใครจำความหนาวได้ แต่ทุกคนจำได้ว่าใครแบ่งชาให้',
        },
        'Camp volunteer',
        { en: 'Everybody remembers who shared their tea.', th: 'ทุกคนจำได้ว่าใครแบ่งชาให้' }
      ),
    ],
  },
  {
    path: 'following-the-river',
    title: { en: 'Following the river', th: 'เดินตามสายน้ำ' },
    summary: {
      en: 'Three days walking a river from its source to the valley floor.',
      th: 'สามวันเดินตามแม่น้ำจากต้นน้ำสู่หุบเขา',
    },
    image: 'waterfall',
    daysAgo: 9,
    fields: { format: 'editorial', options: storyOptions },
    content: [
      richTextBlock(
        [
          'The river starts as a trickle under moss and becomes a waterfall within a morning. We followed it down, recording what lived along the banks.',
        ],
        ['แม่น้ำเริ่มจากน้ำซึมใต้มอสและกลายเป็นน้ำตกภายในหนึ่งเช้า เราเดินตามลงมาและบันทึกสิ่งมีชีวิตริมตลิ่ง']
      ),
    ],
  },
  {
    path: 'the-long-road-north',
    title: { en: 'The long road north', th: 'ถนนสายยาวสู่ทิศเหนือ' },
    summary: {
      en: 'A road trip through the highlands, and the people we met on the way.',
      th: 'การเดินทางผ่านที่ราบสูง และผู้คนที่เราพบระหว่างทาง',
    },
    image: 'highlands',
    daysAgo: 16,
    fields: { format: 'editorial', options: storyOptions },
    content: [
      richTextBlock(
        [
          'The road north is single track for most of the way. Every passing place became a short conversation with someone going the other way.',
        ],
        ['ถนนสู่ทิศเหนือเป็นทางเดี่ยวเกือบตลอดเส้นทาง ทุกจุดหลีกรถกลายเป็นการสนทนาสั้น ๆ กับคนที่เดินทางสวนมา']
      ),
    ],
  },
  {
    path: 'mapping-the-coastline',
    title: { en: 'Mapping the coastline', th: 'ทำแผนที่แนวชายฝั่ง' },
    summary: {
      en: 'How a small team is measuring a changing coast, one season at a time.',
      th: 'ทีมเล็ก ๆ วัดการเปลี่ยนแปลงของชายฝั่งทีละฤดูกาลได้อย่างไร',
    },
    image: 'coast',
    daysAgo: 24,
    fields: { format: 'editorial', options: storyOptions },
    content: [
      richTextBlock(
        [
          'Each survey uses the same markers, so changes from one season to the next show up clearly in the photographs.',
        ],
        ['การสำรวจแต่ละครั้งใช้หมุดเดิม ทำให้เห็นการเปลี่ยนแปลงระหว่างฤดูกาลได้ชัดเจนในภาพถ่าย']
      ),
    ],
  },
  {
    path: 'a-quiet-morning-in-the-valley',
    title: { en: 'A quiet morning in the valley', th: 'เช้าอันเงียบสงบในหุบเขา' },
    summary: {
      en: 'Before the visitors arrive, the valley belongs to the river and the birds.',
      th: 'ก่อนนักท่องเที่ยวจะมาถึง หุบเขาเป็นของแม่น้ำและนก',
    },
    image: 'valley',
    daysAgo: 35,
    fields: { format: 'editorial', options: storyOptions },
    content: [
      richTextBlock(
        [
          'We set out at first light to count birds along the river. By the time the car parks filled, we had recorded thirty-one species.',
        ],
        ['เราออกเดินทางตั้งแต่รุ่งสางเพื่อนับนกริมแม่น้ำ เมื่อที่จอดรถเต็ม เราบันทึกได้สามสิบเอ็ดชนิดแล้ว']
      ),
    ],
  },
]

/** The home page hero image set on Site settings. */
/**
 * A new story or news item made in the admin starts with these sidebar blocks (see
 * `STORY_SIDEBAR_DEFAULT` and `NEWS_SIDEBAR_DEFAULT`). Byline does not apply a default to
 * seeded documents, so the samples set the same blocks themselves.
 */
const withSidebar =
  (field: 'sidebar' | 'sidebarSecond', types: string[]) =>
  (doc: SampleDocument): SampleDocument => ({
    ...doc,
    fields: { ...doc.fields, [field]: types.map((_type) => ({ _type })) },
  })

export const sampleNews = newsItems.map(withSidebar('sidebar', ['recentNewsBlock']))
export const sampleStories = storyItems.map(withSidebar('sidebarSecond', ['recentStoriesBlock']))

export const heroImageKey = 'fjord'

/** The sample images that also go into the photos collection, for the home page gallery. */
export const galleryPhotoKeys = ['camp', 'waterfall', 'highlands', 'coast', 'river', 'canyon']

export const sampleGallery = {
  path: 'from-the-field',
  title: { en: 'From the field', th: 'จากภาคสนาม' },
}

/** The namespace the home page reads its parts from (`HOME_NAMESPACE` in `src/modules/home`). */
export const sampleNamespace = { path: 'home', name: { en: 'Home', th: 'หน้าแรก' } }

export interface SamplePart {
  /** The path the home page places the part by (`HOME_PARTS`). */
  path: string
  title: Localized
  /** Blocks; the gallery part's block is built by the seed, which knows the gallery's id. */
  content: unknown[] | 'gallery'
}

export const sampleParts: SamplePart[] = [
  {
    path: 'home-about',
    title: { en: 'About', th: 'เกี่ยวกับเรา' },
    content: [
      richTextBlock(
        [
          'We are a small team that goes out on foot, by river and by road, and writes down what we find.',
          'Here you will find long stories from each expedition, photographs from the field and short news about what we are planning next.',
        ],
        [
          'เราเป็นทีมเล็ก ๆ ที่ออกเดินทางทั้งทางเท้า ทางน้ำ และทางถนน แล้วจดบันทึกสิ่งที่ได้พบ',
          'ที่นี่คุณจะได้อ่านเรื่องราวจากการเดินทางแต่ละครั้ง ชมภาพถ่ายจากภาคสนาม และติดตามข่าวสั้นเกี่ยวกับแผนการครั้งต่อไปของเรา',
        ],
        false
      ),
    ],
  },
  { path: 'home-gallery', title: sampleGallery.title, content: 'gallery' },
  {
    path: 'home-promotion',
    title: { en: 'Promotion', th: 'โปรโมชัน' },
    content: [
      bannerBlock(
        { en: 'Every expedition starts with a plan', th: 'ทุกการเดินทางเริ่มต้นจากแผน' },
        {
          en: 'Meet the team, see how we choose a route and find out how to join us as a volunteer.',
          th: 'ทำความรู้จักกับทีมงาน ดูวิธีที่เราเลือกเส้นทาง และร่วมเดินทางกับเราในฐานะอาสาสมัคร',
        },
        [
          { label: { en: 'About the journal', th: 'เกี่ยวกับบันทึกนี้' }, url: '/about' },
          { label: { en: 'Read the stories', th: 'อ่านบทความ' }, url: '/stories' },
        ]
      ),
    ],
  },
]
