import type { SerializedLexicalNode } from '../richtext-lexical/serialize/types.ts'

function replaceAllNBSP(input: string) {
  // Regular expression to match all non-breaking spaces in the string
  const regex = /\u00A0/g
  // Replace them with normal spaces
  return input.replace(regex, ' ')
}

/**
 * The text of a Lexical code node. Highlighted code arrives as `code-highlight`
 * children; older posts store plain `text` children (the Next site rendered
 * those as an empty block), and indentation can arrive as `tab` nodes.
 */
export function extractCodeLines(nodes: SerializedLexicalNode[]): string {
  let result: string = ''
  for (const node of nodes) {
    if ((node.type === 'code-highlight' || node.type === 'text') && node.text != null) {
      result = result + replaceAllNBSP(node.text)
    } else if (node.type === 'tab') {
      result = `${result}\t`
    } else if (node.type === 'linebreak') {
      result = `${result}\r\n`
    }
  }
  return result
}
