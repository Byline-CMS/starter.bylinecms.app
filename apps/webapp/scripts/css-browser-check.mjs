/**
 * Computed-style checks in a real browser, on a running site (CSS layer contract section 1, 3):
 *
 * - a utility applied to an element beats kit, site and override rules on the public site and in
 *   the admin, in light and dark;
 * - site CSS in `components` matches nothing in the admin, apart from Byline's own hashed modules;
 * - a field named `title` keeps the admin's colour.
 *
 *   pnpm test:css-browser                  against http://localhost:3000
 *   CSS_CHECK_BASE_URL=http://localhost:3457 pnpm test:css-browser
 *
 * Needs the app running, local Chrome, and BYLINE_SUPERADMIN_EMAIL and BYLINE_SUPERADMIN_PASSWORD
 * from `.env.local`. It writes nothing, and never prints those values.
 */
import { chromium } from 'playwright-core'

const base = process.env.CSS_CHECK_BASE_URL ?? 'http://localhost:3000'
const { BYLINE_SUPERADMIN_EMAIL: email, BYLINE_SUPERADMIN_PASSWORD: password } = process.env
if (!email || !password) throw new Error('BYLINE_SUPERADMIN_EMAIL and _PASSWORD are required')

let failures = 0
const check = (name, pass, detail = '') => {
  if (!pass) failures++
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`)
}

const ADMIN_PAGES = [
  '/admin',
  '/admin/collections/news',
  '/admin/collections/news/create',
  '/admin/collections/pages/create',
  '/admin/collections/stories/create',
  '/admin/collections/media',
  '/admin/collections/bios',
]

/** Utilities the site's stylesheet is known to contain, on elements with competing rules. */
const utilityCases = [
  ['kit button', 'byline-button byline-button-primary mt-5', 'marginTop', '20px'],
  ['kit button', 'byline-button byline-button-primary p-0', 'paddingLeft', '0px'],
  ['kit card', 'byline-card mb-2', 'marginBottom', '8px'],
  ['kit container', 'byline-container pt-4', 'paddingTop', '16px'],
  ['kit container', 'byline-container p-0', 'paddingLeft', '0px'],
  ['prose paragraph', 'mt-5', 'marginTop', '20px', 'prose'],
  ['override: border', 'border border-transparent', 'borderTopColor', 'rgba(0, 0, 0, 0)'],
  ['override: FAQ item', 'faq-item mt-5', 'marginTop', '20px'],
]

const utilities = (page, area) =>
  page
    .evaluate(
      ({ cases }) =>
        cases.map(([name, cls, prop, want, wrap]) => {
          const host = document.createElement('div')
          if (wrap) host.className = wrap
          const element = document.createElement(wrap ? 'p' : 'div')
          element.className = cls
          host.append(element)
          document.body.append(host)
          const got = getComputedStyle(element)[prop]
          host.remove()
          return { name, cls, prop, want, got }
        }),
      { cases: utilityCases }
    )
    .then((results) => {
      for (const { name, cls, prop, want, got } of results)
        check(`${area}: ${name}, \`${cls}\` sets ${prop}`, got === want, `want ${want}, got ${got}`)
    })

/** Rules in the `components` layer that match this page, other than Byline's hashed modules. */
const bleed = (page) =>
  page.evaluate(() => {
    const out = []
    const walk = (rules, layer) => {
      for (const rule of rules) {
        if (rule instanceof CSSLayerBlockRule) walk(rule.cssRules, rule.name || layer)
        else if (rule instanceof CSSStyleRule) {
          if (layer !== 'components' || /\._[\w-]+_[a-z0-9]{5}_\d+/.test(rule.selectorText))
            continue
          try {
            if (document.querySelector(rule.selectorText)) out.push(rule.selectorText)
          } catch {}
        } else if (rule.cssRules) walk(rule.cssRules, layer)
      }
    }
    for (const sheet of document.styleSheets) {
      try {
        walk(sheet.cssRules, '')
      } catch {}
    }
    return out
  })

const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const scheme of ['light', 'dark']) {
    const context = await browser.newContext({
      colorScheme: scheme,
      viewport: { width: 1440, height: 900 },
    })
    await context.addInitScript((theme) => {
      localStorage.setItem('theme', theme)
      localStorage.setItem(
        'cookie_settings',
        JSON.stringify({ functional: false, performance: false, targeting: false })
      )
    }, scheme)
    const page = await context.newPage()

    await page.goto(`${base}/news`, { waitUntil: 'load' })
    await page.waitForTimeout(1000)
    check(
      `${scheme}: public context`,
      (await page.getAttribute('html', 'data-theme-context')) === 'public'
    )
    await utilities(page, `${scheme} public`)
    const publicColours = await page.evaluate(() => {
      const probe = document.createElement('div')
      document.body.append(probe)
      const plain = getComputedStyle(probe).color
      probe.className = 'title'
      const title = getComputedStyle(probe).color
      probe.remove()
      return {
        plain,
        title,
        scrollPadding: getComputedStyle(document.documentElement).scrollPaddingTop,
      }
    })
    check(
      `${scheme} public: .title has the site colour`,
      publicColours.title !== publicColours.plain,
      publicColours.title
    )
    check(
      `${scheme} public: scroll padding`,
      publicColours.scrollPadding === '90px',
      publicColours.scrollPadding
    )

    await page.goto(`${base}/admin`, { waitUntil: 'networkidle' })
    await page.locator('input[type=email], input[name=email]').first().fill(email)
    await page.locator('input[type=password]').first().fill(password)
    await page.locator('button[type=submit]').first().click()
    await page.waitForURL(/\/admin/, { timeout: 30000 }).catch(() => {})
    await page.waitForTimeout(1500)
    check(
      `${scheme}: admin context`,
      (await page.getAttribute('html', 'data-theme-context')) === 'backend'
    )

    const found = new Set()
    for (const path of ADMIN_PAGES) {
      await page.goto(base + path, { waitUntil: 'networkidle' })
      await page.waitForTimeout(500)
      for (const selector of await bleed(page)) found.add(selector)
      if (path.endsWith('/create')) {
        // The dev server can still be compiling; a missing field is not a colour failure.
        await page.waitForSelector('.byline-field-text.title', { timeout: 30000 })
        const colours = await page.evaluate(() => {
          const title = document.querySelector('.byline-field-text.title')
          const other = [...document.querySelectorAll('.byline-field-text')].find(
            (f) => f !== title
          )
          return {
            title: title && getComputedStyle(title).color,
            other: other && getComputedStyle(other).color,
          }
        })
        check(
          `${scheme} ${path}: Title field matches other fields`,
          colours.title != null && colours.title === colours.other,
          `${colours.title}`
        )
      }
    }
    check(
      `${scheme} admin: no site CSS matches`,
      found.size === 0,
      [...found].slice(0, 8).join(', ')
    )
    check(
      `${scheme} admin: no site scroll padding`,
      (await page.evaluate(() => getComputedStyle(document.documentElement).scrollPaddingTop)) !==
        '90px'
    )
    await utilities(page, `${scheme} admin`)
    await context.close()
  }
} finally {
  await browser.close()
}
console.log(failures === 0 ? 'All CSS browser checks passed' : `${failures} failed`)
process.exit(failures === 0 ? 0 : 1)
