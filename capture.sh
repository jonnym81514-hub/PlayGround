#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
CAPTURE_URL="${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL}"
CAPTURE_DIR="${CAPTURE_DIR:?Set CAPTURE_DIR to the evidence directory}"
export CAPTURE_URL CAPTURE_DIR

/usr/bin/time -p mkdir -p "$CAPTURE_DIR"
/usr/bin/time -p node --input-type=module <<'NODE'
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const output = process.env.CAPTURE_DIR
const url = process.env.CAPTURE_URL
const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const { chromium } = require('playwright')
const config = JSON.parse(readFileSync(join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
if (process.platform === 'linux') process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
mkdirSync(output, { recursive: true })
let browser
let exitCode = 0
const infrastructureError = error => {
  error.exitCode = 75
  return error
}
try {
  try {
    browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 })
  } catch (error) {
    throw infrastructureError(error)
  }
  for (const view of [
    { name: 'desktop', width: 1280, height: 800, mobile: false, touch: false },
    { name: 'mobile', width: 390, height: 844, mobile: true, touch: true }
  ]) {
    const context = await browser.newContext({ viewport: { width: view.width, height: view.height }, isMobile: view.mobile, hasTouch: view.touch })
    const page = await context.newPage()
    page.setDefaultTimeout(30000)
    const pageErrors = []
    page.on('pageerror', error => pageErrors.push(error.message))
    let response
    try {
      response = await page.goto(url, { waitUntil: 'load', timeout: 45000 })
    } catch (error) {
      throw infrastructureError(error)
    }
    if (!response?.ok()) {
      const status = response?.status()
      const error = new Error(`Preview navigation failed with HTTP ${status ?? 'no response'}: ${url}`)
      error.exitCode = !status || [408, 429, 500, 502, 503, 504].includes(status) ? 75 : 1
      throw error
    }
    await page.locator('body').waitFor({ state: 'visible' })
    const canvas = page.locator('canvas').first()
    if (await canvas.count()) {
      await canvas.waitFor({ state: 'visible' })
      const start = page.locator('#start')
      if (await start.isVisible().catch(() => false)) await start.click()
      await page.waitForFunction(() => {
        const c = document.querySelector('canvas')
        if (!c || !c.width || !c.height) return false
        const x = c.getContext('2d')
        if (!x) return true
        const d = x.getImageData(Math.floor(c.width / 2), Math.floor(c.height / 2), 1, 1).data
        return d[3] > 0
      }, null, { timeout: 15000 }).catch(error => { throw new Error(`Canvas did not render for ${view.name}: ${error.message}`) })
    } else {
      await page.waitForFunction(() => document.body.innerText.trim().length > 0, null, { timeout: 15000 }).catch(error => { throw new Error(`Page rendered no visible content for ${view.name}: ${error.message}`) })
    }
    await page.waitForTimeout(700)
    await page.screenshot({ path: join(output, `final-${view.name}.png`), fullPage: false, timeout: 30000 }).catch(error => {
      if (error.name === 'TimeoutError' || !browser.isConnected()) throw infrastructureError(error)
      throw error
    })
    if (pageErrors.length) throw new Error(`JavaScript rendering error on ${view.name}: ${pageErrors.join('; ')}`)
    await context.close()
    console.log(`Captured ${view.name} at ${view.width}x${view.height}: ${join(output, `final-${view.name}.png`)}`)
  }
} catch (error) {
  console.error(error)
  exitCode = error.exitCode || 1
} finally {
  if (browser) {
    try { await browser.close() } catch (error) { console.error(error); exitCode ||= 75 }
  }
}
process.exitCode = exitCode
NODE
