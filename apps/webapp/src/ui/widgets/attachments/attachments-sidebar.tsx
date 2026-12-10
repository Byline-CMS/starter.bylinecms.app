'use client'

import { AttachmentsComponent, type AttachmentsComponentProps } from './attachments-component'

export function AttachmentsSidebar(
  props: Omit<AttachmentsComponentProps, 'format'>
): React.JSX.Element | null {
  return <AttachmentsComponent {...props} format="widgets" />
}
