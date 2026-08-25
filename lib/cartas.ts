export interface Carta {
  nombre: string
  carta: {
    paragraphs: Array<{
      text: string
      images?: string[]
    }>
  }
}
