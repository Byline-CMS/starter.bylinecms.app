'use client'

import type React from 'react'

import type { SerializedLexicalNode } from '../richtext-lexical/serialize/types.ts'

export function YouTubeSerializer({ node }: { node: SerializedLexicalNode }): React.JSX.Element {
  const videoID = node.videoID as string
  return (
    <iframe
      className="sm:rounded-lg -ml-[16px] -mr-[16px] w-[calc(100%+32px)] sm:w-full sm:ml-auto sm:mr-auto"
      style={{
        aspectRatio: '16 / 9',
      }}
      src={`https://www.youtube-nocookie.com/embed/${videoID}`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen={true}
      title="YouTube Video"
    />
  )
}
