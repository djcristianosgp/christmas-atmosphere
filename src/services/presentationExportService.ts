import type { ExportFormat, ExportJobRequest } from '@/types/presentation'

export interface ExportCapability {
  format: ExportFormat
  label: string
  available: boolean
  plannedVersion: string
}

/**
 * Architectural placeholder for future MP4 and PowerPoint exportation.
 * No backend or heavy client-side transcoding is executed in MVP v1.
 */
export const presentationExportService = {
  getCapabilities(): ExportCapability[] {
    return [
      {
        format: 'mp4',
        label: 'Exportar Vídeo (MP4 H.264)',
        available: false,
        plannedVersion: 'v2.0',
      },
      {
        format: 'pptx',
        label: 'Exportar PowerPoint (.pptx)',
        available: false,
        plannedVersion: 'v2.0',
      },
    ]
  },

  async requestExport(request: ExportJobRequest): Promise<{ queued: false; message: string }> {
    return {
      queued: false,
      message: `Exportação em ${request.format.toUpperCase()} (${request.resolution}) preparada na arquitetura para a versão v2.0.`,
    }
  },
}
