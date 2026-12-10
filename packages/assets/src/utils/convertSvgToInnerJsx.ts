import { convertAttributesHtmlToJsx } from './convertAttributesHtmlToJsx'

/**
 * Parse an SVG string and return JSX-safe inner content (everything between the opening <svg ...>
 * and closing </svg> tags).
 *
 * We intentionally do NOT use a full DOM parser to keep zero runtime deps. The conversion is done
 * with targeted regex replacements that are sufficient for well-formed SVG files produced by design
 * tools / icon libraries.
 *
 * @param {string} svgContent - The SVG string to parse.
 * @returns {string} The parsed SVG string.
 */
export function convertSvgToInnerJsx(svgContent: string): string {
  // Strip outer <svg ...> wrapper tags
  let inner = svgContent
    // Remove the opening <svg ...> tag (single-line or multi-line)
    .replace(/^<svg[^>]*>/v, '')
    // Remove the closing </svg> tag
    .replace(/<\/svg>\s*$/v, '')
    .trim()

  // Strip non-JSX XML/HTML constructs
  inner = inner.replaceAll(/<\?xml[^?]*\?>/gv, '') // XML prologs
  inner = inner.replaceAll(/<!DOCTYPE[^>]*>/giv, '') // DOCTYPE declarations
  inner = inner.replaceAll(/<!--[\s\S]*?-->/gv, '') // HTML/XML comments

  // Strip elements that are invalid in JSX
  inner = inner.replaceAll(/<sodipodi:[^>]*(?:\/>|>[\s\S]*?<\/sodipodi:[^>]+>)/gv, '')
  inner = inner.replaceAll(/<metadata[\s\S]*?<\/metadata>/gv, '')
  inner = inner.replaceAll(/<style[\s\S]*?<\/style>/gv, '') // Inline CSS <style> blocks
  // Strip RDF/DC/CC namespace elements (from Inkscape metadata)
  inner = inner.replaceAll(/<(rdf|dc|cc):[^>]*(?:\/>|>[\s\S]*?<\/\1:[^>]+>)/gv, '')

  // Strip nested <svg> wrappers from Inkscape exports (keep their children)
  inner = inner.replaceAll(/<svg[^>]*>/gv, '')
  inner = inner.replaceAll('</svg>', '')

  // Convert attribute names throughout the inner content
  // Match attribute="value" or attribute='value' patterns
  inner = inner.replaceAll(
    /\b([a-z][\w:\-]*)=("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/giv,
    (_, attr: string, value: string) => {
      const converted = convertAttributesHtmlToJsx(attr, value)
      return converted ?? ''
    },
  )

  return inner
}
