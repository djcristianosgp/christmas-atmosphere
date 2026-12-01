export type TransitionType = 'fade' | 'crossfade' | 'slide' | 'none'

export interface PresentationSlide {
  instanceId: string
  sceneId: string
  durationSeconds: number
  transition: TransitionType
}

export interface PresentationConfig {
  id: string
  name: string
  slides: PresentationSlide[]
  loop: boolean
  updatedAt: string
}

/**
 * Contract prepared for future MP4 and PowerPoint export engines.
 */
export type ExportFormat = 'mp4' | 'pptx'

export interface ExportJobRequest {
  presentation: PresentationConfig
  format: ExportFormat
  resolution: '1920x1080' | '3840x2160'
}
